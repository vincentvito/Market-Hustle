import type { ScriptedGameDefinition, ScriptedNewsItem } from '../scriptedGames/types'

export type ThemeId =
  | 'ai_tech'
  | 'crypto'
  | 'energy_oil'
  | 'geopolitics'
  | 'tariffs_trade'
  | 'biotech'
  | 'banks_macro'
  | 'commodities'

export type ArcTheme = ThemeId | 'universal'

export type PacingArchetype =
  | 'day1_ambush'
  | 'slow_burn_rugpull'
  | 'double_crisis_comeback'
  | 'early_boom_buzzer_beater'
  | 'whiplash_chop'

export type ArcRole =
  | 'day1_shock'
  | 'opener'
  | 'mid_catalyst'
  | 'mid_crisis'
  | 'macro_pivot'
  | 'late_rugpull'
  | 'buzzer_beater'

export interface MacroState {
  inflation: 'cool' | 'normal' | 'hot'
  rates: 'dovish' | 'neutral' | 'hawkish'
  oil: 'low' | 'normal' | 'spike'
  conflict: boolean
  techHype: 'bust' | 'neutral' | 'boom'
  cryptoMood: 'panic' | 'neutral' | 'mania'
}

export interface ArcDayTemplate {
  news: ScriptedNewsItem[]
  flavorHeadline?: string
}

export interface ArcBranch {
  resolutionHeadline: string
  resolutionEffects: Record<string, number>
  resolutionLabel?: 'breaking' | 'news' // default 'breaking'
  secondaryNews?: ScriptedNewsItem      // optional 2nd headline on resolution day
  resolutionFlavor?: string
  aftermath?: {
    headline: string
    effects: Record<string, number>
    labelType?: 'developing' | 'news'
    flavor?: string
  }
  setsState?: Partial<MacroState>
}

export interface MiniArc {
  id: string
  cooldownKey: string                   // prevents duplicate story topics in same run
  theme: ArcTheme
  roles: ArcRole[]
  isCanonAnchor?: boolean               // true for high-familiarity Market Hustle canon beats
  day1Shock?: {
    headline: string
    effects: Record<string, number>
    flavor: string
    aftermath: {
      headline: string
      effects: Record<string, number>
      labelType?: 'developing' | 'news'
      flavor: string
    }
    setsState?: Partial<MacroState>
  }
  setup?: {
    rumorHeadline: string
    rumorEffects: Record<string, number>
    rumorFlavor?: string
    watch: string
    escalationHeadline?: string
    escalationEffects?: Record<string, number>
    escalationFlavor?: string
    favoriteLabel: string
    favoritePercent: number             // 56-68
    underdogLabel: string
    underdogPercent: number             // 100 - favoritePercent
  }
  favoriteBranch?: ArcBranch
  upsetBranch?: ArcBranch
  requires?: Partial<MacroState>
  forbids?: Partial<MacroState>
  boostsWhen?: Partial<MacroState>
}

export interface ComposeOptions {
  primaryTheme?: ThemeId
  secondaryTheme?: ThemeId
  archetype?: PacingArchetype
}

export interface ComposedScenarioMeta {
  seed: number
  requestedSeed: number
  attempts: number
  primaryTheme: ThemeId
  secondaryTheme: ThemeId
  archetype: PacingArchetype
  arcIds: string[]
  upsetArcIds: string[]
  cooldownKeys: string[]
  score: number
  grade: 'S' | 'A' | 'B' | 'C' | 'D'
}

export interface ComposedScenarioResult {
  scenario: ScriptedGameDefinition
  meta: ComposedScenarioMeta
}
