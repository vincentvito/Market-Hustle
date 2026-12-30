export const dynamic = 'force-dynamic'

import { db } from '@/db'
import { scenarios } from '@/db/schema'
import { composeVerifiedScenario } from '@/lib/game/composer'
import { and, eq } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

function generateRandomSeed(): number {
  return Math.floor(Math.random() * 0x7fffffff) + 1
}

export async function GET(request: NextRequest) {
  try {
    const durationParam = Number(request.nextUrl.searchParams.get('duration') || '30')
    const duration = Number.isInteger(durationParam) && durationParam > 0 ? durationParam : 30
    const mode = request.nextUrl.searchParams.get('mode') // 'composed' | 'curated' | null
    const seedParam = request.nextUrl.searchParams.get('seed')
    const excludeParam = request.nextUrl.searchParams.get('exclude') || ''
    const excludeList = excludeParam
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean)
    const excluded = new Set(excludeList)

    const buildComposedResponse = () => {
      const parsedSeed = seedParam !== null ? Number(seedParam) : NaN
      const requestedSeed =
        Number.isInteger(parsedSeed) && parsedSeed >= 0
          ? parsedSeed
          : generateRandomSeed()
      const { scenario, meta } = composeVerifiedScenario(requestedSeed)
      return NextResponse.json(
        {
          scenario,
          poolReset: false,
          source: 'composed',
          seed: meta.seed,
          meta: {
            primaryTheme: meta.primaryTheme,
            secondaryTheme: meta.secondaryTheme,
            archetype: meta.archetype,
            score: meta.score,
            grade: meta.grade,
            attempts: meta.attempts,
          },
        },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    }

    if (mode === 'composed' && duration === 30) {
      return buildComposedResponse()
    }

    const rows = await db
      .select({
        id: scenarios.id,
        title: scenarios.title,
        days: scenarios.days,
        initialPrices: scenarios.initialPrices,
      })
      .from(scenarios)
      .where(and(eq(scenarios.status, 'published'), eq(scenarios.duration, duration)))

    if (rows.length === 0) {
      if (mode !== 'curated' && duration === 30) {
        return buildComposedResponse()
      }
      return NextResponse.json(
        { scenario: null, poolReset: false, source: 'curated' },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    }

    const eligible = rows.filter((row) => !excluded.has(row.id))

    // Blended infinite progression for default 30-day random runs:
    // - While player still has unseen curated flagships: 50% curated / 50% freshly composed
    // - After all curated flagships seen: 85% freshly composed / 15% curated replay
    if (mode !== 'curated' && duration === 30) {
      const composedChance = eligible.length > 0 ? 0.5 : 0.85
      if (Math.random() < composedChance) {
        return buildComposedResponse()
      }
    }

    let poolReset = false
    let pool = eligible

    if (eligible.length === 0) {
      poolReset = true
      const lastPlayedId = excludeList[excludeList.length - 1]
      const nonImmediateRepeat = rows.length > 1 && lastPlayedId
        ? rows.filter((row) => row.id !== lastPlayedId)
        : rows
      pool = nonImmediateRepeat.length > 0 ? nonImmediateRepeat : rows
    }

    const picked = pool[Math.floor(Math.random() * pool.length)]

    return NextResponse.json(
      {
        scenario: {
          id: picked.id,
          title: picked.title,
          days: JSON.parse(picked.days),
          initialPrices: picked.initialPrices ? JSON.parse(picked.initialPrices) : undefined,
        },
        poolReset,
        source: 'curated',
      },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (error) {
    console.error('Random scenario error:', error)
    return NextResponse.json({ error: 'Failed to select scenario' }, { status: 500 })
  }
}
