import { NextRequest, NextResponse } from 'next/server'
import { eq } from 'drizzle-orm'
import { db } from '@/db'
import { gameResults, profiles, tradeLogs } from '@/db/schema'
import { createServerSupabaseClient } from '@/lib/supabase/server'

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
const USERNAME_RE = /^[a-z0-9_]{3,15}$/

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

    if (typeof finalNetWorth !== 'number' || !Number.isFinite(finalNetWorth)) {
      return NextResponse.json({ error: 'Invalid finalNetWorth' }, { status: 400 })
    }

    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    let profile: typeof profiles.$inferSelect | null = null
    if (user) {
      const [found] = await db
        .select()
        .from(profiles)
        .where(eq(profiles.id, user.id))
        .limit(1)
      profile = found ?? null
    }

    const normalizedBodyUsername =
      typeof bodyUsername === 'string' ? bodyUsername.trim().toLowerCase() : null

    let username: string | null = null
    if (user) {
      username = profile?.username ?? normalizedBodyUsername
    } else {
      if (!normalizedBodyUsername || !USERNAME_RE.test(normalizedBodyUsername)) {
        return NextResponse.json({ error: 'Invalid username' }, { status: 400 })
      }
      // Prevent anonymous guests from impersonating a registered user's leaderboard name.
      const [registeredOwner] = await db
        .select({ id: profiles.id })
        .from(profiles)
        .where(eq(profiles.username, normalizedBodyUsername))
        .limit(1)
      if (registeredOwner) {
        return NextResponse.json(
          { error: 'Username belongs to a registered account' },
          { status: 403 }
        )
      }
      username = normalizedBodyUsername
    }

    if (username && !USERNAME_RE.test(username)) {
      return NextResponse.json({ error: 'Invalid username' }, { status: 400 })
    }

    const roundedNetWorth = Math.round(finalNetWorth)

    if (gameData) {
      const gameId = typeof gameData.gameId === 'string' ? gameData.gameId.trim() : ''
      const duration = Number(gameData.duration)
      const daysSurvived = Math.trunc(Number(gameData.daysSurvived))
      const profitPercent = Number(gameData.profitPercent ?? 0)
      const outcome = typeof gameData.outcome === 'string' ? gameData.outcome : ''

      if (!gameId || gameId.length > 100) {
        return NextResponse.json({ error: 'Invalid gameId' }, { status: 400 })
      }
      if (!VALID_DURATIONS.has(duration)) {
        return NextResponse.json({ error: 'Invalid duration' }, { status: 400 })
      }
      if (!Number.isFinite(daysSurvived) || daysSurvived < 0 || daysSurvived > 60) {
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
        })
        .onConflictDoNothing()
        .returning({ id: gameResults.id })

      // Update authenticated user's career stats only on the first insert for this gameId.
      if (user && profile && inserted.length > 0) {
        const isWin = outcome === 'win'
        const earned = Math.max(0, roundedNetWorth)
        const nextCurrentStreak = isWin ? (profile.currentStreak ?? 0) + 1 : 0
        const nextWinStreak = isWin
          ? Math.max(profile.winStreak ?? 0, nextCurrentStreak)
          : (profile.winStreak ?? 0)

        await db
          .update(profiles)
          .set({
            totalEarnings: Number(profile.totalEarnings ?? 0) + earned,
            bestNetWorth: Math.max(Number(profile.bestNetWorth ?? 0), roundedNetWorth),
            winCount: isWin ? (profile.winCount ?? 0) + 1 : (profile.winCount ?? 0),
            currentStreak: nextCurrentStreak,
            winStreak: nextWinStreak,
          })
          .where(eq(profiles.id, user.id))
      }

      // Bulk insert trade logs (fire-and-forget style, don't fail the whole request)
      if (username && Array.isArray(tradeLogEntries) && tradeLogEntries.length > 0) {
        try {
          const rows = tradeLogEntries.map((t) => ({
            username: username!,
            gameId,
            assetId: t.assetId,
            assetName: t.assetName,
            action: t.action,
            category: t.category,
            quantity: t.quantity != null ? String(t.quantity) : null,
            price: t.price != null ? String(t.price) : null,
            totalValue: t.totalValue != null ? String(t.totalValue) : null,
            leverage: t.leverage ?? null,
            profitLoss: t.profitLoss != null ? String(t.profitLoss) : null,
            day: t.day,
          }))
          await db.insert(tradeLogs).values(rows)
        } catch (err) {
          console.error('Error inserting trade logs:', err)
        }
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error recording game:', message, error)
    return NextResponse.json({ error: `Failed to record game: ${message}` }, { status: 500 })
  }
}
