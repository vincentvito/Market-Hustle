import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { guestDailyPlays } from '@/db/schema'
import { eq, sql } from 'drizzle-orm'
import { isDev } from '@/lib/env'

const GUEST_TOTAL_LIMIT = 3

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get('cf-connecting-ip')?.trim()
  if (cfIp) return cfIp
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') ?? 'unknown'
}

export async function POST(request: NextRequest) {
  if (isDev) {
    return NextResponse.json({ allowed: true, remaining: GUEST_TOTAL_LIMIT })
  }

  try {
    const ip = getClientIp(request)

    const [result] = await db
      .select({ total: sql<number>`coalesce(sum(${guestDailyPlays.gamesPlayed}), 0)` })
      .from(guestDailyPlays)
      .where(eq(guestDailyPlays.ip, ip))

    const totalPlayed = Number(result?.total ?? 0)

    if (totalPlayed >= GUEST_TOTAL_LIMIT) {
      return NextResponse.json({ allowed: false, remaining: 0 })
    }

    const today = new Date().toISOString().split('T')[0]
    await db
      .insert(guestDailyPlays)
      .values({ ip, playedDate: today, gamesPlayed: 1 })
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
