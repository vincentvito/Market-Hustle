import type { GameStore } from '@/hooks/useGame'
import type { GameState } from './types'
import { ASSETS } from './assets'
import { roundMoney } from './trades'

export function activeRunKey(userId?: string) {
  return 'mh-active-run-v1:' + (userId ?? 'guest')
}

// Only simulation data belongs in a checkpoint. Never merge stored actions,
// account/tier data, preferences or transient menus back into the store.
const fields = [
  'day', 'gameDuration', 'cash', 'creditCardDebt', 'trustFundBalance', 'holdings',
  'leveragedPositions', 'shortPositions', 'prices', 'prevPrices', 'initialPrices',
  'priceHistory', 'costBasis', 'initialNetWorth', 'previousDayNetWorth', 'wifeSuspicion', 'wifeSuspicionFrozenUntilDay',
  'fbiHeat', 'event', 'message', 'gameOverReason', 'pendingGameOver', 'newsHistory',
  'activeChains', 'usedChainIds', 'todayNews', 'rumors', 'activeInvestments', 'usedStartupIds',
  'pendingStartupOffer', 'startupOfferCounts', 'lastStartupOfferDay', 'ownedLifestyle',
  'lifestylePrices', 'activePEExitOffer', 'activeEscalations', 'hasReached1M', 'reachedMilestones',
  'activeMilestone', 'milestonePhase', 'celebrationQueue', 'activeCelebration', 'isCelebrationDay',
  'activeStories', 'usedStoryIds', 'lastStoryStartDay', 'gossipState', 'encounterState',
  'pendingEncounter', 'pendingShitcoin', 'queuedStartupOffer', 'pendingLiquidation',
  'activeScheduledEvent', 'usedScheduledEventIds', 'assetMoods', 'categoryCooldowns',
  'usedFlavorHeadlines', 'usedEventHeadlines', 'operationStates', 'ownedLuxury', 'usedPEAbilities',
  'pendingAbilityEffects', 'pendingStoryArc', 'pendingPhase2Effects', 'isPresident',
  'usedPresidentialAbilities', 'hasPardoned', 'pendingElection', 'pendingInflationEffect',
  'directorState', 'directorConfig', 'activeScript', 'scriptedGameNumber', 'tradeLog',
] as const satisfies readonly (keyof GameState)[]

type Market = Pick<GameState, typeof fields[number]>
export type ActiveRun = { runId: string; market: Market; guestPlaysLeft: number | null }

function marketData(state: Market): Market {
  return Object.fromEntries(fields.map(key => [key, state[key]])) as Market
}

export function changedMarket(state: GameStore, previous: GameStore) {
  return state.runId !== previous.runId || fields.some(key => state[key] !== previous[key])
}

export function saveRun(key: string, state: GameStore) {
  if (!state.runId || state.screen !== 'game') return
  const checkpoint: ActiveRun = {
    runId: state.runId,
    market: marketData(state),
    guestPlaysLeft: state.isLoggedIn || !Number.isFinite(state.gamesRemaining) ? null : state.gamesRemaining,
  }
  localStorage.setItem(key, JSON.stringify(checkpoint))
}

export function readRun(key: string): ActiveRun | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const { runId, market, guestPlaysLeft }: ActiveRun = JSON.parse(raw)
    // Saves made before daily changes were tracked have no closing balance yet.
    if (market && !Number.isFinite(market.previousDayNetWorth)) market.previousDayNetWorth = null
    if (typeof runId !== 'string' || !runId || !market || fields.some(field => !(field in market))) return null
    const { day, gameDuration, activeScript, prices, priceHistory } = market
    if (![30, 45, 60].includes(gameDuration) || !Number.isInteger(day) || day < 1 || day > gameDuration ||
        !Number.isFinite(market.cash) || !Number.isFinite(market.creditCardDebt) ||
        !market.holdings || !market.costBasis || !market.directorState ||
        !Array.isArray(market.leveragedPositions) || !Array.isArray(market.shortPositions) ||
        !Array.isArray(market.ownedLifestyle) || !Array.isArray(market.activeInvestments) ||
        !Array.isArray(market.todayNews) || !Array.isArray(market.tradeLog) ||
        (activeScript && (!Array.isArray(activeScript.days) || activeScript.days.length !== gameDuration)) ||
        ASSETS.some(({ id }) => !Number.isFinite(prices[id]) || !Array.isArray(priceHistory[id]))) return null
    let uncreditedShortCash = 0
    market.shortPositions = market.shortPositions.map(pos => {
      if (pos.proceedsCredited) return pos
      uncreditedShortCash = roundMoney(uncreditedShortCash + (Number(pos.cashReceived) || 0))
      return { ...pos, proceedsCredited: true }
    })
    if (uncreditedShortCash > 0) {
      market.cash = roundMoney(market.cash + uncreditedShortCash)
    }
    return { runId, market: marketData(market), guestPlaysLeft }
  } catch {
    return null
  }
}
