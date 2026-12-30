import { ASSETS } from '../assets'
import type { EncounterType } from '../types'
import type { ScriptedDay, ScriptedGameDefinition, ScriptedNewsItem } from '../scriptedGames/types'
import { validateScriptedDays } from '../../admin/validateScenario'
import { simulateScenario } from '../../admin/simulateScenario'
import { ARCS_PART_1 } from './arcsPart1'
import { ARCS_PART_2 } from './arcsPart2'
import {
  buildComposedTitle,
  CLOSING_BELL_DAYS,
  FLAVOR_POOL,
  QUIET_BREATHERS,
  QUIET_OPENERS,
  SECTOR_COOLOFF_BEATS,
  SECTOR_REBOUND_BEATS,
} from './fillers'
import { jitterEffects, mulberry32, pick, randInt, shuffle, weightedPick, type RNG } from './prng'
import type {
  ArcRole,
  ComposedScenarioMeta,
  ComposedScenarioResult,
  ComposeOptions,
  MacroState,
  MiniArc,
  PacingArchetype,
  ThemeId,
} from './types'

export const ALL_MINI_ARCS: readonly MiniArc[] = [...ARCS_PART_1, ...ARCS_PART_2]

const THEMES: readonly ThemeId[] = [
  'ai_tech',
  'crypto',
  'energy_oil',
  'geopolitics',
  'tariffs_trade',
  'biotech',
  'banks_macro',
  'commodities',
]

const ARCHETYPES: readonly PacingArchetype[] = [
  'day1_ambush',
  'slow_burn_rugpull',
  'double_crisis_comeback',
  'early_boom_buzzer_beater',
  'whiplash_chop',
]

const ENCOUNTERS: readonly EncounterType[] = [
  'sec',
  'divorce',
  'shitcoin',
  'kidney',
  'roulette',
  'tax',
]

interface ArcSlot {
  rumorStart: number
  rumorSpan: 1 | 2
  preferredRoles: ArcRole[]
  preferCanon?: boolean
  withAftermath?: boolean
}

interface ArchetypePlan {
  hasDay1Shock: 'always' | 'never' | 'sometimes'
  quietDay?: number
  slots: ArcSlot[]
}

