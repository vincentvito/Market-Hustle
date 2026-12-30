import { NextRequest, NextResponse } from 'next/server'
import { eq, sql } from 'drizzle-orm'
import { db } from '@/db'
import { gameResults, profiles, tradeLogs } from '@/db/schema'
import { getSessionUser } from '@/lib/auth'
import { getWorkerContext } from '@/lib/cf-env'
import { validateUsername } from '@/lib/usernames'

const VALID_DURATIONS = new Set([30, 45, 60])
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
const MAX_NET_WORTH = 1e16
const MAX_TRADE_LOGS = 500
const MAX_OFFLINE_AGE_MS = 7 * 86_400_000

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      username: bodyUsername,
      finalNetWorth,
      gameData,
      tradeLogs: tradeLogEntries,
    } = body as {
      username?: unknown
      finalNetWorth?: unknown
      gameData?: {
        gameId?: unknown
        duration?: unknown
        profitPercent?: unknown
        daysSurvived?: unknown
        outcome?: unknown
        playedAt?: unknown
      }
      tradeLogs?: Array<{
        assetId: string
        assetName: string
        action: string
        category: string
        quantity?: number
        price?: number
        totalValue?: number
        leverage?: number
        profitLoss?: number
        day: number
      }>
    }

    if (
      typeof finalNetWorth !== 'number' ||
      !Number.isFinite(finalNetWorth) ||
      Math.abs(finalNetWorth) > MAX_NET_WORTH
    ) {
      return NextResponse.json({ error: 'Invalid finalNetWorth' }, { status: 400 })
    }

    const user = await getSessionUser(request)

    let profile: typeof profiles.$inferSelect | null = null
    if (user) {
      const [found] = await db
        .select()
        .from(profiles)
        .where(eq(profiles.id, user.id))
        .limit(1)
      profile = found ?? null
    }

    let username: string | null = null
    if (user) {
      if (profile?.username) {
        username = profile.username
      } else if (typeof bodyUsername === 'string' && bodyUsername.trim()) {
        const check = validateUsername(bodyUsername)
        if (!check.valid) {
          return NextResponse.json({ error: check.reason }, { status: 400 })
        }
        username = check.normalized
      }
    } else {
      const check = validateUsername(bodyUsername)
      if (!check.valid) {
        return NextResponse.json({ error: check.reason }, { status: 400 })
      }
      // Prevent anonymous guests from impersonating a registered user's leaderboard name.
      const [registeredOwner] = await db
        .select({ id: profiles.id })
        .from(profiles)
        .where(eq(profiles.username, check.normalized))
        .limit(1)
      if (registeredOwner) {
        return NextResponse.json(
          { error: 'Username belongs to a registered account' },
          { status: 403 }
        )
      }
      username = check.normalized
    }

    const roundedNetWorth = Math.round(finalNetWorth)

    if (gameData) {
      const gameId = typeof gameData.gameId === 'string' ? gameData.gameId.trim() : ''
      const duration = Number(gameData.duration)
      const daysSurvived = Math.trunc(Number(gameData.daysSurvived))
      const profitPercent = Number(gameData.profitPercent ?? 0)
      const outcome = typeof gameData.outcome === 'string' ? gameData.outcome : ''
      const rawPlayedAt = Number(gameData.playedAt)
      const now = Date.now()
      const createdAt = Number.isFinite(rawPlayedAt)
        ? new Date(Math.min(now, Math.max(now - MAX_OFFLINE_AGE_MS, rawPlayedAt)))
        : new Date(now)

      if (!gameId || gameId.length > 100) {
        return NextResponse.json({ error: 'Invalid gameId' }, { status: 400 })
      }
      if (!VALID_DURATIONS.has(duration)) {
        return NextResponse.json({ error: 'Invalid duration' }, { status: 400 })
      }
      if (!Number.isFinite(daysSurvived) || daysSurvived < 0 || daysSurvived > duration) {
        return NextResponse.json({ error: 'Invalid daysSurvived' }, { status: 400 })
      }
      if (!VALID_OUTCOMES.has(outcome)) {
        return NextResponse.json({ error: 'Invalid outcome' }, { status: 400 })
      }
      if (!Number.isFinite(profitPercent)) {
        return NextResponse.json({ error: 'Invalid profitPercent' }, { status: 400 })
      }

      const inserted = await db
        .insert(gameResults)
        .values({
          userId: user?.id ?? null,
          username,
          gameId,
          duration,
          finalNetWorth: roundedNetWorth,
          profitPercent: String(profitPercent),
          daysSurvived,
          outcome,
          createdAt,
        })
        .onConflictDoNothing()
        .returning({ id: gameResults.id })

      // Update authenticated user's career stats and trade logs only on the first insert for this gameId.
      if (inserted.length > 0) {
        if (user && profile) {
          const isWin = outcome === 'win'
          const earned = Math.max(0, roundedNetWorth)
          const nextCurrentStreakSql = isWin
            ? sql`${profiles.currentStreak} + 1`
            : sql`0`
          const nextWinStreakSql = isWin
            ? sql`MAX(${profiles.winStreak}, ${profiles.currentStreak} + 1)`
            : profiles.winStreak

          await db
            .update(profiles)
            .set({
              totalEarnings: sql`${profiles.totalEarnings} + ${earned}`,
              bestNetWorth: sql`MAX(${profiles.bestNetWorth}, ${roundedNetWorth})`,
              winCount: isWin ? sql`${profiles.winCount} + 1` : profiles.winCount,
              currentStreak: nextCurrentStreakSql,
              winStreak: nextWinStreakSql,
            })
            .where(eq(profiles.id, user.id))
        }

        if (username && Array.isArray(tradeLogEntries) && tradeLogEntries.length > 0) {
          const rows = tradeLogEntries
            .slice(0, MAX_TRADE_LOGS)
            .filter((t) => t && typeof t.assetId === 'string' && typeof t.action === 'string')
            .map((t) => ({
              username: username!,
              gameId,
              assetId: String(t.assetId).slice(0, 64),
              assetName: String(t.assetName || t.assetId).slice(0, 64),
              action: String(t.action).slice(0, 32),
              category: String(t.category || 'stock').slice(0, 32),
              quantity: t.quantity != null ? String(t.quantity) : null,
              price: t.price != null ? String(t.price) : null,
              totalValue: t.totalValue != null ? String(t.totalValue) : null,
              leverage: t.leverage ?? null,
              profitLoss: t.profitLoss != null ? String(t.profitLoss) : null,
              day: Number.isFinite(t.day) ? Math.max(0, Math.min(duration, Math.trunc(t.day))) : 0,
            }))

          if (rows.length > 0) {
            const inserts = []
            for (let i = 0; i < rows.length; i += 8) {
              inserts.push(db.insert(tradeLogs).values(rows.slice(i, i + 8)))
            }
            const writePromise = db
              .batch(inserts as [typeof inserts[0], ...typeof inserts])
              .catch((err) => console.error('Error inserting trade logs:', err))
            const ctx = getWorkerContext()?.ctx
            if (ctx?.waitUntil) {
              ctx.waitUntil(writePromise)
            } else {
              await writePromise
            }
          }
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error recording game:', message, error)
    return NextResponse.json({ error: 'Failed to record game' }, { status: 500 })
  }
}
