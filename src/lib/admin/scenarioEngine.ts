import { scriptedMarket } from '@/lib/game/predictionMarket'
import type { ScriptedDay, ScriptedNewsItem } from '@/lib/game/scriptedGames/types'
import { formatCanonForPrompt } from './scenarioCanon'
import { simulateScenario, type ScenarioSimulationReport } from './simulateScenario'
import { parseClaudeJSON, validateScriptedDays } from './validateScenario'

const DEFAULT_MODEL = 'claude-sonnet-4-5-20250929'

export interface GenerateScenarioOptions {
  apiKey: string
  prompt: string
  duration: number
  dayRange?: { start: number; end: number }
  existingDays?: ScriptedDay[]
  model?: string
}

export interface GenerateScenarioResult {
  days: ScriptedDay[]
  valid: boolean
  errors: string[]
  simulation: ScenarioSimulationReport
  repaired: boolean
  blueprint?: ScenarioBlueprint
}

interface BlueprintMarket {
  id: string
  rumorDay: number
  resolutionDay: number
  resultLabel: string
  alternativeLabel: string
  resultPercent: number // 15-85; <50 triggers an underdog surprise
  watch: string
}

export interface ScenarioBlueprint {
  title: string
  logline: string
  canonBeatIds: string[]
  freshTwists: string[]
  markets: BlueprintMarket[]
  encounters: { day: number; type: string }[]
  startupOffers: { day: number; tier: 'angel' | 'vc' }[]
  actPlan: { days: string; summary: string }[]
}

const CORE_RULES = `## Game Mechanics (EXACT)
- Players start with $50,000 cash and $50,000 debt over a 30/45/60-day run.
- Players trade 12 assets daily, can go long, short, use leverage, and respond to news, rumors, and prediction-market odds.
- The magic of Market Hustle is RECOGNIZABLE SETUPS: 65-70% of major beats should remix familiar Market Hustle canon events (Fed meetings, CPI prints, SEC ETF votes, Nvidia earnings, Tesla deliveries/recalls, OPEC meetings, FDA trials, bank runs, Brazil coffee frost, nuclear votes, border crises) so experienced players know which sectors to rotate into, while 30-35% introduce fresh theme-specific twists and 2-3 underdog surprises (<50% odds) so it never feels stale.

## Available 12 Assets (id -> name, base price, volatility)
- nasdaq: NASDAQ ($380, 4%) — US tech index
- biotech: BIOTECH ETF ($85, 8%) — pharma/biotech sector
- defense: DEFENSE ETF ($120, 5%) — military/defense
- emerging: EMERGING MKT ($42, 5%) — developing markets
- oil: OIL ($78, 6%) — crude oil
- uranium: URANIUM ($65, 7%) — nuclear fuel
- lithium: LITHIUM ($38, 8%) — battery/EV supply chain
- gold: GOLD ($1950, 2%) — safe haven
- coffee: COFFEE ($4.20, 5%) — agricultural commodity
- btc: BTC ($43000, 10%) — Bitcoin
- altcoins: ALTCOINS ($12, 15%) — smaller crypto, high beta
- tesla: $TESLA ($245, 12%) — Elon Musk's EV/AI stock

## Effect Ranges (decimal percentages)
- Tiny: 0.01 to 0.03 | Small: 0.03 to 0.07 | Medium: 0.08 to 0.16 | Large: 0.17 to 0.28 | Extreme: 0.29 to 0.42 (max 1-2 per 30 days)
- Never combine daily drops below -0.60 or gains above +0.90 on a single asset.
- Never let an asset crash below 20% of its base price across the run or explode past 10x.
- Rotate across at least 7 of the 12 assets so active traders crush passive buy-and-hold.

## Label Types
- 'rumor': Unconfirmed speculation / foreshadowing (1-2 days before resolution; include "watch" and market setup)
- 'news': Standard confirmed event
- 'breaking': Major shock or pivotal climax event
- 'developing': Ongoing multi-day escalation or follow-up
- 'gossip': Meme / celebrity noise

## Encounters & Startup Offers
- Encounters (2-3 per 30 days, spaced >= 6 days apart): 'sec' | 'divorce' | 'shitcoin' | 'kidney' | 'roulette' | 'tax'
- Startup offers (2 per 30 days, e.g. 1 'angel' early/mid + 1 'vc' mid/late)
- Flavor headlines: include on >= 75% of days (ALL CAPS, punchy, funny, no period).

${formatCanonForPrompt()}`

