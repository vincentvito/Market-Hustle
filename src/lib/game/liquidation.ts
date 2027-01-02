import { ASSETS } from './assets'
import { getLifestyleAsset, getLuxuryAsset } from './lifestyleAssets'
import { getOwnedLifestyleValue } from './portfolio'
import { quoteMargin, quoteShort, roundMoney, tradeValue } from './trades'
import type { GameState } from './types'

export interface SelectableAsset {
  type: 'luxury' | 'lifestyle' | 'leveraged' | 'short' | 'trading'
  id: string
  name: string
  assetId?: string
  currentValue: number
  quantity: number
  profitLoss?: number
  collateral?: number
}

function assetName(id: string) {
  return ASSETS.find(asset => asset.id === id)?.name ?? id
}

// A sale raises only the equity left after repaying the loan. Short collateral
// is already in cash, so releasing it only increases spendable cash.
export function liquidationOptions(state: GameState, voluntary: boolean): SelectableAsset[] {
  const { ownedLuxury, ownedLifestyle, lifestylePrices, leveragedPositions, shortPositions, holdings, prices } = state
  const options: SelectableAsset[] = []
  for (const id of ownedLuxury) {
    const asset = getLuxuryAsset(id)
    if (asset) {
      const value = voluntary ? Math.floor(asset.basePrice * 0.8) : asset.basePrice
      options.push({ type: 'luxury', id, name: asset.name, currentValue: value, quantity: 1 })
    }
  }
  for (const owned of ownedLifestyle) {
    const asset = getLifestyleAsset(owned.assetId)
    if (asset) options.push({
      type: 'lifestyle', id: owned.assetId, name: asset.name,
      currentValue: getOwnedLifestyleValue(owned, lifestylePrices, asset.basePrice), quantity: 1,
    })
  }
  for (const pos of leveragedPositions) {
    const { equity, profitLoss } = quoteMargin(pos, prices[pos.assetId])
    if (equity > 0) options.push({
      type: 'leveraged', id: pos.id, name: assetName(pos.assetId), assetId: pos.assetId,
      currentValue: equity, quantity: pos.qty, profitLoss,
    })
  }
  if (voluntary) {
    for (const pos of shortPositions) {
      const { value, profitLoss } = quoteShort(pos, prices[pos.assetId])
      const collateral = roundMoney(2 * pos.cashReceived)
      if (state.cash >= value && roundMoney(collateral - value) > 0) {
        options.push({
          type: 'short', id: pos.id, name: assetName(pos.assetId), assetId: pos.assetId,
          currentValue: -value, quantity: pos.qty, profitLoss, collateral,
        })
      }
    }
  }
  for (const [id, quantity] of Object.entries(holdings)) {
    if (quantity > 0) options.push({
      type: 'trading', id, name: assetName(id), currentValue: tradeValue(quantity, prices[id]), quantity,
    })
  }
  return options
}
