import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { guestDailyPlays } from '@/db/schema'
import { and, gte, inArray, sql } from 'drizzle-orm'
import { isDev } from '@/lib/env'

const GUEST_TOTAL_LIMIT = 3
const WINDOW_DAYS = 30

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim()
  if (cfIp) return cfIp
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip')?.trim() ?? 'unknown'
}

async function hashIp(ip: string): Promise<string> {
  const bytes = new TextEncoder().encode(`mh-guest-v1:${ip}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

function cutoffDate(): string {
  const d = new Date(Date.now() - WINDOW_DAYS * 86_400_000)
  return d.toISOString().split('T')[0]
}

async function getPlayedCount(ip: string, hashedIp: string): Promise<number> {
  const [result] = await db
    .select({ total: sql<number>`coalesce(sum(${guestDailyPlays.gamesPlayed}), 0)` })
    .from(guestDailyPlays)
    .where(
      and(
        inArray(guestDailyPlays.ip, [hashedIp, ip]),
        gte(guestDailyPlays.playedDate, cutoffDate()),
      )
    )
  return Number(result?.total ?? 0)
}

export async function GET(request: NextRequest) {
  if (isDev) {
    return NextResponse.json({ allowed: true, remaining: GUEST_TOTAL_LIMIT })
  }

  try {
    const ip = getClientIp(request)
    const hashedIp = await hashIp(ip)
    const totalPlayed = await getPlayedCount(ip, hashedIp)
    const remaining = Math.max(0, GUEST_TOTAL_LIMIT - totalPlayed)
    return NextResponse.json({ allowed: totalPlayed < GUEST_TOTAL_LIMIT, remaining })
  } catch {
    return NextResponse.json({ allowed: true, remaining: 1 })
  }
}

export async function POST(request: NextRequest) {
  if (isDev) {
    return NextResponse.json({ allowed: true, remaining: GUEST_TOTAL_LIMIT })
  }

  try {
    const ip = getClientIp(request)
    const hashedIp = await hashIp(ip)
    const totalPlayed = await getPlayedCount(ip, hashedIp)

    if (totalPlayed >= GUEST_TOTAL_LIMIT) {
      return NextResponse.json({ allowed: false, remaining: 0 })
    }

    const today = new Date().toISOString().split('T')[0]
    await db
      .insert(guestDailyPlays)
      .values({ ip: hashedIp, playedDate: today, gamesPlayed: 1 })
      .onConflictDoUpdate({
        target: [guestDailyPlays.ip, guestDailyPlays.playedDate],
        set: {
          gamesPlayed: sql`${guestDailyPlays.gamesPlayed} + 1`,
        },
      })

    return NextResponse.json({ allowed: true, remaining: GUEST_TOTAL_LIMIT - totalPlayed - 1 })
  } catch {
    return NextResponse.json({ allowed: true, remaining: 1 })
  }
}
