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

    // Fetch only scenario IDs first so we never transfer unused days JSON blobs.
    const idRows = await db
      .select({ id: scenarios.id })
      .from(scenarios)
      .where(and(eq(scenarios.status, 'published'), eq(scenarios.duration, duration)))

    if (idRows.length === 0) {
      if (mode !== 'curated' && duration === 30) {
        return buildComposedResponse()
      }
      return NextResponse.json(
        { scenario: null, poolReset: false, source: 'curated' },
        { headers: { 'Cache-Control': 'no-store' } }
      )
    }

    const eligible = idRows.filter((row) => !excluded.has(row.id))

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
      const nonImmediateRepeat = idRows.length > 1 && lastPlayedId
        ? idRows.filter((row) => row.id !== lastPlayedId)
        : idRows
      pool = nonImmediateRepeat.length > 0 ? nonImmediateRepeat : idRows
    }

    const pickedId = pool[Math.floor(Math.random() * pool.length)].id
    const [picked] = await db
      .select({
        id: scenarios.id,
        title: scenarios.title,
        days: scenarios.days,
        initialPrices: scenarios.initialPrices,
      })
      .from(scenarios)
      .where(eq(scenarios.id, pickedId))
      .limit(1)

    if (!picked) {
      return duration === 30 && mode !== 'curated'
        ? buildComposedResponse()
        : NextResponse.json({ scenario: null, poolReset: false, source: 'curated' }, { headers: { 'Cache-Control': 'no-store' } })
    }

    let days: unknown
    let initialPrices: unknown
    try {
      days = JSON.parse(picked.days)
      initialPrices = picked.initialPrices ? JSON.parse(picked.initialPrices) : undefined
    } catch {
      if (duration === 30 && mode !== 'curated') {
        return buildComposedResponse()
      }
      return NextResponse.json({ scenario: null, poolReset: false, source: 'curated' }, { headers: { 'Cache-Control': 'no-store' } })
    }

    return NextResponse.json(
      {
        scenario: {
          id: picked.id,
          title: picked.title,
          days,
          initialPrices,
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
