'use client'

import { useEffect, useState } from 'react'
import { useGame } from '@/hooks/useGame'
import { ASSETS, tradeScale } from '@/lib/game/assets'
import type { Asset } from '@/lib/game/types'
import { formatCompact, formatTradePrice } from '@/lib/utils/formatMoney'
import { AssetSprite } from '../ui/AssetSprite'

function QuickTrade({ asset }: { asset: Asset }) {
  const { buy, sell, cash, prices, holdings, selectAsset } = useGame()
  const scale = tradeScale(asset.id)
  const [amount, setAmount] = useState(String(1 / scale))
  const quantity = Number(amount)
  const cost = quantity * prices[asset.id]
  const decimals = amount.split('.')[1]?.length ?? 0
  const valid = /^\d*\.?\d*$/.test(amount) && quantity > 0 && cost > 0 && decimals <= Math.log10(scale)
  const total = cost >= 1e6 ? formatCompact(cost) : '$' + formatTradePrice(cost)
  const owned = holdings[asset.id] || 0

  return (
    <div className="arcade-order arcade-frame">
      <button onClick={() => selectAsset(asset.id)} aria-label={`Open ${asset.name} chart and trade options`}>
        {asset.name}
        <small>{valid ? total : '—'}</small>
      </button>
      <label>
        <input
          aria-label="Quick trade quantity"
          inputMode={scale > 1 ? 'decimal' : 'numeric'}
          value={amount}
          aria-invalid={!valid}
          maxLength={14}
          onFocus={event => event.currentTarget.select()}
          onChange={event => setAmount(event.target.value.replace(',', '.'))}
        />
        <small>{valid || !amount ? 'UNITS' : `STEP ${1 / scale}`}</small>
      </label>
      <button className="arcade-key" disabled={!valid || cost > cash + 1e-8}
        onClick={() => buy(asset.id, quantity)}>BUY</button>
      <button className="arcade-key arcade-sell" disabled={!valid || quantity > owned}
        onClick={() => sell(asset.id, quantity)}>SELL</button>
    </div>
  )
}

export function ArcadeMarket() {
  const { selectedAsset, selectAsset, prices, holdings, getPriceChange, shortPositions, leveragedPositions } = useGame()
  const [active, setActive] = useState(ASSETS[0])

  // Remember the last sheet, including a selection made from the portfolio.
  useEffect(() => {
    const asset = ASSETS.find(a => a.id === selectedAsset)
    if (asset) setActive(asset)
  }, [selectedAsset])

  return (
    <>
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
              className="arcade-tile arcade-frame"
              aria-current={id === active.id}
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
      <QuickTrade key={active.id} asset={active} />
    </>
  )
}