const ARCHETYPE_PLANS: Record<PacingArchetype, ArchetypePlan> = {
  day1_ambush: {
    hasDay1Shock: 'always',
    quietDay: 12,
    slots: [
      { rumorStart: 4, rumorSpan: 2, preferredRoles: ['opener', 'mid_catalyst'] },
      { rumorStart: 8, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'mid_crisis'], preferCanon: true },
      { rumorStart: 13, rumorSpan: 2, preferredRoles: ['mid_crisis', 'macro_pivot'] },
      { rumorStart: 17, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'macro_pivot'], preferCanon: true },
      { rumorStart: 21, rumorSpan: 1, preferredRoles: ['mid_catalyst', 'mid_crisis'], withAftermath: true },
      { rumorStart: 24, rumorSpan: 2, preferredRoles: ['late_rugpull', 'mid_crisis', 'macro_pivot'] },
      { rumorStart: 28, rumorSpan: 1, preferredRoles: ['buzzer_beater', 'late_rugpull'] },
    ],
  },
  slow_burn_rugpull: {
    hasDay1Shock: 'never',
    quietDay: 12,
    slots: [
      { rumorStart: 3, rumorSpan: 2, preferredRoles: ['opener', 'mid_catalyst'] },
      { rumorStart: 7, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'mid_crisis'], preferCanon: true },
      { rumorStart: 13, rumorSpan: 2, preferredRoles: ['mid_crisis', 'macro_pivot'], preferCanon: true },
      { rumorStart: 17, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'macro_pivot'] },
      { rumorStart: 21, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'macro_pivot'], preferCanon: true },
      { rumorStart: 27, rumorSpan: 1, preferredRoles: ['late_rugpull'], withAftermath: true },
    ],
  },
  double_crisis_comeback: {
    hasDay1Shock: 'sometimes',
    quietDay: 12,
    slots: [
      { rumorStart: 3, rumorSpan: 2, preferredRoles: ['opener', 'mid_crisis'] },
      { rumorStart: 7, rumorSpan: 2, preferredRoles: ['mid_crisis', 'mid_catalyst'], preferCanon: true },
      { rumorStart: 13, rumorSpan: 2, preferredRoles: ['mid_crisis', 'macro_pivot'], preferCanon: true },
      { rumorStart: 17, rumorSpan: 2, preferredRoles: ['macro_pivot', 'mid_catalyst'] },
      { rumorStart: 21, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'macro_pivot'], preferCanon: true },
      { rumorStart: 28, rumorSpan: 2, preferredRoles: ['buzzer_beater'] },
    ],
  },
  early_boom_buzzer_beater: {
    hasDay1Shock: 'never',
    quietDay: 13,
    slots: [
      { rumorStart: 1, rumorSpan: 1, preferredRoles: ['opener', 'mid_catalyst'] },
      { rumorStart: 4, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'opener'], preferCanon: true },
      { rumorStart: 9, rumorSpan: 2, preferredRoles: ['mid_crisis', 'mid_catalyst'] },
      { rumorStart: 14, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'macro_pivot'], preferCanon: true },
      { rumorStart: 19, rumorSpan: 2, preferredRoles: ['mid_crisis', 'macro_pivot'] },
      { rumorStart: 23, rumorSpan: 2, preferredRoles: ['mid_catalyst', 'macro_pivot'], preferCanon: true },
      { rumorStart: 28, rumorSpan: 2, preferredRoles: ['buzzer_beater'] },
    ],
  },
  whiplash_chop: {
    hasDay1Shock: 'sometimes',
    quietDay: 13,
    slots: [
      { rumorStart: 3, rumorSpan: 1, preferredRoles: ['opener', 'mid_catalyst'] },
      { rumorStart: 6, rumorSpan: 1, preferredRoles: ['mid_catalyst', 'mid_crisis'], preferCanon: true },
      { rumorStart: 10, rumorSpan: 1, preferredRoles: ['mid_crisis', 'macro_pivot'] },
      { rumorStart: 14, rumorSpan: 1, preferredRoles: ['mid_catalyst', 'macro_pivot'], preferCanon: true },
      { rumorStart: 18, rumorSpan: 1, preferredRoles: ['mid_crisis', 'mid_catalyst'] },
      { rumorStart: 22, rumorSpan: 1, preferredRoles: ['macro_pivot', 'mid_catalyst'], preferCanon: true },
      { rumorStart: 26, rumorSpan: 1, preferredRoles: ['late_rugpull', 'mid_crisis'] },
      { rumorStart: 28, rumorSpan: 1, preferredRoles: ['buzzer_beater'] },
    ],
  },
}

function matchesState(partial: Partial<MacroState> | undefined, state: MacroState): boolean {
  if (!partial) return true
  for (const [k, v] of Object.entries(partial)) {
    if (state[k as keyof MacroState] !== v) return false
  }
  return true
}

function collidesWithState(forbids: Partial<MacroState> | undefined, state: MacroState): boolean {
  if (!forbids) return false
  for (const [k, v] of Object.entries(forbids)) {
    if (state[k as keyof MacroState] === v) return true
  }
  return false
}

function applyPartialState(state: MacroState, delta: Partial<MacroState> | undefined): void {
  if (!delta) return
  Object.assign(state, delta)
}

