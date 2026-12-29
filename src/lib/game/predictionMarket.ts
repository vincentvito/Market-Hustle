import type { Story } from './stories'
import type { MarketForecast, MarketSurprise, PEAbility, PEAbilityId, StartupOutcome } from './types'

// Quote the opening weights once. Later market mood can influence resolution,
// but reading a forecast must never roll an outcome or change the event.
export function marketForecast(
  outcomes: readonly { marketLabel: string; probability: number }[],
): MarketForecast {
  return outcomes.map(({ marketLabel, probability }) => ({
    label: marketLabel,
    percent: Math.round(probability * 1000) / 10,
  })).sort((a, b) => b.percent - a.percent)
}

// A multi-stage rumor covers its first uncertain decision. Later branches
// depend on that decision and are not competing outcomes in the same market.
export function storyForecast(story: Story): MarketForecast | undefined {
  const branches = story.stages.find(stage => stage.branches)?.branches
  if (!branches) return
  const outcomes = Object.values(branches)
  const labeled = outcomes.flatMap(({ marketLabel, probability }) =>
    marketLabel ? [{ marketLabel, probability }] : [])
  if (labeled.length === outcomes.length) return marketForecast(labeled)
}

export function marketSurprise(
  forecast: MarketForecast | undefined,
  result: string | undefined,
): MarketSurprise | undefined {
  if (!forecast || forecast.length < 2 || !result) return
  const [favorite, runnerUp] = forecast
  if (favorite.percent === runnerUp.percent || favorite.label === result) return
  const actual = forecast.find(quote => quote.label === result)
  if (actual) return { favorite, actual }
}

export function investmentResult(multiplier: number) {
  return multiplier > 1 ? 'Profit' : multiplier === 1 ? 'Break even' : 'Loss'
}

export function investmentForecast(outcomes: StartupOutcome[]) {
  const weights = new Map<string, number>()
  for (const { multiplier, probability } of outcomes) {
    const label = investmentResult(multiplier)
    weights.set(label, (weights.get(label) ?? 0) + probability)
  }
  return marketForecast(Array.from(weights, ([marketLabel, probability]) => ({ marketLabel, probability })))
}

// Only abilities that publish a rumor have a market. The election has its own UI.
export const abilityOutcomes: Partial<Record<PEAbilityId, { favorable: string; unfavorable: string }>> = {
  defense_spending_bill: { favorable: 'Bill passes', unfavorable: 'Lobbying scandal' },
  drug_fast_track: { favorable: 'Fast-track approval', unfavorable: 'Investigation' },
  yemen_operations: { favorable: 'Shipping disrupted', unfavorable: 'Operation exposed' },
  chile_acquisition: { favorable: 'Deal signed', unfavorable: 'Nationalization' },
  project_chimera: { favorable: 'Global emergency', unfavorable: 'Lab exposed' },
  operation_divide: { favorable: 'Mass protests', unfavorable: 'Network exposed' },
  insider_tip: { favorable: 'Bill passes', unfavorable: 'Tip backfires' },
}

export function abilityForecast({ id, backfireChance }: PEAbility) {
  const labels = abilityOutcomes[id]
  if (!labels) return
  return marketForecast([
    { marketLabel: labels.favorable, probability: 1 - backfireChance },
    { marketLabel: labels.unfavorable, probability: backfireChance },
  ])
}

// Scripted games have fixed headlines. Their odds represent the fictional
// crowd's expectations, independent of the scripted result and price moves.
export function scriptedMarket(result: string, percent: number, alternative: string) {
  const forecast = marketForecast([
    { marketLabel: result, probability: percent / 100 },
    { marketLabel: alternative, probability: (100 - percent) / 100 },
  ])
  return { forecast, surprise: marketSurprise(forecast, result) }
}
