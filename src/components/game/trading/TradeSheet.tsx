'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { tradeScale } from '@/lib/game/assets'
import { getAvailableCash } from '@/lib/game/portfolio'
import { formatPrice, formatTradePrice } from '@/lib/utils/formatMoney'
import { useGame, type GameStore } from '@/hooks/useGame'
import { useUserDetails } from '@/hooks/useUserDetails'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { CandlestickChart } from '../charts/CandlestickChart'
import { GameDialog } from '../ui/ArcadePanel'
import { AssetSprite } from '../ui/AssetSprite'
import { ProUpgradeDialog } from '../ui/ProUpgradeDialog'
import { AuthModal } from '@/components/auth/AuthModal'
import type { Asset, LeverageLevel } from '@/lib/game/types'

interface TradeSheetProps {
  asset: Asset
  positionId?: string
  onClose: () => void
}

function formatCost(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`
  }
  return `$${formatTradePrice(value)}`
}

// Use whole ticks so BTC (0.001) and gold (0.01) never pick up fractional dust.
function OrderSize({ side, max, ticks, scale, onChange }: {
  side: 'Buy' | 'Sell' | 'Short'
  max: number
  ticks: number
  scale: number
  onChange: (ticks: number) => void
}) {
  return (
    <div>
      <input
        type="range"
        aria-label={`${side} quantity`}
        aria-valuetext={String(ticks / scale)}
        min={max ? 1 : 0}
        max={max || 1}
        value={ticks}
        disabled={!max}
        onChange={event => onChange(event.currentTarget.valueAsNumber)}
        className="play-slider"
        style={{ '--fill': `${max ? ticks / max * 100 : 0}%` } as CSSProperties}
      />
      <div className="menu-options">
        {[25, 50, 75, 100].map(percent => {
          const amount = Math.floor(max * percent / 100)
          const label = percent === 100 ? (side === 'Sell' ? 'ALL' : 'MAX') : `${percent}%`
          return (
            <button
              key={percent}
              aria-label={`${side} ${label}`}
              disabled={!amount}
              onClick={() => onChange(amount)}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function TradeSheet({ asset, positionId, onClose }: TradeSheetProps) {
  const game = useGame()
  const { isPro, isLoggedIn } = useUserDetails()
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)

  function handleCheckout() {
    if (!isLoggedIn) {
      setShowUpgradeDialog(false)
      setShowAuthModal(true)
      return
    }
    checkout()
  }

  const [multiplier, setMultiplier] = useState<LeverageLevel>(1)
  const [shortMode, setShortMode] = useState(false)
  const leverage = isPro ? multiplier : 1
  const short = isPro && shortMode
  const [buyTicks, setBuyTicks] = useState(1)
  const [sellTicks, setSellTicks] = useState(1)
  const { id, name } = asset
  const price = game.prices[id] || 0
  const candles = game.priceHistory[id]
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

  const selectedPosition = useRef<HTMLLIElement>(null)
  useLayoutEffect(() => {
    // Portfolio shortcuts should land on the requested position, even on a short screen.
    selectedPosition.current?.focus({ preventScroll: true })
    selectedPosition.current?.scrollIntoView({ block: 'nearest' })
  }, [positionId])

  return (
    <>
      <GameDialog title={<><AssetSprite id={id} />{name}</>} art="market" className="play-trade" onClose={onClose}>
        <div className="trade-asset">
          <div className="play-split trade-price">
            <strong>${formatTradePrice(price)}</strong>
            <span className={change < 0 ? 'play-danger' : 'text-mh-accent-blue'}>
              {change > 0 ? '▲' : change < 0 ? '▼' : '•'} {change > 0 ? '+' : ''}{change.toFixed(1)}%
            </span>
          </div>
          {!!candles?.length && <CandlestickChart candles={candles} maxDays={game.gameDuration} />}
        </div>

        <div className="trade-orders">
          <section className="trade-order trade-buy">
            <div className="play-split">
              <span className="menu-label">Buy</span>
              <span>Cash {formatCost(game.cash)} · Max&nbsp;{maxBuy / scale}</span>
            </div>
            <div className="trade-modes" role="group" aria-label="Leverage">
              <span>Margin</span>
              {([2, 5, 10] as const).map(level => (
                <button
                  key={level}
                  aria-pressed={leverage === level}
                  onClick={() => {
                    if (!isPro) { setShowUpgradeDialog(true); return }
                    setMultiplier(leverage === level ? 1 : level)
                    setBuyTicks(1)
                  }}
                >
                  {level}×
                </button>
              ))}
              {!isPro && <span className="trade-pro">Pro</span>}
              {leverage > 1 && <span>Debt {formatCost(buyQty * price * (1 - 1 / leverage))}</span>}
            </div>
            <OrderSize side="Buy" max={maxBuy} scale={scale} ticks={Math.min(maxBuy, buyTicks)} onChange={setBuyTicks} />
            <p>
              {buyQty} × ${formatTradePrice(price)} = <strong>{formatCost(buyQty * price)}</strong>
              {leverage > 1 && ` (${formatCost(buyQty * price / leverage)} down)`}
            </p>
            <button onClick={handleBuy} disabled={!buyQty} className="arcade-key">Buy</button>
          </section>

          <section className="trade-order trade-sell">
            <div className="play-split">
              <span className="menu-label">{short ? 'Short' : 'Sell'}</span>
              <span>{short ? `Max ${maxSell / scale}` : `Own ${owned} · ${formatCost(owned * price)}`}</span>
            </div>
            <div className="trade-modes" role="group" aria-label="Sell mode">
              <button aria-pressed={!short} onClick={() => { setShortMode(false); setSellTicks(1) }}>Regular</button>
              <button aria-pressed={short} onClick={() => {
                if (!isPro) { setShowUpgradeDialog(true); return }
                setShortMode(true)
                setSellTicks(1)
              }}>Short</button>
              {!isPro && <span className="trade-pro">Pro</span>}
            </div>
            <OrderSize side={short ? 'Short' : 'Sell'} max={maxSell} scale={scale} ticks={Math.min(maxSell, sellTicks)} onChange={setSellTicks} />
            <p>{sellQty} × ${formatTradePrice(price)} = <strong>{formatCost(sellQty * price)}</strong></p>
            <button onClick={handleSell} disabled={!sellQty} className="arcade-key arcade-sell">
              {short ? 'SHORT' : 'SELL'}
              {!short && avgCost > 0 && sellQty > 0 && (
                profit === 0 ? ' · BREAK EVEN' : (
                  <span>
                    {' · '}{profit > 0 ? '+' : '−'}{formatCost(Math.abs(profit))} {profit > 0 ? 'profit' : 'loss'}
                  </span>
                )
              )}
            </button>
          </section>
        </div>
        {isPro && <Positions game={game} id={id} positionId={positionId} selectedPosition={selectedPosition} />}
      </GameDialog>

      <ProUpgradeDialog
        isOpen={showUpgradeDialog}
        onClose={() => setShowUpgradeDialog(false)}
        onCheckout={handleCheckout}
        requiresLogin={!isLoggedIn}
        isWin={false}
        loading={checkoutLoading}
        error={checkoutError}
      />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onVerified={checkout} />
    </>
  )
}

function Positions({ game, id, positionId, selectedPosition }: {
  game: GameStore
  id: string
  positionId?: string
  selectedPosition: React.RefObject<HTMLLIElement>
}) {
  const price = game.prices[id]
  const groups = [
    { title: 'Leveraged positions', list: game.leveragedPositions },
    { title: 'Open shorts', list: game.shortPositions },
  ]
  return groups.map(({ title, list }) => {
    const positions = list.filter(p => p.assetId === id)
    if (!positions.length) return null
    const hasUnderwaterPosition = positions.some(p => 'debtAmount' in p && p.qty * price < p.debtAmount)
    return (
      <section key={title} className={`play-inset mt-3${hasUnderwaterPosition ? ' play-loss' : ''}`}>
        <h4 className="menu-label">{title}</h4>
        <ul className="menu-rows">
          {positions.map(pos => {
            const margin = 'leverage' in pos
            const value = pos.qty * price
            const paid = margin ? pos.qty * pos.entryPrice / pos.leverage : pos.cashReceived
            const gain = margin ? value - pos.debtAmount - paid : paid - value
            const percent = paid && Math.round(gain * 100) ? Math.round(gain / paid * 1000) / 10 : 0
            const underwater = margin && value < pos.debtAmount
            return (
              <li key={pos.id} ref={pos.id === positionId ? selectedPosition : null}
                tabIndex={-1} className="justify-between gap-2 text-xs">
                <span className="text-mh-text-dim">
                  {margin && `${pos.leverage}x: `}{pos.qty} @ ${formatPrice(pos.entryPrice)}
                </span>
                <span className={underwater ? 'play-danger animate-pulse' : percent >= 0 ? 'text-mh-profit-green' : 'play-danger'}>
                  {percent >= 0 ? '+' : ''}{percent.toFixed(1)}%
                </span>
                <button aria-label={margin ? 'Close position' : 'Cover'}
                  onClick={() => margin ? game.closeLeveragedPosition(pos.id) : game.coverShort(pos.id)}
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
