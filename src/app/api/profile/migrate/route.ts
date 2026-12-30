import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { profiles, gameResults } from '@/db/schema'
import { eq } from 'drizzle-orm'

const VALID_OUTCOMES = new Set([
  'win',
  'break_even',
  'in_debt',
  'bankrupt',
  'imprisoned',
  'deceased',
  'short_squeezed',
  'margin_called',
])
const VALID_DURATIONS = new Set([30, 45, 60])

function clampNonNegInt(value: unknown, max = 1_000_000): number {
  const n = Number(value)
  if (!Number.isFinite(n)) return 0
  return Math.min(max, Math.max(0, Math.trunc(n)))
}

function clampFinite(value: unknown, max = 1e16): number {
  const n = Number(value)
  if (!Number.isFinite(n)) return 0
  return Math.min(max, Math.max(-max, n))
}

export async function POST(request: NextRequest) {
  try {
    const user = await getSessionUser(request)

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const { stats, gameHistory } = body as {
      stats?: {
        totalGamesPlayed?: unknown
        totalEarnings?: unknown
        bestNetWorth?: unknown
        winCount?: unknown
        winStreak?: unknown
        currentStreak?: unknown
      }
      gameHistory?: Array<{
        gameId?: unknown
        duration?: unknown
        finalNetWorth?: unknown
        profitPercent?: unknown
        daysSurvived?: unknown
        outcome?: unknown
        date?: unknown
      }>
    }

    const [profile] = await db
      .select({
        username: profiles.username,
        totalGamesPlayed: profiles.totalGamesPlayed,
      })
      .from(profiles)
      .where(eq(profiles.id, user.id))
      .limit(1)

    if (Array.isArray(gameHistory) && gameHistory.length > 0) {
      const rows = gameHistory
        .slice(-100)
        .filter((entry) =>
          entry &&
          typeof entry.gameId === 'string' &&
          entry.gameId.trim().length > 0 &&
          entry.gameId.length <= 100 &&
          VALID_OUTCOMES.has(String(entry.outcome ?? '')) &&
          VALID_DURATIONS.has(Number(entry.duration)) &&
          Number.isFinite(Number(entry.finalNetWorth))
        )
        .map((entry) => {
          const parsedDate = entry.date ? new Date(String(entry.date)) : new Date()
          const createdAt = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate
          const duration = Number(entry.duration)
          return {
            userId: user.id,
            username: profile?.username ?? null,
            gameId: String(entry.gameId).trim(),
            duration,
            finalNetWorth: Math.round(clampFinite(entry.finalNetWorth)),
            profitPercent: String(clampFinite(entry.profitPercent, 1e9)),
            daysSurvived: Math.min(duration, clampNonNegInt(entry.daysSurvived, 60)),
            outcome: String(entry.outcome),
            createdAt,
          }
        })

      if (rows.length > 0) {
        const inserts = []
        for (let i = 0; i < rows.length; i += 10) {
          inserts.push(
            db
              .insert(gameResults)
              .values(rows.slice(i, i + 10))
              .onConflictDoNothing()
          )
        }
        await db.batch(inserts as [typeof inserts[0], ...typeof inserts])
      }
    }

    const totalGamesPlayed = clampNonNegInt(stats?.totalGamesPlayed)
    if (stats && totalGamesPlayed > 0 && (profile?.totalGamesPlayed ?? 0) === 0) {
      const winCount = Math.min(totalGamesPlayed, clampNonNegInt(stats.winCount))
      const totalEarnings = Math.max(0, clampFinite(stats.totalEarnings))
      const bestNetWorth = clampFinite(stats.bestNetWorth)
      const winStreak = Math.min(winCount, clampNonNegInt(stats.winStreak))
      const currentStreak = Math.min(winCount, clampNonNegInt(stats.currentStreak))

      await db
        .update(profiles)
        .set({
          totalGamesPlayed,
          totalEarnings,
          bestNetWorth,
          winCount,
          winStreak,
          currentStreak,
        })
        .where(eq(profiles.id, user.id))
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error migrating stats:', message, error)
    return NextResponse.json({ error: 'Failed to migrate stats' }, { status: 500 })
  }
}
