import { ASSETS } from '@/lib/game/assets'
import type { ScriptedDay } from '@/lib/game/scriptedGames/types'
import { CANON_BEATS } from './scenarioCanon'

export interface SimulatedAssetStats {
  id: string
  name: string
  startPrice: number
  endPrice: number
  minPrice: number
  maxPrice: number
  minRatio: number
  maxRatio: number
  buyHoldReturnPct: number
  bigMoveDays: number // days with |effect| >= 12%
}

export interface ScenarioSimulationReport {
  score: number
  grade: 'S' | 'A' | 'B' | 'C' | 'D'
  daysCount: number
  assetStats: SimulatedAssetStats[]
  predictionMarkets: {
    totalForecasts: number
    resolvedForecasts: number
    surpriseCount: number
    orphanedDays: number[]
  }
  familiarity: {
    matchedCanonIds: string[]
    familiarDayCount: number
    familiarityRatio: number
  }
  pacing: {
    activeAssetCount: number
    encounterDays: number[]
    startupOfferDays: number[]
    flavorCoveragePct: number
    consecutiveExtremeCrashDays: number
    bestBuyHoldPct: number
    oracleSwingReturnPct: number
  }
  issues: string[]
  warnings: string[]
}

export function simulateScenario(
  days: ScriptedDay[],
  initialPrices?: Record<string, number>
): ScenarioSimulationReport {
  const sorted = [...days].sort((a, b) => a.day - b.day)
  const prices: Record<string, number> = {}
  const startPrices: Record<string, number> = {}
  const minPrices: Record<string, number> = {}
  const maxPrices: Record<string, number> = {}
  const bigMoveDays: Record<string, number> = {}

  for (const asset of ASSETS) {
    const start = initialPrices?.[asset.id] ?? asset.basePrice
    prices[asset.id] = start
    startPrices[asset.id] = start
    minPrices[asset.id] = start
    maxPrices[asset.id] = start
    bigMoveDays[asset.id] = 0
  }

  let oracleCapital = 1
  const encounterDays: number[] = []
  const startupOfferDays: number[] = []
  let flavorDays = 0
  let consecutiveExtremeCrashDays = 0
  let prevDayExtremeCrash = false

  // Track prediction markets by their sorted label signature
  const forecastSignature = (forecast: readonly { label: string; percent: number }[]) =>
    forecast.map((f) => `${f.label}:${f.percent}`).join('|')

  const openForecasts = new Map<string, number>() // signature -> first rumor day
  let totalForecasts = 0
  let resolvedForecasts = 0
  let surpriseCount = 0
  const matchedCanonIds = new Set<string>()
  let familiarDayCount = 0

  for (const day of sorted) {
    const dailyEffects: Record<string, number> = {}
    let dayText = ''
    let dayHasBigResolution = false

    for (const item of day.news) {
      dayText += ' ' + item.headline.toLowerCase()
      if (item.watch) dayText += ' ' + item.watch.toLowerCase()

      for (const [assetId, eff] of Object.entries(item.effects || {})) {
        dailyEffects[assetId] = (dailyEffects[assetId] || 0) + eff
      }

      if (item.forecast && item.forecast.length >= 2) {
        const sig = forecastSignature(item.forecast)
        if (!openForecasts.has(sig)) {
          openForecasts.set(sig, day.day)
          totalForecasts++
        }
      }

      if (item.surprise) {
        surpriseCount++
        dayHasBigResolution = true
      }

      if (item.labelType === 'news' || item.labelType === 'breaking' || item.labelType === 'developing') {
        const maxAbs = Math.max(0, ...Object.values(item.effects || {}).map((v) => Math.abs(v)))
        if (maxAbs >= 0.10) {
          dayHasBigResolution = true
        }
      }
    }

    if (day.flavorHeadline) {
      flavorDays++
      dayText += ' ' + day.flavorHeadline.toLowerCase()
    }
    if (day.encounter) encounterDays.push(day.day)
    if (day.startupOffer) startupOfferDays.push(day.day)

    if (day.priceNudges) {
      for (const { assetId, nudge } of day.priceNudges) {
        dailyEffects[assetId] = (dailyEffects[assetId] || 0) + nudge
      }
    }

    // Resolve any open forecast whose rumor appeared 1-3 days earlier when a material resolution fires
    if (dayHasBigResolution) {
      for (const [sig, startDay] of Array.from(openForecasts.entries())) {
        if (day.day > startDay && day.day - startDay <= 3) {
          openForecasts.delete(sig)
          resolvedForecasts++
        }
      }
    }

    // Canon familiarity check
    let dayMatchedCanon = false
    for (const beat of CANON_BEATS) {
      if (beat.keywords.some((kw) => dayText.includes(kw))) {
        matchedCanonIds.add(beat.id)
        dayMatchedCanon = true
      }
    }
    if (dayMatchedCanon) familiarDayCount++

    // Apply price movements & track best single-day long swing
    let bestDailyGain = 0
    let extremeCrashToday = false

    for (const asset of ASSETS) {
      const eff = dailyEffects[asset.id] || 0
      if (Math.abs(eff) >= 0.12) bigMoveDays[asset.id]++
      if (eff <= -0.30) extremeCrashToday = true
      if (eff > bestDailyGain) bestDailyGain = eff

      const nextPrice = Math.max(startPrices[asset.id] * 0.05, prices[asset.id] * (1 + eff))
      prices[asset.id] = nextPrice
      if (nextPrice < minPrices[asset.id]) minPrices[asset.id] = nextPrice
      if (nextPrice > maxPrices[asset.id]) maxPrices[asset.id] = nextPrice
    }

    // Conservative active-trader oracle (captures 50% of the best daily move when >= 8%)
    if (bestDailyGain >= 0.08) {
      oracleCapital *= 1 + bestDailyGain * 0.5
    }

    if (extremeCrashToday && prevDayExtremeCrash) {
      consecutiveExtremeCrashDays++
    }
    prevDayExtremeCrash = extremeCrashToday
  }

  const orphanedDays = Array.from(openForecasts.values()).sort((a, b) => a - b)

  const assetStats: SimulatedAssetStats[] = ASSETS.map((asset) => {
    const startPrice = startPrices[asset.id]
    const endPrice = prices[asset.id]
    return {
      id: asset.id,
      name: asset.name,
      startPrice,
      endPrice: Math.round(endPrice * 100) / 100,
      minPrice: Math.round(minPrices[asset.id] * 100) / 100,
      maxPrice: Math.round(maxPrices[asset.id] * 100) / 100,
      minRatio: Math.round((minPrices[asset.id] / startPrice) * 100) / 100,
      maxRatio: Math.round((maxPrices[asset.id] / startPrice) * 100) / 100,
      buyHoldReturnPct: Math.round(((endPrice - startPrice) / startPrice) * 100),
      bigMoveDays: bigMoveDays[asset.id],
    }
  })

  const activeAssetCount = assetStats.filter((a) => a.bigMoveDays > 0).length
  const bestBuyHoldPct = Math.max(...assetStats.map((a) => a.buyHoldReturnPct))
  const oracleSwingReturnPct = Math.round((oracleCapital - 1) * 100)
  const flavorCoveragePct = sorted.length > 0 ? Math.round((flavorDays / sorted.length) * 100) : 0
  const familiarityRatio = sorted.length > 0 ? Math.round((familiarDayCount / sorted.length) * 100) / 100 : 0

  const issues: string[] = []
  const warnings: string[] = []
  let score = 100

  // 1. Price bounds check
  for (const stat of assetStats) {
    if (stat.minRatio < 0.15) {
      issues.push(`${stat.name} crashes to ${Math.round(stat.minRatio * 100)}% of base price (floor risk)`)
      score -= 10
    } else if (stat.minRatio < 0.25) {
      warnings.push(`${stat.name} dips very low (${Math.round(stat.minRatio * 100)}% of base)`)
      score -= 2
    }
    if (stat.maxRatio > 15) {
      issues.push(`${stat.name} explodes to ${stat.maxRatio}x base price`)
      score -= 8
    }
  }

  // 2. Prediction market setups (key to playable rumors)
  if (totalForecasts < 4) {
    issues.push(`Only ${totalForecasts} prediction-market rumor setups (target 5-8 for playable decisions)`)
    score -= 18
  } else if (totalForecasts < 5) {
    warnings.push(`Only ${totalForecasts} prediction-market setups (5-8 is ideal)`)
    score -= 4
  }

  if (orphanedDays.length > 0) {
    issues.push(`Unresolved forecast rumor(s) on day(s): ${orphanedDays.join(', ')}`)
    score -= 6 * orphanedDays.length
  }

  if (surpriseCount === 0 && totalForecasts >= 4) {
    warnings.push('No underdog surprises — include 1-3 underdog outcomes (<50% odds) to keep players alert')
    score -= 4
  }

  // 3. Familiarity with Market Hustle canon
  if (matchedCanonIds.size < 4) {
    issues.push(`Low familiarity: only ${matchedCanonIds.size} recognizable Market Hustle canon beats (target >= 5)`)
    score -= 15
  } else if (familiarityRatio < 0.45) {
    warnings.push(`Familiarity ratio is ${Math.round(familiarityRatio * 100)}% (target 55-75%)`)
    score -= 5
  }

  // 4. Sector breadth & active trading edge
  if (activeAssetCount < 5) {
    issues.push(`Only ${activeAssetCount} assets have major moves >= 12% (target >= 6 for sector rotation)`)
    score -= 12
  } else if (activeAssetCount < 6) {
    warnings.push(`Only ${activeAssetCount} active sectors (6+ makes rotation more fun)`)
    score -= 3
  }

  if (oracleSwingReturnPct < bestBuyHoldPct) {
    warnings.push('Buy-and-hold beats active rotation — add mid-game reversals so active trading pays off')
    score -= 6
  }

  // 5. Pacing, encounters, startups, flavor
  if (encounterDays.length > 3) {
    issues.push(`Too many encounters (${encounterDays.length}, max 3)`)
    score -= 8
  }
  for (let i = 1; i < encounterDays.length; i++) {
    if (encounterDays[i] - encounterDays[i - 1] < 5) {
      issues.push(`Encounters on days ${encounterDays[i - 1]} and ${encounterDays[i]} are too close (<5 days apart)`)
      score -= 8
    }
  }
  if (startupOfferDays.length === 0) {
    warnings.push('No startup offers scheduled (1-2 angel/VC offers add fun risk-reward)')
    score -= 4
  }
  if (flavorCoveragePct < 50) {
    warnings.push(`Flavor headline coverage is ${flavorCoveragePct}% (target 70%+)`)
    score -= 4
  }
  if (consecutiveExtremeCrashDays > 0) {
    warnings.push(`${consecutiveExtremeCrashDays} back-to-back extreme crash day(s) — give players breathing room`)
    score -= 5
  }

  score = Math.max(0, Math.min(100, score))
  const grade =
    score >= 92 ? 'S' : score >= 84 ? 'A' : score >= 74 ? 'B' : score >= 62 ? 'C' : 'D'

  return {
    score,
    grade,
    daysCount: sorted.length,
    assetStats,
    predictionMarkets: {
      totalForecasts,
      resolvedForecasts,
      surpriseCount,
      orphanedDays,
    },
    familiarity: {
      matchedCanonIds: Array.from(matchedCanonIds),
      familiarDayCount,
      familiarityRatio,
    },
    pacing: {
      activeAssetCount,
      encounterDays,
      startupOfferDays,
      flavorCoveragePct,
      consecutiveExtremeCrashDays,
      bestBuyHoldPct,
      oracleSwingReturnPct,
    },
    issues,
    warnings,
  }
}

