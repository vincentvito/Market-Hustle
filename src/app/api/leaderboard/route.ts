export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { getLeaderboard } from '@/lib/game/leaderboardData'

const VALID_PERIODS = new Set(['daily', 'all', 'worst'])
const VALID_DURATIONS = new Set([30, 45, 60])

export async function GET(request: NextRequest) {
  try {
    const rawPeriod = request.nextUrl.searchParams.get('period') ?? 'all'
    if (!VALID_PERIODS.has(rawPeriod)) {
      return NextResponse.json({ entries: [], error: 'Invalid period' }, { status: 400 })
    }
    const period = rawPeriod as 'daily' | 'all' | 'worst'

    const durationParam = request.nextUrl.searchParams.get('duration')
    let duration: number | undefined
    if (durationParam !== null && durationParam !== '') {
      const parsed = Number(durationParam)
      if (!Number.isInteger(parsed) || !VALID_DURATIONS.has(parsed)) {
        return NextResponse.json({ entries: [], error: 'Invalid duration' }, { status: 400 })
      }
      duration = parsed
    }

    const { entries } = await getLeaderboard(period, duration)

    return NextResponse.json(
      { entries },
      {
        headers: {
          'Cache-Control': period === 'daily'
            ? 'public, s-maxage=30, stale-while-revalidate=60'
            : 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    )
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Leaderboard error:', message, error)
    return NextResponse.json({ entries: [], error: 'Leaderboard failed' }, { status: 500 })
  }
}