function clampDayEffectsForBalance(
  effects: Record<string, number>,
  simRatios: Record<string, number>,
  preserveResolutionPunch: boolean
): Record<string, number> {
  const out: Record<string, number> = {}
  let bestKey = ''
  let bestAbs = 0

  for (const [assetId, raw] of Object.entries(effects)) {
    const ratio = simRatios[assetId] ?? 1
    let val = raw

    if (val < 0 && ratio * (1 + val) < 0.34) {
      // Soften downward hit to keep asset safely above simulator floor risk
      val = Math.max(val * 0.45, -(1 - 0.32 / Math.max(0.35, ratio)))
      if (val > -0.02) val = -0.02
    } else if (val > 0 && ratio * (1 + val) > 4.2) {
      // Soften runaway pump to stay well inside realism bounds
      val = Math.min(val * 0.5, 0.14)
    }

    val = Math.round(val * 100) / 100
    out[assetId] = val

    if (Math.abs(val) > bestAbs) {
      bestAbs = Math.abs(val)
      bestKey = assetId
    }
  }

  // Ensure resolution days always retain at least one >= 12% move so forecasts resolve
  if (preserveResolutionPunch && bestAbs < 0.12 && bestKey) {
    const sign = out[bestKey] >= 0 ? 1 : -1
    const ratio = simRatios[bestKey] ?? 1
    if (sign < 0 && ratio * 0.88 < 0.25) {
      // Find another asset with a positive move or safe headroom
      const alt = Object.keys(out).find((id) => (simRatios[id] ?? 1) >= 0.55)
      if (alt) out[alt] = out[alt] >= 0 ? 0.12 : -0.12
    } else {
      out[bestKey] = sign * 0.12
    }
  }

  return out
}

function recordDayEffects(
  effects: Record<string, number>,
  simRatios: Record<string, number>,
  bigMoveCounts: Record<string, number>
): void {
  for (const [assetId, eff] of Object.entries(effects)) {
    const cur = simRatios[assetId] ?? 1
    simRatios[assetId] = Math.max(0.05, cur * (1 + eff))
    if (Math.abs(eff) >= 0.12) {
      bigMoveCounts[assetId] = (bigMoveCounts[assetId] || 0) + 1
    }
  }
}

function selectArc(
  rng: RNG,
  pool: readonly MiniArc[],
  slot: ArcSlot,
  usedIds: Set<string>,
  usedCooldowns: Set<string>,
  state: MacroState,
  primary: ThemeId,
  secondary: ThemeId,
  canonPlaced: number
): MiniArc | null {
  const dualBranchPool = pool.filter(
    (arc) =>
      !!arc.setup &&
      !!arc.favoriteBranch &&
      !!arc.upsetBranch &&
      !usedIds.has(arc.id) &&
      !usedCooldowns.has(arc.cooldownKey) &&
      matchesState(arc.requires, state) &&
      !collidesWithState(arc.forbids, state)
  )

  let candidates = dualBranchPool.filter((arc) =>
    arc.roles.some((r) => slot.preferredRoles.includes(r))
  )
  if (slot.preferCanon && canonPlaced < 3) {
    const canonMatch = candidates.filter((a) => a.isCanonAnchor)
    if (canonMatch.length > 0) {
      candidates = canonMatch
    } else {
      const anyCanon = dualBranchPool.filter((a) => a.isCanonAnchor)
      if (anyCanon.length > 0) candidates = anyCanon
    }
  }
  if (candidates.length === 0) {
    candidates = dualBranchPool
  }
  if (candidates.length === 0) return null

  const weighted = candidates.map((arc) => {
    let weight = 1
    if (arc.theme === primary) weight *= 3.5
    if (arc.theme === secondary) weight *= 2.0
    if (arc.isCanonAnchor && canonPlaced < 3) weight *= 2.4
    if (arc.boostsWhen && matchesState(arc.boostsWhen, state)) weight *= 2.6
    return { item: arc, weight }
  })

  return weightedPick(rng, weighted)
}