export interface ScenarioPoolDiversityReport {
  totalScenarios: number
  firstRumorDayDistribution: Record<number, number>
  maxSameFirstRumorDay: number
  firstStartupDayDistinctCount: number
  firstStartupDays: number[]
  day1ShockCount: number
  lateCrashScenarioCount: number
  buzzerBeaterCount: number
  quietDayScenarioCount: number
}

export function analyzeScenarioPoolDiversity(
  scenarios: { id: string; days: ScriptedDay[] }[]
): ScenarioPoolDiversityReport {
  const firstRumorDayDistribution: Record<number, number> = {}
  const firstStartupDaySet = new Set<number>()
  let day1ShockCount = 0
  let lateCrashScenarioCount = 0
  let buzzerBeaterCount = 0
  let quietDayScenarioCount = 0

  for (const s of scenarios) {
    const sorted = [...s.days].sort((a, b) => a.day - b.day)

    const forecastSig = (forecast: readonly { label: string; percent: number }[]) =>
      forecast.map((f) => `${f.label}:${f.percent}`).join('|')

    // First rumor day
    const firstRumorDay = sorted.find((d) => d.news.some((n) => n.forecast && n.forecast.length >= 2))?.day
    if (firstRumorDay !== undefined) {
      firstRumorDayDistribution[firstRumorDay] = (firstRumorDayDistribution[firstRumorDay] || 0) + 1
    }

    // First startup offer day
    const firstStartupDay = sorted.find((d) => d.startupOffer)?.day
    if (firstStartupDay !== undefined) {
      firstStartupDaySet.add(firstStartupDay)
    }

    // Day 1 shock without Day 1 rumor
    const day1 = sorted.find((d) => d.day === 1)
    if (day1) {
      const hasDay1Rumor = day1.news.some((n) => n.forecast && n.forecast.length >= 2)
      const day1MaxAbs = Math.max(
        0,
        ...day1.news.flatMap((n) => Object.values(n.effects || {}).map((v) => Math.abs(v)))
      )
      if (!hasDay1Rumor && day1MaxAbs >= 0.15) {
        day1ShockCount++
      }
    }

    // Late crash (Days 26-30, any asset effect <= -15%)
    const hasLateCrash = sorted.some(
      (d) =>
        d.day >= 26 &&
        d.news.some((n) => Object.values(n.effects || {}).some((v) => v <= -0.15))
    )
    if (hasLateCrash) lateCrashScenarioCount++

    // Buzzer-beater: a forecast starting <= day 28 that resolves on day 29 or 30
    const open = new Map<string, number>()
    let hasBuzzerBeater = false
    for (const d of sorted) {
      let hasResolution = false
      for (const n of d.news) {
        if (n.forecast && n.forecast.length >= 2) {
          const sig = forecastSig(n.forecast)
          if (!open.has(sig)) open.set(sig, d.day)
        }
        if (n.surprise) hasResolution = true
        if (n.labelType === 'news' || n.labelType === 'breaking' || n.labelType === 'developing') {
          const maxAbs = Math.max(0, ...Object.values(n.effects || {}).map((v) => Math.abs(v)))
          if (maxAbs >= 0.10) hasResolution = true
        }
      }
      if (hasResolution) {
        for (const [sig, startDay] of Array.from(open.entries())) {
          if (d.day > startDay && d.day - startDay <= 3) {
            open.delete(sig)
            if (d.day >= 29) hasBuzzerBeater = true
          }
        }
      }
    }
    if (hasBuzzerBeater) buzzerBeaterCount++

    // Quiet/calm day (max absolute effect across day <= 0.05)
    const hasQuietDay = sorted.some((d) => {
      const vals = d.news.flatMap((n) => Object.values(n.effects || {}).map((v) => Math.abs(v)))
      return Math.max(0, ...vals) <= 0.05
    })
    if (hasQuietDay) quietDayScenarioCount++
  }

  const maxSameFirstRumorDay = Math.max(0, ...Object.values(firstRumorDayDistribution))

  return {
    totalScenarios: scenarios.length,
    firstRumorDayDistribution,
    maxSameFirstRumorDay,
    firstStartupDayDistinctCount: firstStartupDaySet.size,
    firstStartupDays: Array.from(firstStartupDaySet).sort((a, b) => a - b),
    day1ShockCount,
    lateCrashScenarioCount,
    buzzerBeaterCount,
    quietDayScenarioCount,
  }
}
