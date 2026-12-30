import { getLuxuryAsset } from './lifestyleAssets'
import type { GameState } from './types'

export function hasPositions(state: GameState) {
  return Object.values(state.holdings).some(qty => qty > 0) ||
    state.leveragedPositions.length > 0 || state.shortPositions.length > 0 ||
    state.activeInvestments.length > 0 || state.ownedLifestyle.length > 0 || state.ownedLuxury.length > 0
}

// Use the same values for the board, the portfolio and the player's score.
// Margin contributes equity. Short proceeds are held back until the player covers.
export function getBalances(state: GameState) {
  const { prices, lifestylePrices, cash, trustFundBalance, creditCardDebt } = state
  const market = Object.entries(state.holdings).reduce(
    (sum, [id, qty]) => sum + (prices[id] || 0) * qty, 0,
  )
  const margin = state.leveragedPositions.reduce(
    (sum, pos) => sum + ((prices[pos.assetId] || 0) * pos.qty - pos.debtAmount), 0,
  )
  const shorts = state.shortPositions.reduce(
    (sum, pos) => sum + (pos.cashReceived - (prices[pos.assetId] || 0) * pos.qty), 0,
  )
  const startups = state.activeInvestments.reduce((sum, inv) => sum + inv.amount, 0)
  const lifestyle = state.ownedLifestyle.reduce((sum, item) => sum + (lifestylePrices[item.assetId] || 0), 0)
  const luxury = state.ownedLuxury.reduce((sum, id) => sum + (getLuxuryAsset(id)?.basePrice || 0), 0)

  const portfolio = market + margin + startups + lifestyle + luxury + shorts
  // Preserve the scoring order before rounding fractional trades to cents.
  const net = cash + market + margin + startups + lifestyle + luxury + trustFundBalance + shorts - creditCardDebt
  return { portfolio, netWorth: Math.round(net * 100) / 100 || 0 }
}