async function callClaude(
  apiKey: string,
  model: string,
  system: string,
  user: string,
  maxTokens = 16000
): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`Claude API error (${response.status}): ${errText.slice(0, 300)}`)
  }

  const data = (await response.json()) as { content?: Array<{ text?: string }> }
  const text = data.content?.[0]?.text
  if (!text) {
    throw new Error('Empty response from Claude')
  }
  return text
}

function normalizeDaysWithBlueprint(
  rawDays: unknown[],
  blueprint?: ScenarioBlueprint
): ScriptedDay[] {
  const marketMap = new Map<string, ReturnType<typeof scriptedMarket> & { watch: string; rumorDay: number; resolutionDay: number }>()
  if (blueprint?.markets) {
    for (const m of blueprint.markets) {
      const pct = Math.max(15, Math.min(85, Math.round(m.resultPercent)))
      const sm = scriptedMarket(m.resultLabel, pct, m.alternativeLabel)
      marketMap.set(m.id, {
        ...sm,
        watch: m.watch,
        rumorDay: m.rumorDay,
        resolutionDay: m.resolutionDay,
      })
    }
  }

  return (rawDays as Array<Record<string, unknown>>).map((day) => {
    const dayNum = Number(day.day)
    const rawNews = Array.isArray(day.news) ? (day.news as Array<Record<string, unknown>>) : []

    const news: ScriptedNewsItem[] = rawNews.map((item) => {
      const marketId = typeof item.marketId === 'string' ? item.marketId : undefined
      const marketRole = typeof item.marketRole === 'string' ? item.marketRole : undefined
      const cleanItem: Record<string, unknown> = { ...item }
      delete cleanItem.marketId
      delete cleanItem.marketRole

      if (marketId && marketMap.has(marketId)) {
        const m = marketMap.get(marketId)!
        const isResolution =
          marketRole === 'resolution' ||
          dayNum === m.resolutionDay ||
          (dayNum > m.rumorDay && (item.labelType === 'news' || item.labelType === 'breaking' || item.labelType === 'developing'))

        if (isResolution) {
          if (m.surprise) cleanItem.surprise = m.surprise
        } else {
          cleanItem.forecast = m.forecast
          if (!cleanItem.watch && m.watch) cleanItem.watch = m.watch
        }
      }

      // Normalize any hand-emitted forecast so percentages sum to 100
      if (Array.isArray(cleanItem.forecast) && cleanItem.forecast.length >= 2) {
        const quotes = (cleanItem.forecast as Array<{ label?: string; percent?: number }>)
          .filter((q) => typeof q?.label === 'string' && typeof q?.percent === 'number' && q.percent > 0)
        if (quotes.length >= 2) {
          const total = quotes.reduce((s, q) => s + (q.percent as number), 0)
          if (total > 0 && Math.abs(total - 100) > 0.5) {
            const first = Math.max(10, Math.min(90, Math.round(((quotes[0].percent as number) / total) * 100)))
            cleanItem.forecast = [
              { label: quotes[0].label as string, percent: first },
              { label: quotes[1].label as string, percent: 100 - first },
            ].sort((a, b) => b.percent - a.percent)
          }
        }
      }

      return cleanItem as unknown as ScriptedNewsItem
    })

    const out: ScriptedDay = {
      day: dayNum,
      news,
    }
    if (Array.isArray(day.priceNudges) && day.priceNudges.length > 0) {
      out.priceNudges = day.priceNudges as ScriptedDay['priceNudges']
    }
    if (typeof day.flavorHeadline === 'string' && day.flavorHeadline.trim()) {
      out.flavorHeadline = day.flavorHeadline.trim()
    }
    if (typeof day.encounter === 'string' && day.encounter.trim()) {
      out.encounter = day.encounter.trim() as ScriptedDay['encounter']
    }
    if (day.startupOffer && typeof day.startupOffer === 'object') {
      out.startupOffer = day.startupOffer as ScriptedDay['startupOffer']
    }
    return out
  })
}

