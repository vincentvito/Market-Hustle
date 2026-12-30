import { getLuxuryAsset } from './lifestyleAssets'
import type { GameState, OwnedLifestyleItem } from './types'

export function hasPositions(state: GameState) {
  return Object.values(state.holdings).some(qty => qty > 0) ||
    state.leveragedPositions.length > 0 || state.shortPositions.length > 0 ||
    state.activeInvestments.length > 0 || state.ownedLifestyle.length > 0 || state.ownedLuxury.length > 0
}

export function getShortCollateral(shortPositions: GameState['shortPositions']): number {
  return shortPositions.reduce((sum, pos) => sum + pos.cashReceived, 0)
}

export function getAvailableCash(state: Pick<GameState, 'cash' | 'shortPositions'>): number {
  return Math.max(0, state.cash - getShortCollateral(state.shortPositions))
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
    (sum, [id, qty]) => sum + (prices[id] || 0) * qty, 0,
  )
  const margin = state.leveragedPositions.reduce(
    (sum, pos) => sum + ((prices[pos.assetId] || 0) * pos.qty - pos.debtAmount), 0,
  )
  const shorts = state.shortPositions.reduce(
    (sum, pos) => {
      const pnl = pos.cashReceived - (prices[pos.assetId] || 0) * pos.qty
      return sum + (Math.round(pnl * 100) / 100 || 0)
    }, 0,
  )
  const startups = state.activeInvestments.reduce((sum, inv) => sum + inv.amount, 0)
  const lifestyle = state.ownedLifestyle.reduce((sum, item) => sum + getOwnedLifestyleValue(item, lifestylePrices), 0)
  const luxury = state.ownedLuxury.reduce((sum, id) => sum + (getLuxuryAsset(id)?.basePrice || 0), 0)

  const portfolio = market + margin + startups + lifestyle + luxury + shorts
  // Preserve the scoring order before rounding fractional trades to cents.
  const net = cash + market + margin + startups + lifestyle + luxury + trustFundBalance + shorts - creditCardDebt
  return { portfolio, netWorth: Math.round(net * 100) / 100 || 0 }
}
