import { db } from '@/db'
import { gameResults } from '@/db/schema'
import { desc, asc, gte, eq, and, isNotNull, lt, sql } from 'drizzle-orm'

export const BILLIONAIRE_ENTRIES = [
  { username: 'Elon Musk', score: 852_500_000_000 },
  { username: 'Larry Page', score: 277_900_000_000 },
  { username: 'Sergey Brin', score: 256_300_000_000 },
  { username: 'Jeff Bezos', score: 249_300_000_000 },
  { username: 'Mark Zuckerberg', score: 237_000_000_000 },
]

export async function getLeaderboard(period: 'daily' | 'all' | 'worst', duration?: number) {
  const isWorst = period === 'worst'

  const conditions = [isNotNull(gameResults.username)]
  if (period === 'daily') {
    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)
    conditions.push(gte(gameResults.createdAt, today))
  }
  if (isWorst) {
    conditions.push(lt(gameResults.finalNetWorth, 0))
  }
  if (duration) {
    conditions.push(eq(gameResults.duration, duration))
  }

  const whereClause = conditions.length > 1 ? and(...conditions) : conditions[0]
  const scoreExpr = isWorst
    ? sql<number>`min(${gameResults.finalNetWorth})`
    : sql<number>`max(${gameResults.finalNetWorth})`

  const data = await db
    .select({
      username: gameResults.username,
      score: scoreExpr,
    })
    .from(gameResults)
    .where(whereClause)
    .groupBy(gameResults.username)
    .orderBy(isWorst ? asc(scoreExpr) : desc(scoreExpr))
    .limit(100)

  const bestByUser = new Map<string, { username: string; score: number }>()
  for (const row of data) {
    if (!row.username) continue
    bestByUser.set(row.username, { username: row.username, score: Number(row.score) })
  }

  // Merge billionaire entries into all-time leaderboard only
  if (period === 'all') {
    for (const entry of BILLIONAIRE_ENTRIES) {
      bestByUser.set(entry.username, entry)
    }
  }

  const entries = Array.from(bestByUser.values())
    .sort((a, b) => isWorst ? a.score - b.score : b.score - a.score)
    .slice(0, 100)

  return { entries }
}