export function composeCandidateScenario(
  seed: number,
  options?: ComposeOptions
): ComposedScenarioResult {
  const normalizedSeed = seed >>> 0
  const rng = mulberry32(normalizedSeed)

  const primaryTheme = options?.primaryTheme ?? pick(rng, THEMES)
  const secondaryCandidates = THEMES.filter((t) => t !== primaryTheme)
  const secondaryTheme = options?.secondaryTheme ?? pick(rng, secondaryCandidates)
  const archetype = options?.archetype ?? pick(rng, ARCHETYPES)
  const plan = ARCHETYPE_PLANS[archetype]

  const state: MacroState = {
    inflation: 'normal',
    rates: 'neutral',
    oil: 'normal',
    conflict: false,
    techHype: 'neutral',
    cryptoMood: 'neutral',
  }

  const usedIds = new Set<string>()
  const usedCooldowns = new Set<string>()
  const arcIds: string[] = []
  const upsetArcIds: string[] = []
  let canonPlaced = 0

  const simRatios: Record<string, number> = {}
  const bigMoveCounts: Record<string, number> = {}
  for (const asset of ASSETS) {
    simRatios[asset.id] = 1
    bigMoveCounts[asset.id] = 0
  }

  const dayMap = new Map<number, ScriptedDay>()
  const flavorDeck = shuffle(rng, FLAVOR_POOL)
  let flavorCursor = 0
  const nextFlavor = (): string => flavorDeck[flavorCursor++ % flavorDeck.length]

  const setDay = (dayNum: number, news: ScriptedNewsItem[], flavorHeadline?: string) => {
    if (dayNum < 1 || dayNum > 30) return
    dayMap.set(dayNum, {
      day: dayNum,
      news,
      flavorHeadline: flavorHeadline ?? nextFlavor(),
    })
  }

  // 1. Optional Day-1 breaking shock
  const useDay1Shock =
    plan.hasDay1Shock === 'always' || (plan.hasDay1Shock === 'sometimes' && rng() < 0.55)

  if (useDay1Shock) {
    const shockPool = ALL_MINI_ARCS.filter((a) => !!a.day1Shock && a.roles.includes('day1_shock'))
    const weightedShocks = shockPool.map((a) => ({
      item: a,
      weight: a.theme === primaryTheme ? 4 : a.theme === secondaryTheme ? 2 : 1,
    }))
    const shockArc = weightedPick(rng, weightedShocks)
    if (shockArc?.day1Shock) {
      usedIds.add(shockArc.id)
      usedCooldowns.add(shockArc.cooldownKey)
      arcIds.push(shockArc.id)

      const d1Effects = clampDayEffectsForBalance(
        jitterEffects(rng, shockArc.day1Shock.effects, 0.1),
        simRatios,
        true
      )
      setDay(1, [{ headline: shockArc.day1Shock.headline, effects: d1Effects, labelType: 'breaking' }], shockArc.day1Shock.flavor)
      recordDayEffects(d1Effects, simRatios, bigMoveCounts)

      const d2Effects = clampDayEffectsForBalance(
        jitterEffects(rng, shockArc.day1Shock.aftermath.effects, 0.1),
        simRatios,
        false
      )
      setDay(
        2,
        [
          {
            headline: shockArc.day1Shock.aftermath.headline,
            effects: d2Effects,
            labelType: shockArc.day1Shock.aftermath.labelType ?? 'developing',
          },
        ],
        shockArc.day1Shock.aftermath.flavor
      )
      recordDayEffects(d2Effects, simRatios, bigMoveCounts)
      applyPartialState(state, shockArc.day1Shock.setsState)
    }
  } else if (plan.slots[0]?.rumorStart > 1) {
    // Calm Day 1 opener
    const opener = pick(rng, QUIET_OPENERS)
    const effects = jitterEffects(rng, opener.effects, 0.1)
    setDay(1, [{ headline: opener.headline, effects, labelType: opener.labelType }], opener.flavor)
    recordDayEffects(effects, simRatios, bigMoveCounts)
  }

  // 2. Reserve quiet breather day if slot doesn't occupy it
  if (plan.quietDay && !dayMap.has(plan.quietDay)) {
    const breather = pick(rng, QUIET_BREATHERS)
    setDay(
      plan.quietDay,
      [{ headline: breather.headline, effects: { ...breather.effects }, labelType: breather.labelType }],
      breather.flavor
    )
    recordDayEffects(breather.effects, simRatios, bigMoveCounts)
  }

  // 3. Place dual-branch Mini-Arcs along archetype timeline slots
  for (const slot of plan.slots) {
    const resDay = slot.rumorStart + slot.rumorSpan
    if (resDay > 30) continue
    if (dayMap.has(slot.rumorStart) || dayMap.has(resDay)) continue
    if (slot.rumorSpan === 2 && dayMap.has(slot.rumorStart + 1)) continue

    const arc = selectArc(
      rng,
      ALL_MINI_ARCS,
      slot,
      usedIds,
      usedCooldowns,
      state,
      primaryTheme,
      secondaryTheme,
      canonPlaced
    )
    if (!arc || !arc.setup || !arc.favoriteBranch || !arc.upsetBranch) continue

    usedIds.add(arc.id)
    usedCooldowns.add(arc.cooldownKey)
    arcIds.push(arc.id)
    if (arc.isCanonAnchor) canonPlaced++

    const setup = arc.setup
    const forecast = [
      { label: setup.favoriteLabel, percent: setup.favoritePercent },
      { label: setup.underdogLabel, percent: setup.underdogPercent },
    ] as const

    // Rumor day 1
    const r1Effects = clampDayEffectsForBalance(jitterEffects(rng, setup.rumorEffects, 0.1), simRatios, false)
    setDay(
      slot.rumorStart,
      [
        {
          headline: setup.rumorHeadline,
          effects: r1Effects,
          labelType: 'rumor',
          forecast: forecast.map((f) => ({ ...f })),
          watch: setup.watch,
        },
      ],
      setup.rumorFlavor
    )
    recordDayEffects(r1Effects, simRatios, bigMoveCounts)

    // Optional escalation day (rumor day 2)
    if (slot.rumorSpan === 2) {
      const escHeadline = setup.escalationHeadline ?? setup.rumorHeadline
      const escBaseEffects = setup.escalationEffects ?? setup.rumorEffects
      const escEffects = clampDayEffectsForBalance(jitterEffects(rng, escBaseEffects, 0.1), simRatios, false)
      setDay(
        slot.rumorStart + 1,
        [
          {
            headline: escHeadline,
            effects: escEffects,
            labelType: 'rumor',
            forecast: forecast.map((f) => ({ ...f })),
          },
        ],
        setup.escalationFlavor
      )
      recordDayEffects(escEffects, simRatios, bigMoveCounts)
    }

    // Honest probability roll against displayed prediction-market odds
    const isFavorite = rng() * 100 < setup.favoritePercent
    const branch = isFavorite ? arc.favoriteBranch : arc.upsetBranch
    if (!isFavorite) upsetArcIds.push(arc.id)

    const resEffects = clampDayEffectsForBalance(
      jitterEffects(rng, branch.resolutionEffects, 0.12),
      simRatios,
      true
    )

    const resItem: ScriptedNewsItem = {
      headline: branch.resolutionHeadline,
      effects: resEffects,
      labelType: branch.resolutionLabel ?? 'breaking',
      ...(isFavorite
        ? {}
        : {
            surprise: {
              favorite: { label: setup.favoriteLabel, percent: setup.favoritePercent },
              actual: { label: setup.underdogLabel, percent: setup.underdogPercent },
            },
          }),
    }

    const resNews: ScriptedNewsItem[] = [resItem]
    if (branch.secondaryNews) {
      resNews.push(branch.secondaryNews)
    }
    setDay(resDay, resNews, branch.resolutionFlavor)
    recordDayEffects(resEffects, simRatios, bigMoveCounts)
    if (branch.secondaryNews?.effects) {
      recordDayEffects(branch.secondaryNews.effects, simRatios, bigMoveCounts)
    }
    applyPartialState(state, branch.setsState)

    // Optional 1-day aftermath when slot allows and next day is empty
    const aftDay = resDay + 1
    if (slot.withAftermath && branch.aftermath && aftDay < 30 && !dayMap.has(aftDay)) {
      const aftEffects = clampDayEffectsForBalance(
        jitterEffects(rng, branch.aftermath.effects, 0.1),
        simRatios,
        false
      )
      setDay(
        aftDay,
        [
          {
            headline: branch.aftermath.headline,
            effects: aftEffects,
            labelType: branch.aftermath.labelType ?? 'developing',
          },
        ],
        branch.aftermath.flavor
      )
      recordDayEffects(aftEffects, simRatios, bigMoveCounts)
    }
  }

  // 4. Fill remaining gap days (1..30) with dynamic sector rotation & closing bell
  const usedFillHeadlines = new Set<string>()
  for (let d = 1; d <= 30; d++) {
    if (dayMap.has(d)) continue

    if (d === 30) {
      const bell = pick(rng, CLOSING_BELL_DAYS)
      const effects = clampDayEffectsForBalance(jitterEffects(rng, bell.effects, 0.1), simRatios, false)
      setDay(30, [{ headline: bell.headline, effects, labelType: bell.labelType }], bell.flavor)
      recordDayEffects(effects, simRatios, bigMoveCounts)
      continue
    }

    // Prefer rebounding an oversold or under-active asset to keep all 12 sectors rotating
    const sortedByRatioAsc = [...ASSETS].sort((a, b) => (simRatios[a.id] ?? 1) - (simRatios[b.id] ?? 1))
    const underActive = ASSETS.filter((a) => (bigMoveCounts[a.id] || 0) === 0)
    const primaryAsset =
      sortedByRatioAsc[0] && (simRatios[sortedByRatioAsc[0].id] ?? 1) < 0.72
        ? sortedByRatioAsc[0]
        : underActive.length > 0
          ? pick(rng, underActive)
          : pick(rng, ASSETS)

    const reboundPool = SECTOR_REBOUND_BEATS[primaryAsset.id]
    const rebound =
      reboundPool.find((b) => !usedFillHeadlines.has(b.headline)) ?? pick(rng, reboundPool)
    usedFillHeadlines.add(rebound.headline)

    const rEffects = clampDayEffectsForBalance(jitterEffects(rng, rebound.effects, 0.12), simRatios, false)
    const dayNews: ScriptedNewsItem[] = [
      { headline: rebound.headline, effects: rEffects, labelType: rebound.labelType },
    ]
    recordDayEffects(rEffects, simRatios, bigMoveCounts)

    // Optionally pair with a profit-taking cooloff on an overheated asset
    const overheated = [...ASSETS]
      .filter((a) => a.id !== primaryAsset.id && (simRatios[a.id] ?? 1) > 1.38)
      .sort((a, b) => (simRatios[b.id] ?? 1) - (simRatios[a.id] ?? 1))[0]

    if (overheated) {
      const coolPool = SECTOR_COOLOFF_BEATS[overheated.id]
      const cool = coolPool.find((b) => !usedFillHeadlines.has(b.headline)) ?? pick(rng, coolPool)
      usedFillHeadlines.add(cool.headline)
      const cEffects = clampDayEffectsForBalance(jitterEffects(rng, cool.effects, 0.1), simRatios, false)
      dayNews.push({ headline: cool.headline, effects: cEffects, labelType: cool.labelType })
      recordDayEffects(cEffects, simRatios, bigMoveCounts)
    }

    setDay(d, dayNews)
  }

  // 5. Place non-metronome startup offers (1 or 2)
  if (rng() < 0.75) {
    const angelDay = randInt(rng, 3, 14)
    const vcMin = Math.max(13, angelDay + 7)
    const vcDay = vcMin <= 24 ? randInt(rng, vcMin, 24) : 24
    if (dayMap.has(angelDay)) dayMap.get(angelDay)!.startupOffer = { tier: 'angel' }
    if (dayMap.has(vcDay) && vcDay !== angelDay) dayMap.get(vcDay)!.startupOffer = { tier: 'vc' }
  } else {
    const singleTier = rng() < 0.5 ? 'angel' : 'vc'
    const singleDay = singleTier === 'angel' ? randInt(rng, 6, 15) : randInt(rng, 11, 18)
    if (dayMap.has(singleDay)) dayMap.get(singleDay)!.startupOffer = { tier: singleTier }
  }

  // 6. Place 2 or 3 distinct encounters spaced >= 6 days apart
  const encCount = rng() < 0.55 ? 2 : 3
  const encTypes = shuffle(rng, ENCOUNTERS).slice(0, encCount)
  const encDays: number[] = []
  if (encCount === 2) {
    const first = randInt(rng, 4, 13)
    const second = randInt(rng, Math.max(15, first + 7), 26)
    encDays.push(first, second)
  } else {
    const first = randInt(rng, 4, 8)
    const second = randInt(rng, Math.max(12, first + 6), 18)
    const third = randInt(rng, Math.max(21, second + 6), 27)
    encDays.push(first, second, third)
  }
  for (let i = 0; i < encDays.length; i++) {
    const targetDay = encDays[i]
    if (dayMap.has(targetDay)) dayMap.get(targetDay)!.encounter = encTypes[i]
  }

  const days: ScriptedDay[] = []
  for (let d = 1; d <= 30; d++) {
    days.push(dayMap.get(d)!)
  }

  const title = buildComposedTitle(primaryTheme, secondaryTheme, archetype)
  const scenario: ScriptedGameDefinition = {
    id: `composed_${normalizedSeed}`,
    title,
    days,
  }

  const meta: ComposedScenarioMeta = {
    seed: normalizedSeed,
    requestedSeed: normalizedSeed,
    attempts: 1,
    primaryTheme,
    secondaryTheme,
    archetype,
    arcIds,
    upsetArcIds,
    cooldownKeys: Array.from(usedCooldowns),
    score: 0,
    grade: 'D',
  }

  return { scenario, meta }
}

