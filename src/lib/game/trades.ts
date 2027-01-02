import { tradeScale } from './assets'
import type { GameState, LeveragedPosition, LeverageLevel, ShortPosition } from './types'

export function validOrder(assetId: string, qty: number, price: number) {
  const scale = tradeScale(assetId)
  return Number.isFinite(price) && price > 0 && Number.isFinite(qty) && qty > 0 &&
    Math.round(qty * scale) / scale === qty
}

export function roundMoney(amount: number) {
  return Math.round(amount * 100) / 100 || 0
}

const ZERO = BigInt(0)
const HALF_SCALE = BigInt(500)
const QTY_SCALE = BigInt(1000)

// Prices have cents and quantities have at most three decimals.
export function tradeValue(qty: number, price: number) {
  const product = BigInt(Math.round(qty * 1000)) * BigInt(Math.round(price * 100))
  const cents = product >= ZERO ? (product + HALF_SCALE) / QTY_SCALE : -((-product + HALF_SCALE) / QTY_SCALE)
  return Number(cents) / 100 || 0
}

export function maxAffordableTicks(budget: number, remaining: number, price: number, scale: number) {
  if (!(price > 0)) return 0
  const capCents = BigInt(Math.max(0, Math.round(Math.min(budget, remaining) * 100)))
  const priceCents = BigInt(Math.round(price * 100))
  if (capCents <= ZERO || priceCents <= ZERO) return 0
  return Number((capCents * BigInt(scale)) / priceCents)
}

// Regular shares pool into one holding. Settle the difference between its
// two cent values so splitting a fractional order cannot create or lose money.
export function holdingChange(owned: number, delta: number, price: number) {
  return roundMoney(tradeValue(owned + delta, price) - tradeValue(owned, price))
}

export function quotePurchase(qty: number, price: number, leverage: LeverageLevel, owned = 0) {
  const value = leverage === 1 ? holdingChange(owned, qty, price) : tradeValue(qty, price)
  const cents = Math.round(value * 100)
  const downPayment = cents > 0 ? Math.max(1, Math.round(cents / leverage)) / 100 : 0
  return { value, downPayment, debtAmount: roundMoney(value - downPayment) }
}

function tradeResult(profitLoss: number, invested: number) {
  return { profitLoss, profitLossPct: invested > 0 ? profitLoss / invested * 100 : 0 }
}

export function quoteSale(owned: number, qty: number, price: number, basis?: GameState['costBasis'][string]) {
  const value = roundMoney(-holdingChange(owned, -qty, price))
  const totalCost = basis ? roundMoney(basis.totalCost) : tradeValue(owned, price)
  const totalGain = roundMoney(tradeValue(owned, price) - totalCost)
  // Allocate the holding's gain proportionally. Leave any rounding remainder
  // in the unsold cost basis so partial sales add up to the whole position.
  const gain = owned ? roundMoney(totalGain * qty / owned) : 0
  const cost = roundMoney(value - gain)
  return { value, cost, remainingCost: roundMoney(totalCost - cost), ...tradeResult(gain, cost) }
}

export function quoteMargin(pos: LeveragedPosition, price: number) {
  const entryValue = tradeValue(pos.qty, pos.entryPrice)
  const value = tradeValue(pos.qty, price)
  // Use the loan recorded at purchase, including for saves with sub-cent debt.
  const debtAmount = roundMoney(pos.debtAmount)
  const downPayment = roundMoney(entryValue - debtAmount)
  const equity = roundMoney(value - debtAmount)
  // Quantity already includes leverage. Only the return percentage uses the down payment.
  return { value, debtAmount, downPayment, equity, ...tradeResult(roundMoney(value - entryValue), downPayment) }
}

export function settleMargin(cash: number, equity: number) {
  const balance = roundMoney(cash + equity)
  return { cashAfter: Math.max(0, balance), addedDebt: Math.max(0, -balance) }
}

export function quoteShort(pos: ShortPosition, price: number) {
  const value = tradeValue(pos.qty, price)
  return { value, ...tradeResult(roundMoney(pos.cashReceived - value), pos.cashReceived) }
}
