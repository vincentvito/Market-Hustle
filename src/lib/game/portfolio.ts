import { getLuxuryAsset } from './lifestyleAssets'
import { quoteMargin, quoteShort, roundMoney, tradeValue } from './trades'
import type { GameState, OwnedLifestyleItem } from './types'

export function hasPositions(state: GameState) {
  return Object.values(state.holdings).some(qty => qty > 0) ||
    state.leveragedPositions.length > 0 || state.shortPositions.length > 0 ||
    state.activeInvestments.length > 0 || state.ownedLifestyle.length > 0 || state.ownedLuxury.length > 0
}

export function getCardInterest(debt: number) {
  // 1.75% per day. Round the interest in cents before adding it to the balance.
  return Math.round(Math.round(debt * 100) * 175 / 10000) / 100
}

export function getShortCollateral(shortPositions: GameState['shortPositions']): number {
  return roundMoney(shortPositions.reduce((sum, pos) => sum + pos.cashReceived, 0))
}

export function getAvailableCash(state: Pick<GameState, 'cash' | 'shortPositions'>): number {
  return Math.max(0, roundMoney(state.cash - getShortCollateral(state.shortPositions)))
}

export const BASE_DAILY_MARKET_LIMIT = 10_000_000_000

// Each opening uses its full market value, including any borrowed amount.
// The saved log keeps today's usage across reloads. Exits never spend or refund it.
export function getDailyMarketBudget(state: GameState) {
  const limit = roundMoney(BASE_DAILY_MARKET_LIMIT + Math.max(0, getBalances(state).netWorth))
  let usedCents = 0
  for (const trade of state.tradeLog) {
    if (trade.day !== state.day) continue
    if (trade.action === 'buy' || trade.action === 'leverage_buy' || trade.action === 'short_sell') {
      usedCents += Math.round((trade.totalValue ?? 0) * 100)
    }
  }
  return { limit, remaining: Math.max(0, Math.round(limit * 100) - usedCents) / 100 }
}

export function getOwnedLifestyleValue(
  item: OwnedLifestyleItem,
  lifestylePrices: Record<string, number>,
  fallbackBasePrice = 0,
): number {
  const marketPrice = lifestylePrices[item.assetId] ?? fallbackBasePrice
  const multiplier = item.discountMultiplier ?? 1
  return Math.floor(marketPrice * multiplier)
}

// Use the same values for the board, the portfolio and the player's score.
// Margin contributes equity. Short proceeds are held back until the player covers.
export function getBalances(state: Pick<GameState, 'prices' | 'lifestylePrices' | 'cash' | 'trustFundBalance' | 'creditCardDebt' | 'holdings' | 'leveragedPositions' | 'shortPositions' | 'activeInvestments' | 'ownedLifestyle' | 'ownedLuxury'>) {
  const { prices, lifestylePrices, cash, trustFundBalance, creditCardDebt } = state
  const market = Object.entries(state.holdings).reduce(
    (sum, [id, qty]) => sum + tradeValue(qty, prices[id] ?? 0), 0,
  )
  const margin = state.leveragedPositions.reduce(
    (sum, pos) => sum + quoteMargin(pos, prices[pos.assetId] ?? 0).equity, 0,
  )
  const shorts = state.shortPositions.reduce(
    (sum, pos) => sum + quoteShort(pos, prices[pos.assetId] ?? 0).profitLoss, 0,
  )
  const startups = state.activeInvestments.reduce((sum, inv) => sum + inv.amount, 0)
  const lifestyle = state.ownedLifestyle.reduce((sum, item) => sum + getOwnedLifestyleValue(item, lifestylePrices), 0)
  const luxury = state.ownedLuxury.reduce((sum, id) => sum + (getLuxuryAsset(id)?.basePrice || 0), 0)

  const portfolio = roundMoney(market + margin + startups + lifestyle + luxury + shorts)
  const netWorth = roundMoney(cash + portfolio + trustFundBalance - creditCardDebt)
  const liquidAssets = roundMoney(cash + market + margin + shorts + lifestyle + luxury)
  return { portfolio, netWorth, liquidAssets }
}
