'use client'

import { useShallow } from 'zustand/react/shallow'
import { useStore, type StoreApi } from 'zustand'
import { useGame, type GameStore } from '@/hooks/useGame'
import { ASSETS } from '@/lib/game/assets'
import { formatTradePrice } from '@/lib/utils/formatMoney'
import { AssetSprite } from '../ui/AssetSprite'

export function ArcadeMarket({ store = useGame }: { store?: StoreApi<GameStore> }) {
  const { selectAsset, prices, holdings, getPriceChange, shortPositions, leveragedPositions } = useStore(store,
    useShallow(state => ({
      selectAsset: state.selectAsset,
      prices: state.prices,
      holdings: state.holdings,
      getPriceChange: state.getPriceChange,
      shortPositions: state.shortPositions,
      leveragedPositions: state.leveragedPositions,
    }))
  )

  return (
    <div className="arcade-grid">
      {ASSETS.map(({ id, name }, index) => {
        const change = getPriceChange(id)
        const price = formatTradePrice(prices[id] || 0)
        const owned = holdings[id] || 0
        const short = shortPositions.some(p => p.assetId === id)
        const margin = leveragedPositions.some(p => p.assetId === id)
        return (
          <button key={id}
            id={index === 0 ? 'tutorial-price-movement' : undefined}
            aria-haspopup="dialog"
            className="arcade-tile arcade-frame"
            onClick={() => selectAsset(id)}
          >
            <AssetSprite id={id} />
            <span className="arcade-quote" id={index === 0 ? 'tutorial-price-section' : undefined}>
              <span data-long={name.length > 10 || undefined}>{name}</span>
              <span className="arcade-price" data-long={price.length > 8 || undefined}>${price}</span>
              <span className="arcade-change" data-sign={Math.sign(change)}>
                {change > 0 ? '+' : ''}{change.toFixed(1)}%
              </span>
            </span>
            {(owned > 0 || short || margin) && (
              <span className="arcade-position">
                {owned > 0 && `×${owned.toLocaleString('en-US')}`}{short && ' SHORT'}{margin && ' MARGIN'}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