export async function generateScenarioWithEngine(
  options: GenerateScenarioOptions
): Promise<GenerateScenarioResult> {
  const { apiKey, prompt, duration, dayRange, existingDays, model = DEFAULT_MODEL } = options

  // Range or single-day mode: single-stage canon-aware generation
  if (dayRange) {
    const system = `You are the lead scenario designer for Market Hustle. Output ONLY a valid JSON array of ScriptedDay objects (no markdown fences, no prose).

${CORE_RULES}

## Output Format
Return ONLY a JSON array of objects for days ${dayRange.start} through ${dayRange.end}:
{
  "day": number,
  "news": [
    {
      "headline": "ALL CAPS HEADLINE",
      "effects": { "assetId": number },
      "labelType": "news" | "rumor" | "breaking" | "developing" | "gossip",
      "watch"?: "ASSET / ASSET",
      "forecast"?: [{ "label": "Outcome A", "percent": 62 }, { "label": "Outcome B", "percent": 38 }],
      "surprise"?: { "favorite": { "label": "Outcome A", "percent": 62 }, "actual": { "label": "Outcome B", "percent": 38 } }
    }
  ],
  "priceNudges"?: [{ "assetId": "nasdaq", "nudge": 0.02 }],
  "flavorHeadline"?: "ALL CAPS MEME LINE",
  "encounter"?: "sec" | "divorce" | "shitcoin" | "kidney" | "roulette" | "tax",
  "startupOffer"?: { "tier": "angel" | "vc" }
}`

    const contextDays = (existingDays || []).filter(
      (d) => d && d.news && d.news.length > 0 && d.day >= dayRange.start - 3 && d.day <= dayRange.end + 3
    )

    const user = [
      `Generate days ${dayRange.start} through ${dayRange.end} of a ${duration}-day Market Hustle scenario.`,
      `Theme/Direction: ${prompt}`,
      contextDays.length > 0
        ? `Nearby already-authored days for continuity:\n${JSON.stringify(contextDays, null, 2)}`
        : '',
      'Include recognizable Market Hustle beats, playable rumor->resolution forecast setups where appropriate, and sharp flavor headlines.',
    ]
      .filter(Boolean)
      .join('\n\n')

    const raw = await callClaude(apiKey, model, system, user, 12000)
    const parsed = parseClaudeJSON(raw) as unknown[]
    const days = normalizeDaysWithBlueprint(parsed)
    const { valid, errors } = validateScriptedDays(days, duration)
    const simulation = simulateScenario(days)

    return { days, valid, errors, simulation, repaired: false }
  }

  // Full-scenario 3-stage pipeline:
  // Stage 1: Architectural Blueprint
  const blueprintSystem = `You are the lead game designer for Market Hustle. Design a structured scenario blueprint in strict JSON (no markdown fences).

${CORE_RULES}

Return a single JSON object with this exact shape:
{
  "title": "Short Punchy Title",
  "logline": "1-2 sentence theme summary",
  "canonBeatIds": ["fed_rate_decision", "nvidia_earnings", ...], // 6-8 IDs from the Canon Beats list
  "freshTwists": ["2-3 memorable theme-specific surprises"],
  "markets": [
    {
      "id": "m1",
      "rumorDay": 2,
      "resolutionDay": 4,
      "resultLabel": "Short actual outcome (2-4 words)",
      "alternativeLabel": "Short other outcome (2-4 words)",
      "resultPercent": 62, // 18-82; include 2-3 markets with resultPercent < 50 for underdog surprises!
      "watch": "NASDAQ / BTC"
    }
  ], // 6-8 prediction markets spread evenly across days 1-${duration}, resolutionDay always 1-2 days after rumorDay
  "encounters": [{ "day": 9, "type": "sec" }, { "day": 21, "type": "tax" }], // 2-3 spaced >= 6 days apart
  "startupOffers": [{ "day": 6, "tier": "angel" }, { "day": 19, "tier": "vc" }], // 2 offers
  "actPlan": [
    { "days": "1-7", "summary": "Act 1 setup..." },
    { "days": "8-15", "summary": "Act 2a escalation..." },
    { "days": "16-23", "summary": "Act 2b crisis/reversal..." },
    { "days": "24-${duration}", "summary": "Act 3 climax & resolution..." }
  ]
}`

  const blueprintRaw = await callClaude(
    apiKey,
    model,
    blueprintSystem,
    `Design a ${duration}-day Market Hustle scenario blueprint for this theme:\n\n${prompt}`,
    4000
  )
  const blueprint = parseClaudeJSON(blueprintRaw) as ScenarioBlueprint

  // Stage 2: Day-by-Day Realization
  const realizationSystem = `You are the lead scenario writer for Market Hustle. Realize the provided blueprint into an exact ${duration}-day JSON array of ScriptedDay objects. Output ONLY the JSON array (no markdown fences, no prose).

${CORE_RULES}

## Critical Realization Rules
- Emit ALL ${duration} days (day 1 through day ${duration}), no missing or duplicate days.
- For EVERY market in blueprint.markets:
  - On rumorDay: include a news item with "labelType": "rumor", "marketId": "<m.id>", "marketRole": "rumor", "watch": "<m.watch>", and small/zero effects.
  - On resolutionDay: include a news item with "labelType": "news" or "breaking", "marketId": "<m.id>", "marketRole": "resolution", and material effects (>= 0.12 on key asset).
  - Our engine will automatically attach exact "forecast" and "surprise" objects from marketId.
- Place every encounter and startupOffer from the blueprint on its exact day.
- Include a punchy ALL CAPS "flavorHeadline" on at least 24 of the ${duration} days.
- Rotate major moves (>= 12%) across at least 7 distinct assets, with real mid-game reversals so active trading beats buy-and-hold.
- Never put two extreme crash days (any asset <= -0.30) back-to-back.
- Headlines must be ALL CAPS, newspaper style, no trailing periods.`

  const realizationRaw = await callClaude(
    apiKey,
    model,
    realizationSystem,
    `Theme: ${prompt}\n\nBlueprint:\n${JSON.stringify(blueprint, null, 2)}\n\nGenerate the complete ${duration}-day JSON array now.`,
    16000
  )
  let days = normalizeDaysWithBlueprint(parseClaudeJSON(realizationRaw) as unknown[], blueprint)
  let validation = validateScriptedDays(days, duration, { requireExactLength: true })
  let simulation = simulateScenario(days)
  let repaired = false

  // Stage 3: Targeted Repair Pass if validation failed, hard issues exist, or score < 78
  if (!validation.valid || simulation.issues.length > 0 || simulation.score < 78) {
    const repairSystem = `You are a Market Hustle scenario editor fixing specific validation and playability issues. Return ONLY the complete, repaired ${duration}-day JSON array of ScriptedDay objects (no markdown fences, no prose). Preserve the existing story and canon beats while fixing every listed error, issue, and warning.`

    const repairUser = [
      `Original theme: ${prompt}`,
      `Current simulation score: ${simulation.score}/100 (Grade ${simulation.grade})`,
      validation.errors.length > 0 ? `Validation errors to fix:\n- ${validation.errors.join('\n- ')}` : '',
      simulation.issues.length > 0 ? `Simulation hard issues to fix:\n- ${simulation.issues.join('\n- ')}` : '',
      simulation.warnings.length > 0 ? `Warnings to improve:\n- ${simulation.warnings.join('\n- ')}` : '',
      `Current days JSON:\n${JSON.stringify(days)}`,
      `Return the complete repaired ${duration}-day JSON array.`,
    ]
      .filter(Boolean)
      .join('\n\n')

    const repairedRaw = await callClaude(apiKey, model, repairSystem, repairUser, 16000)
    const repairedDays = normalizeDaysWithBlueprint(parseClaudeJSON(repairedRaw) as unknown[], blueprint)
    const repairedValidation = validateScriptedDays(repairedDays, duration, { requireExactLength: true })
    const repairedSimulation = simulateScenario(repairedDays)

    // Keep repaired version if it improved validity or score
    if (
      (repairedValidation.valid && !validation.valid) ||
      (repairedValidation.valid === validation.valid && repairedSimulation.score >= simulation.score)
    ) {
      days = repairedDays
      validation = repairedValidation
      simulation = repairedSimulation
      repaired = true
    }
  }

  return {
    days,
    valid: validation.valid,
    errors: validation.errors,
    simulation,
    repaired,
    blueprint,
  }
}
