export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { rooms, roomPlayers, profiles } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { validateUsername } from '@/lib/usernames'

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no I, O, 0, 1

function generateRoomCode(): string {
  const bytes = new Uint32Array(6)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => CHARS[b % CHARS.length]).join('')
}

export async function POST(request: Request) {
  try {
    const user = await getSessionUser(request)

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const requestUsername = typeof body.username === 'string' ? body.username.trim().toLowerCase() : null
    const duration = typeof body.duration === 'number' && [30, 45, 60].includes(body.duration) ? body.duration : 30
    const startingCash = typeof body.startingCash === 'number' && body.startingCash > 0 ? body.startingCash : 50_000
    const startingDebt = typeof body.startingDebt === 'number' && body.startingDebt >= 0 ? body.startingDebt : 50_000

    const profileResult = await db
      .select({ username: profiles.username, tier: profiles.tier, gamesPlayedToday: profiles.gamesPlayedToday, lastPlayedDate: profiles.lastPlayedDate })
      .from(profiles)
      .where(eq(profiles.id, user.id))
      .limit(1)

    const userProfile = profileResult[0]
    let username = userProfile?.username

    if (duration > 30 && userProfile?.tier !== 'pro') {
      return NextResponse.json({ error: 'Pro required for 45 and 60-day rooms' }, { status: 403 })
    }

    if (userProfile?.tier !== 'pro') {
      const today = new Date().toISOString().split('T')[0]
      const lastPlayed = userProfile?.lastPlayedDate?.split('T')[0] ?? ''
      if (lastPlayed === today && (userProfile?.gamesPlayedToday ?? 0) >= 1) {
        return NextResponse.json({ error: 'Daily game limit reached' }, { status: 429 })
      }
    }

    // If profile has no username but one was sent in the request, verify availability before syncing it
    if (!username && requestUsername) {
      const check = validateUsername(requestUsername)
      if (!check.valid) {
        return NextResponse.json({ error: check.reason }, { status: 400 })
      }
      const existingOwner = await db
        .select({ id: profiles.id })
        .from(profiles)
        .where(eq(profiles.username, check.normalized))
        .limit(1)
      if (existingOwner.length > 0 && existingOwner[0].id !== user.id) {
        return NextResponse.json({ error: 'Username already taken' }, { status: 409 })
      }
      await db
        .insert(profiles)
        .values({ id: user.id, username: check.normalized })
        .onConflictDoUpdate({
          target: profiles.id,
          set: { username: check.normalized },
        })
      username = check.normalized
    }

    if (!username) {
      return NextResponse.json({ error: 'Username required' }, { status: 400 })
    }

    // Generate unique room code across ALL rooms to match rooms_code_unique constraint
    let code: string
    let attempts = 0
    do {
      code = generateRoomCode()
      const existing = await db
        .select({ id: rooms.id })
        .from(rooms)
        .where(eq(rooms.code, code))
        .limit(1)
      if (existing.length === 0) break
      attempts++
    } while (attempts < 10)

    if (attempts >= 10) {
      return NextResponse.json({ error: 'Failed to generate unique room code' }, { status: 500 })
    }

    const [room] = await db.insert(rooms).values({
      code,
      hostId: user.id,
      status: 'lobby',
      gameDuration: duration,
      maxPlayers: 8,
      scenarioData: JSON.stringify({ startingCash, startingDebt }),
    }).returning()

    await db.insert(roomPlayers).values({
      roomId: room.id,
      userId: user.id,
      username,
      isHost: true,
      isReady: true,
      status: 'joined',
    })

    return NextResponse.json({
      room: {
        id: room.id,
        code: room.code,
        status: room.status,
        host_id: room.hostId,
        game_duration: room.gameDuration,
        max_players: room.maxPlayers,
        starting_cash: startingCash,
        starting_debt: startingDebt,
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error creating room:', message)
    return NextResponse.json({ error: 'Failed to create room' }, { status: 500 })
  }
}
