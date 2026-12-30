export const dynamic = 'force-dynamic'

import { db } from '@/db'
import { gameResults } from '@/db/schema'
import { requireAdmin } from '@/lib/admin/auth'
import { sql } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const admin = await requireAdmin()
    if (!admin.ok) return admin.response

    const rows = await db
      .select({
        userId: gameResults.userId,
        count: sql<number>`count(*)::int`,
      })
      .from(gameResults)
      .groupBy(gameResults.userId)

    const retention: Record<number, number> = {}
    for (const row of rows) {
      retention[row.count] = (retention[row.count] || 0) + 1
    }

    const sorted = Object.entries(retention)
      .map(([times, users]) => ({ times: Number(times), users }))
      .sort((a, b) => a.times - b.times)

    const totalUsers = rows.length

    return NextResponse.json({ retention: sorted, totalUsers })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Admin retention error:', message, error)
    return NextResponse.json(
      { error: `Retention query failed: ${message}` },
      { status: 500 }
    )
  }
}
