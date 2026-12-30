export const dynamic = 'force-dynamic'

import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { rooms, roomPlayers } from '@/db/schema'
import { eq, and } from 'drizzle-orm'

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getSessionUser()

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { id } = await params

    const roomResult = await db
      .select()
      .from(rooms)
      .where(eq(rooms.id, id))
      .limit(1)

    if (roomResult.length === 0) {
      return NextResponse.json({ error: 'Room not found' }, { status: 404 })
    }

    const room = roomResult[0]

    if (room.status === 'finished') {
      return NextResponse.json({ error: 'Room is closed' }, { status: 400 })
    }

    const playerResult = await db
      .select({ id: roomPlayers.id, status: roomPlayers.status })
      .from(roomPlayers)
      .where(and(eq(roomPlayers.roomId, id), eq(roomPlayers.userId, user.id)))
      .limit(1)

    if (playerResult.length === 0) {
      return NextResponse.json({ error: 'Not in this room' }, { status: 400 })
    }

    const player = playerResult[0]

    // Allow starting if joined or finished (replay)
    if (player.status !== 'joined' && player.status !== 'finished') {
      return NextResponse.json({ error: 'Already playing' }, { status: 400 })
    }

    let startingCash = 50_000
    let startingDebt = 50_000
    let seed: number | undefined
    if (room.scenarioData) {
      try {
        const sd = JSON.parse(room.scenarioData)
        if (typeof sd.startingCash === 'number') startingCash = sd.startingCash
        if (typeof sd.startingDebt === 'number') startingDebt = sd.startingDebt
        if (typeof sd.seed === 'number' && Number.isInteger(sd.seed)) seed = sd.seed
      } catch { /* ignore */ }
    }

    // Generate one shared scenario seed when the room starts so every player trades the same market.
    const updates: Partial<{ status: string; startedAt: Date; scenarioData: string }> = {}
    if (room.status === 'lobby') {
      updates.status = 'playing'
      updates.startedAt = new Date()
    }
    if (seed === undefined && room.gameDuration === 30) {
      seed = Math.floor(Math.random() * 0x7fffffff) + 1
      updates.scenarioData = JSON.stringify({ startingCash, startingDebt, seed })
    }

    await db
      .update(roomPlayers)
      .set({ status: 'playing', currentDay: 0, currentNetWorth: startingCash - startingDebt })
      .where(eq(roomPlayers.id, player.id))

    if (Object.keys(updates).length > 0) {
      await db
        .update(rooms)
        .set(updates)
        .where(eq(rooms.id, id))
    }

    return NextResponse.json({
      success: true,
      settings: {
        game_duration: room.gameDuration,
        starting_cash: startingCash,
        starting_debt: startingDebt,
        seed,
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error starting room:', message, error)
    return NextResponse.json({ error: `Failed to start room: ${message}` }, { status: 500 })
  }
}
