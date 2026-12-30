import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { profiles } from '@/db/schema'
import { and, eq, isNull, lt, or, sql } from 'drizzle-orm'

const REGISTERED_FREE_DAILY_LIMIT = 1

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser(request)

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const today = new Date().toISOString().split('T')[0]

    // Atomic conditional update prevents concurrent free-tier requests bypassing the daily cap.
    const [updated] = await db
      .update(profiles)
      .set({
        gamesPlayedToday: sql`case when substr(${profiles.lastPlayedDate}, 1, 10) = ${today} then ${profiles.gamesPlayedToday} + 1 else 1 end`,
        lastPlayedDate: today,
        totalGamesPlayed: sql`${profiles.totalGamesPlayed} + 1`,
      })
      .where(
        and(
          eq(profiles.id, user.id),
          or(
            eq(profiles.tier, 'pro'),
            isNull(profiles.lastPlayedDate),
            sql`substr(${profiles.lastPlayedDate}, 1, 10) != ${today}`,
            lt(profiles.gamesPlayedToday, REGISTERED_FREE_DAILY_LIMIT),
          ),
        )
      )
      .returning({
        tier: profiles.tier,
        totalGamesPlayed: profiles.totalGamesPlayed,
        gamesPlayedToday: profiles.gamesPlayedToday,
      })

    if (!updated) {
      const [exists] = await db
        .select({ id: profiles.id })
        .from(profiles)
        .where(eq(profiles.id, user.id))
        .limit(1)
      if (!exists) {
        return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
      }
      return NextResponse.json(
        { error: 'Daily game limit reached', remaining: 0 },
        { status: 429 }
      )
    }

    return NextResponse.json({
      success: true,
      totalGamesPlayed: updated.totalGamesPlayed,
      gamesPlayedToday: updated.gamesPlayedToday,
      tier: updated.tier,
      remaining: updated.tier === 'pro' ? null : 0,
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error incrementing games played:', message, error)
    return NextResponse.json({ error: 'Failed to increment games played' }, { status: 500 })
  }
}
