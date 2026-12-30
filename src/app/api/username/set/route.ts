import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { gameResults, profiles } from '@/db/schema'
import { and, eq, isNull } from 'drizzle-orm'
import { validateUsername } from '@/lib/usernames'

const VALID_OUTCOMES = new Set([
  'win', 'break_even', 'in_debt', 'bankrupt',
  'imprisoned', 'deceased', 'short_squeezed', 'margin_called',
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
      return NextResponse.json({ success: false, error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const { username, localStats } = body as {
      username?: unknown
      localStats?: {
        totalGamesPlayed?: unknown
        totalEarnings?: unknown
        bestNetWorth?: unknown
        winCount?: unknown
        winStreak?: unknown
        currentStreak?: unknown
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
    }

    const check = validateUsername(username)
    if (!check.valid) {
      return NextResponse.json(
        { success: false, error: check.reason },
        { status: username ? 200 : 400 }
      )
    }
    const trimmed = check.normalized

    const [currentProfile, existingOwner] = await db.batch([
      db
        .select({ username: profiles.username, totalGamesPlayed: profiles.totalGamesPlayed })
        .from(profiles)
        .where(eq(profiles.id, user.id))
        .limit(1),
      db
        .select({ id: profiles.id })
        .from(profiles)
        .where(eq(profiles.username, trimmed))
        .limit(1),
    ])

    const profile = currentProfile[0]
    if (profile?.username && profile.username !== trimmed) {
      return NextResponse.json({ success: false, error: 'Username cannot be changed' }, { status: 400 })
    }

    if (existingOwner.length > 0 && existingOwner[0].id !== user.id) {
      return NextResponse.json({ success: false, error: 'Username already taken' })
    }

    await db
      .insert(profiles)
      .values({ id: user.id, username: trimmed })
      .onConflictDoUpdate({
        target: profiles.id,
        set: { username: trimmed },
      })

    // Backfill any previously migrated game_results rows that lacked a username.
    await db
      .update(gameResults)
      .set({ username: trimmed })
      .where(and(eq(gameResults.userId, user.id), isNull(gameResults.username)))

    // Migrate guest localStats sent from /onboarding when the profile has no games yet.
    if (localStats && (profile?.totalGamesPlayed ?? 0) === 0) {
      const totalGamesPlayed = clampNonNegInt(localStats.totalGamesPlayed)
      const winCount = Math.min(totalGamesPlayed, clampNonNegInt(localStats.winCount))
      const totalEarnings = Math.max(0, clampFinite(localStats.totalEarnings))
      const bestNetWorth = clampFinite(localStats.bestNetWorth)
      const winStreak = Math.min(winCount, clampNonNegInt(localStats.winStreak))
      const currentStreak = Math.min(winCount, clampNonNegInt(localStats.currentStreak))

      if (totalGamesPlayed > 0) {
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

      if (Array.isArray(localStats.gameHistory) && localStats.gameHistory.length > 0) {
        const rows = localStats.gameHistory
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
              username: trimmed,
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
            inserts.push(db.insert(gameResults).values(rows.slice(i, i + 10)).onConflictDoNothing())
          }
          await db.batch(inserts as [typeof inserts[0], ...typeof inserts])
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false, error: 'Something went wrong' }, { status: 500 })
  }
}
