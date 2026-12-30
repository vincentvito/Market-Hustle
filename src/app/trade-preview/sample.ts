import { createStore } from 'zustand'
import { createAuthTierSlice } from '@/hooks/gameStore/slices/authTierSlice'
import { createMechanicsSlice } from '@/hooks/gameStore/slices/mechanicsSlice'
import type { GameStore } from '@/hooks/gameStore/types'
import { ASSETS } from '@/lib/game/assets'

// Fixed sample prices let each layout show exactly the same market, even after a reset.
const closes = [
  38, 39.2, 42, 41, 40.1, 41.8, 39.2, 37.5, 38.3, 37, 39.2, 41.4,
  40.6, 43.8, 45, 43.1, 44.6, 46, 45.4, 43, 42.6, 44.3, 45.6, 48,
]
const cents = (n: number) => Math.round(n * 100) / 100

// Keep the game mechanics, with no solo run, account or save attached.
export function createPracticeMarket() {
  return createStore<GameStore>()((...args) => {
    const market = createMechanicsSlice(...args)
    const prices: GameStore['prices'] = {}
    const prevPrices: GameStore['prevPrices'] = {}
    const priceHistory: GameStore['priceHistory'] = {}
    const holdings: GameStore['holdings'] = {}
    const costBasis: GameStore['costBasis'] = {}
    ASSETS.forEach(({ id, basePrice, volatility }, index) => {
      const falling = index % 3 === 1
      const scale = id === 'btc' ? 1000 : basePrice / 43
      const series = falling ? closes.slice().reverse() : closes
      priceHistory[id] = series.map((close, i) => {
        const open = series[i - 1] ?? close - 1
        const wick = volatility * (6 + i * 7 % 13)
        return {
          day: i + 1, open: cents(open * scale), close: cents(close * scale),
          high: cents((Math.max(open, close) + wick) * scale),
          low: cents((Math.min(open, close) - wick * .82) * scale),
        }
      })
      prices[id] = priceHistory[id].at(-1)!.close
      prevPrices[id] = priceHistory[id].at(-2)!.close
      // Oil and coffee start empty. All three trade increments are represented.
      if (id === 'oil' || id === 'coffee') return
      const qty = id === 'btc' ? .32 : id === 'gold' ? 6.25 : Math.floor(10000 / basePrice)
      holdings[id] = qty
      costBasis[id] = { totalQty: qty, totalCost: qty * cents(41.75 * scale) }
    })
    return {
      ...createAuthTierSlice(...args), ...market, cash: 24000, day: closes.length,
      prices, prevPrices, priceHistory, holdings, costBasis,
    }
  })
}