/**
 * Generates a deterministic, simulator-verified (Grade A/S, score >= 90, 0 issues)
 * 30-day Market Hustle scenario. Retries seed + attempt * 7919 if an outlier seed
 * misses any quality gate (e.g. 0 upsets or >= 6 upsets, floor breach, or orphan).
 */
export function composeVerifiedScenario(
  seed: number,
  options?: ComposeOptions
): ComposedScenarioResult {
  const baseSeed = seed >>> 0
  let best: ComposedScenarioResult | null = null

  for (let attempt = 0; attempt < 16; attempt++) {
    const candidateSeed = (baseSeed + Math.imul(attempt, 7919)) >>> 0
    const candidate = composeCandidateScenario(candidateSeed, options)
    const validation = validateScriptedDays(candidate.scenario.days, 30, {
      requireExactLength: true,
    })
    const report = simulateScenario(candidate.scenario.days)

    candidate.meta.requestedSeed = baseSeed
    candidate.meta.attempts = attempt + 1
    candidate.meta.score = report.score
    candidate.meta.grade = report.grade

    if (
      validation.valid &&
      report.issues.length === 0 &&
      report.score >= 90 &&
      report.predictionMarkets.totalForecasts >= 5 &&
      report.predictionMarkets.orphanedDays.length === 0 &&
      report.predictionMarkets.surpriseCount >= 1 &&
      report.predictionMarkets.surpriseCount <= 5
    ) {
      return candidate
    }

    if (
      validation.valid &&
      (!best || report.score > best.meta.score)
    ) {
      best = candidate
    }
  }

  if (best) return best
  return composeCandidateScenario(baseSeed, options)
}
