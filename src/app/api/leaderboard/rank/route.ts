export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { gameResults } from '@/db/schema'
import { sql, and, gte, eq, isNotNull } from 'drizzle-orm'
import { BILLIONAIRE_ENTRIES } from '@/lib/game/leaderboardData'

const VALID_DURATIONS = new Set([30, 45, 60])

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const username = searchParams.get('username')?.trim()
    const scoreStr = searchParams.get('score')
    const durationStr = searchParams.get('duration')

    if (!username || !scoreStr || !durationStr) {
      return NextResponse.json({ error: 'Missing required params: username, score, duration' }, { status: 400 })
    }

    const score = Number(scoreStr)
    const duration = Number(durationStr)

    if (!Number.isFinite(score) || !Number.isInteger(duration) || !VALID_DURATIONS.has(duration)) {
      return NextResponse.json({ error: 'Invalid score or duration' }, { status: 400 })
    }
    const targetScore = Math.round(score)

    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)

    const allPlayersSub = db
      .select({
        maxScore: sql<number>`max(${gameResults.finalNetWorth})`.as('max_score'),
      })
      .from(gameResults)
      .where(and(eq(gameResults.duration, duration), isNotNull(gameResults.username)))
      .groupBy(gameResults.username)
      .as('all_players')

    const dailyPlayersSub = db
      .select({
        maxScore: sql<number>`max(${gameResults.finalNetWorth})`.as('max_score'),
      })
      .from(gameResults)
      .where(and(
        eq(gameResults.duration, duration),
        gte(gameResults.createdAt, today),
        isNotNull(gameResults.username),
      ))
      .groupBy(gameResults.username)
      .as('daily_players')

    const [[allRow], [dailyRow]] = await db.batch([
      db
        .select({
          total: sql<number>`count(*)`,
          better: sql<number>`coalesce(sum(case when ${allPlayersSub.maxScore} > ${targetScore} then 1 else 0 end), 0)`,
        })
        .from(allPlayersSub),
      db
        .select({
          total: sql<number>`count(*)`,
          better: sql<number>`coalesce(sum(case when ${dailyPlayersSub.maxScore} > ${targetScore} then 1 else 0 end), 0)`,
        })
        .from(dailyPlayersSub),
    ])

    const billionairesAbove = BILLIONAIRE_ENTRIES.filter((b) => b.score > targetScore).length
    const allTimeRank = Number(allRow?.better ?? 0) + billionairesAbove + 1
    const allTimeTotal = Number(allRow?.total ?? 0) + BILLIONAIRE_ENTRIES.length

    const dailyRank = Number(dailyRow?.better ?? 0) + 1
    const dailyTotal = Number(dailyRow?.total ?? 0)

    return NextResponse.json({
      dailyRank,
      dailyTotal,
      allTimeRank,
      allTimeTotal,
    })
  } catch (error) {
    console.error('Rank endpoint error:', error)
    return NextResponse.json({ error: 'Failed to compute rank' }, { status: 500 })
  }
}
