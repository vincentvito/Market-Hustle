import { useState, type CSSProperties } from 'react'
import { GameDialog } from '@/components/game/ui/ArcadePanel'
import { AssetSprite } from '@/components/game/ui/AssetSprite'
import type { GameStore } from '@/hooks/useGame'
import { tradeScale } from '@/lib/game/assets'
import { getAvailableCash } from '@/lib/game/portfolio'
import type { Asset, LeverageLevel } from '@/lib/game/types'
import { formatPrice, formatTradePrice } from '@/lib/utils/formatMoney'
import type { Layout } from './TradePreview'
import { PriceChart } from './PriceChart'

function cost(value: number) {
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  return `$${formatTradePrice(value)}`
}

function OrderSize({ side, max, ticks, scale, onChange }: {
  side: 'Buy' | 'Sell' | 'Short'
  max: number
  ticks: number
  scale: number
  onChange: (ticks: number) => void
}) {
  return (
    <div className="ticket-size">
      <input type="range" className="play-slider" aria-label={`${side} quantity`}
        aria-valuetext={String(ticks / scale)} min={max ? 1 : 0} max={max || 1}
        value={ticks} disabled={!max} onChange={event => onChange(event.currentTarget.valueAsNumber)}
        style={{ '--fill': `${max ? ticks / max * 100 : 0}%` } as CSSProperties} />
      <div className="menu-options">
        {[25, 50, 75, 100].map(percent => {
          const amount = Math.floor(max * percent / 100)
          const label = percent === 100 ? (side === 'Sell' ? 'ALL' : 'MAX') : `${percent}%`
          return (
            <button key={percent} aria-label={`${side} ${label}`} disabled={!amount} onClick={() => onChange(amount)}>
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

interface Props {
  asset: Asset
  game: GameStore
  layout: Layout
  onClose: () => void
}

// All four arrangements share the same live controls and sizing rules.
export function Orders({ asset, game, layout, onClose }: Props) {
  const [leverage, setLeverage] = useState<LeverageLevel>(1)
  const [short, setShort] = useState(false)
  // Practice mode can demonstrate the Pro controls without a checkout.
  const showPro = !short && leverage === 1
  const [buyTicks, setBuyTicks] = useState(1)
  const [sellTicks, setSellTicks] = useState(1)
  const { id, name } = asset
  const price = game.prices[id]
  const owned = game.holdings[id] || 0
  const change = game.getPriceChange(id)
  const scale = tradeScale(id)
  const available = getAvailableCash(game)
  const affordable = (budget: number) => price > 0
    ? Math.floor(Math.floor(budget * 100 + 1e-6) * scale / Math.round(price * 100)) : 0
  const maxBuy = affordable(available * leverage)
  const maxSell = short ? affordable(available) : Math.round(owned * scale)
  const buyQty = Math.min(maxBuy, buyTicks) / scale
  const sellQty = Math.min(maxSell, sellTicks) / scale
  const avgCost = game.getAvgCost(id)
  const profit = Math.round((price - avgCost) * sellQty * 100) / 100

  function handleBuy() {
    if (!buyQty) return
    if (leverage > 1) game.buyWithLeverage(id, buyQty, leverage)
    else game.buy(id, buyQty)
    onClose()
  }

  function handleSell() {
    if (!sellQty) return
    if (short) game.shortSell(id, sellQty)
    else game.sell(id, sellQty)
    onClose()
  }

  const quote = (
    <span className="play-split ticket-price">
      <strong>${formatTradePrice(price)}</strong>
      <span className={change < 0 ? 'play-danger' : 'text-mh-accent-blue'}>
        {change > 0 ? '▲' : change < 0 ? '▼' : '•'} {change > 0 ? '+' : ''}{change.toFixed(1)}%
      </span>
    </span>
  )

  return (
    <GameDialog title={<><AssetSprite id={id} />{name}{layout === 'd' && quote}</>}
      art="market" className={`live-ticket ticket-${layout}`} onClose={onClose}>
      <div className="ticket-asset">
        {layout !== 'd' && quote}
        <PriceChart candles={game.priceHistory[id]} maxDays={game.gameDuration} />
      </div>
      <div className="ticket-orders">
        <section className="ticket-buy">
          <div className="play-split">
            <span className="menu-label">Buy</span>
            <span>Cash {cost(game.cash)} · Max&nbsp;{maxBuy / scale}</span>
          </div>
          <div className="ticket-modes">
            <span>Margin</span>
            {([2, 5, 10] as const).map(level => (
              <button key={level} aria-pressed={leverage === level}
                onClick={() => { setLeverage(leverage === level ? 1 : level); setBuyTicks(1) }}>
                {level}×
              </button>
            ))}
            {leverage > 1 ? <span>Debt {cost(buyQty * price * (1 - 1 / leverage))}</span> : showPro && <span className="ticket-pro">Pro</span>}
          </div>
          <OrderSize side="Buy" max={maxBuy} scale={scale} ticks={Math.min(maxBuy, buyTicks)} onChange={setBuyTicks} />
          <p>{buyQty} × ${formatTradePrice(price)} = <strong>{cost(buyQty * price)}</strong>
            {leverage > 1 && ` (${cost(buyQty * price / leverage)} down)`}</p>
          <button onClick={handleBuy} disabled={!buyQty} className="arcade-key">Buy</button>
        </section>

        <section className="ticket-sell">
          <div className="play-split">
            <span className="menu-label">{short ? 'Short' : 'Sell'}</span>
            <span>{short ? `Max ${maxSell / scale}` : `Own ${owned} · ${cost(owned * price)}`}</span>
          </div>
          <div className="ticket-modes">
            <button aria-pressed={!short} onClick={() => { setShort(false); setSellTicks(1) }}>Regular</button>
            <button aria-pressed={short} onClick={() => { setShort(true); setSellTicks(1) }}>Short</button>
            {showPro && <span className="ticket-pro">Pro</span>}
          </div>
          <OrderSize side={short ? 'Short' : 'Sell'} max={maxSell} scale={scale} ticks={Math.min(maxSell, sellTicks)} onChange={setSellTicks} />
          <p>{sellQty} × ${formatTradePrice(price)} = <strong>{cost(sellQty * price)}</strong></p>
          <button onClick={handleSell} disabled={!sellQty} className="arcade-key arcade-sell">
            {short ? 'SHORT' : 'SELL'}
            {!short && avgCost > 0 && sellQty > 0 && (profit === 0 ? ' · BREAK EVEN' :
              <span> · {profit > 0 ? '+' : '−'}{cost(Math.abs(profit))} {profit > 0 ? 'profit' : 'loss'}</span>)}
          </button>
        </section>
      </div>
      <Positions game={game} id={id} />
    </GameDialog>
  )
}

function Positions({ game, id }: { game: GameStore; id: string }) {
  const price = game.prices[id]
  const groups = [
    { title: 'Leveraged positions', list: game.leveragedPositions },
    { title: 'Open shorts', list: game.shortPositions },
  ]
  return groups.map(({ title, list }) => {
    const positions = list.filter(p => p.assetId === id)
    if (!positions.length) return null
    return (
      <section key={title} className="play-inset mt-3">
        <h4 className="menu-label">{title}</h4>
        <ul className="menu-rows">
          {positions.map(pos => {
            const margin = 'leverage' in pos
            const value = pos.qty * price
            const paid = margin ? pos.qty * pos.entryPrice / pos.leverage : pos.cashReceived
            const pl = margin ? value - pos.debtAmount - paid : paid - value
            const underwater = margin && value < pos.debtAmount
            return (
              <li key={pos.id} className="justify-between gap-2 text-xs">
                <span className="text-mh-text-dim">
                  {margin && `${pos.leverage}x: `}{pos.qty} @ ${formatPrice(pos.entryPrice)}
                </span>
                <span className={underwater ? 'play-danger animate-pulse' : pl >= 0 ? 'text-mh-profit-green' : 'play-danger'}>
                  {pl >= 0 ? '+' : ''}{(paid ? pl / paid * 100 : 0).toFixed(1)}%
                </span>
                <button onClick={() => margin ? game.closeLeveragedPosition(pos.id) : game.coverShort(pos.id)}
                  className="arcade-frame menu-secondary !w-auto !min-h-[32px] px-3 !text-[19px]">
                  {margin ? 'Close' : 'Cover'}
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    )
  })
}
