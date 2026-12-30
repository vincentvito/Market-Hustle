'use client'

import { useState, type CSSProperties } from 'react'
import { tradeScale } from '@/lib/game/assets'
import { getAvailableCash } from '@/lib/game/portfolio'
import { formatBalance as money, formatTradePrice } from '@/lib/utils/formatMoney'
import { useGame } from '@/hooks/useGame'
import { useUserDetails } from '@/hooks/useUserDetails'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { CandlestickChart } from '../charts/CandlestickChart'
import { GameDialog } from '../ui/ArcadePanel'
import { AssetSprite } from '../ui/AssetSprite'
import { ProUpgradeDialog } from '../ui/ProUpgradeDialog'
import { AuthModal } from '@/components/auth/AuthModal'
import type { Asset, LeveragedPosition, ShortPosition } from '@/lib/game/types'

const LEVERAGE = [1, 2, 5, 10] as const
type Mode = 'Buy' | 'Sell' | 'Short' | 'Positions'

interface TradeSheetProps {
  asset: Asset
  portfolioTarget?: { positionId?: string }
  onClose: () => void
}

function qty(n: number) {
  return n.toLocaleString('en-US', { maximumFractionDigits: 3 })
}

function Gain({ value }: { value: number }) {
  const cents = Math.round(value * 100)
  return <span data-sign={Math.sign(cents)}>{cents ? money(value, true) : 'Break even'}</span>
}

// Whole ticks keep fractional orders precise even after repeated adjustments.
function OrderSize({ side, max, ticks, scale, preset, onChange }: {
  side: 'Buy' | 'Sell' | 'Short'
  max: number
  ticks: number
  scale: number
  preset?: number
  onChange: (ticks: number, percent?: number) => void
}) {
  return (
    <div className="trade-size">
      <div className="menu-options trade-stepper">
        <button aria-label="Decrease quantity" disabled={ticks <= 1} onClick={() => onChange(ticks - 1)}>−</button>
        <span>{qty(ticks / scale)}</span>
        <button aria-label="Increase quantity" disabled={ticks >= max} onClick={() => onChange(ticks + 1)}>+</button>
      </div>
      <input
        type="range"
        aria-label={`${side} quantity`}
        aria-valuetext={String(ticks / scale)}
        min={max > 1 ? 1 : 0}
        max={max || 1}
        value={ticks}
        disabled={max <= 1}
        onChange={event => onChange(event.currentTarget.valueAsNumber)}
        className="play-slider"
        style={{ '--fill': `${max > 1 ? (ticks - 1) / (max - 1) * 100 : ticks * 100}%` } as CSSProperties}
      />
      <div className="menu-options">
        {[25, 50, 75, 100].map(percent => {
          const amount = Math.floor(max * percent / 100)
          const label = percent === 100 ? (side === 'Sell' ? 'ALL' : 'MAX') : `${percent}%`
          return (
            <button key={percent} aria-label={`${side} ${label}`} aria-pressed={!!amount && preset === percent}
              disabled={!amount} onClick={() => onChange(amount, percent)}>
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function PositionRow({ position, price, selected }: {
  position: LeveragedPosition | ShortPosition
  price: number
  selected: boolean
}) {
  const close = useGame(state => state.closeLeveragedPosition)
  const cover = useGame(state => state.coverShort)
  const margin = 'leverage' in position
  const value = position.qty * price
  const underwater = margin && value < position.debtAmount
  const paid = margin ? position.qty * position.entryPrice / position.leverage : position.cashReceived
  const gain = margin ? value - position.debtAmount - paid : position.cashReceived - value
  const percent = paid && Math.round(gain * 100) ? Math.round(gain / paid * 1000) / 10 : 0
  return (
    <li className="play-split" data-selected={selected}>
      <div>
        <strong>{margin ? `${position.leverage}× margin` : 'Short'} · {qty(position.qty)} @ {money(position.entryPrice)}</strong>
        <Gain value={gain} /> {percent !== 0 && `(${percent}%)`} {underwater && <span className="play-danger">Underwater</span>}
      </div>
      <button className="arcade-frame menu-secondary" onClick={() => margin ? close(position.id) : cover(position.id)}>
        {margin ? 'Close position' : 'Cover'}
      </button>
    </li>
  )
}

export function TradeSheet({ asset, portfolioTarget, onClose }: TradeSheetProps) {
  const game = useGame()
  const { prices, holdings, getPriceChange, priceHistory, shortPositions, leveragedPositions, getAvgCost } = game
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

  const { id, name } = asset
  const price = prices[id] || 0
  const owned = holdings[id] || 0
  const change = getPriceChange(id)
  const avgCost = getAvgCost(id)
  const scale = tradeScale(id)
  const available = getAvailableCash(game)
  const positions = isPro ? [...leveragedPositions, ...shortPositions]
    .filter(p => p.assetId === id)
    .sort((a, b) => Number(b.id === portfolioTarget?.positionId) - Number(a.id === portfolioTarget?.positionId)) : []

  const [mode, setMode] = useState<Mode>(() => {
    if (portfolioTarget?.positionId && positions.length) return 'Positions'
    if (owned && (portfolioTarget || !available)) return 'Sell'
    return 'Buy'
  })
  const [multiplier, setMultiplier] = useState<typeof LEVERAGE[number]>(1)
  const [size, setSize] = useState(1)
  const [preset, setPreset] = useState<number>()

  const leverage = mode === 'Buy' && isPro ? multiplier : 1
  const sell = mode === 'Sell'
  const short = mode === 'Short'
  const budgetCents = Math.floor(available * leverage * 100 + 1e-6)
  const max = sell ? Math.round(owned * scale) : price > 0 ? Math.floor(budgetCents * scale / Math.round(price * 100)) : 0
  // A preset follows buying power when the player changes leverage.
  const ticks = Math.min(max, preset ? Math.max(1, Math.floor(max * preset / 100)) : size)
  const quantity = ticks / scale
  const total = quantity * price
  const down = total / leverage
  const availableAfter = available - (short ? Math.round(total * 100) / 100 : down)

  function changeSize(amount: number, percent?: number) {
    setSize(amount)
    setPreset(percent)
  }

  function select(next: Mode) {
    if (!isPro && next === 'Short') {
      setShowUpgradeDialog(true)
      return
    }
    if (mode === next) return
    setMode(next)
    setMultiplier(1)
    changeSize(1)
  }

  function trade() {
    if (!quantity || mode === 'Positions') return
    if (sell) game.sell(id, quantity)
    else if (short && isPro) game.shortSell(id, quantity)
    else if (leverage > 1 && isPro) game.buyWithLeverage(id, quantity, leverage)
    else if (mode === 'Buy') game.buy(id, quantity)
    onClose()
  }

  return (
    <>
      <GameDialog
        title={<>
          <AssetSprite id={id} />
          <span>{name}
            <span className="trade-price">${formatTradePrice(price)}
              <span data-sign={Math.sign(change)}>
                {change > 0 ? '▲ +' : change < 0 ? '▼ ' : ''}{change.toFixed(1)}%
              </span>
            </span>
          </span>
        </>}
        art="market"
        className={`play-trade${sell || short ? ' trade-sell' : ''}`}
        onClose={onClose}
      >
        <div className="play-scroll">
          <div className="trade-overview">
            <CandlestickChart candles={priceHistory[id] || []} />
            {owned > 0 && (
              <dl className="play-metrics">
                <div><dt>Owned</dt><dd>{qty(owned)}</dd></div>
                <div><dt>Avg cost</dt><dd>{avgCost ? money(avgCost) : '—'}</dd></div>
                <div><dt>Total P/L</dt><dd>{avgCost ? <Gain value={(price - avgCost) * owned} /> : '—'}</dd></div>
              </dl>
            )}
          </div>
          <div className="trade-main">
            <div className="menu-options menu-tabs" role="group" aria-label="Trade type">
              <button aria-pressed={mode === 'Buy'} onClick={() => select('Buy')}>Buy</button>
              <button aria-pressed={sell} disabled={!owned} onClick={() => select('Sell')}>Sell</button>
              <button aria-pressed={short} onClick={() => select('Short')}>
                Short{!isPro && <span className="trade-pro" aria-hidden="true"> Pro</span>}
              </button>
              {(positions.length > 0 || mode === 'Positions') && (
                <button className="trade-position-tab" aria-pressed={mode === 'Positions'} onClick={() => select('Positions')}>
                  Positions ({positions.length})
                </button>
              )}
            </div>
            {mode === 'Buy' && (
              <div className="trade-leverage" role="group" aria-label="Leverage">
                <span>Leverage{!isPro && <span className="trade-pro"> Pro</span>}</span>
                <div className="menu-options">
                  {LEVERAGE.map(level => (
                    <button key={level} aria-pressed={leverage === level}
                      onClick={() => {
                        if (level > 1 && !isPro) return setShowUpgradeDialog(true)
                        setMultiplier(level)
                      }}>
                      {level}×
                    </button>
                  ))}
                </div>
              </div>
            )}
            {mode === 'Positions' ? (
              <ul className="trade-positions">
                {positions.map(position => (
                  <PositionRow key={position.id} position={position} price={price} selected={position.id === portfolioTarget?.positionId} />
                ))}
                {!positions.length && <li>No open positions</li>}
              </ul>
            ) : (
              <div className="trade-controls">
                <div className="play-split">
                  {sell ? <span>Value <strong>{money(owned * price)}</strong></span>
                    : leverage > 1 ? <span>Buying power <strong>{money(available * leverage)}</strong></span>
                    : <span>Available <strong>{money(available)}</strong></span>}
                  <span>Max <strong>{qty(max / scale)}</strong></span>
                </div>
                <OrderSize side={mode} max={max} ticks={ticks} scale={scale} preset={preset} onChange={changeSize} />
              </div>
            )}
          </div>
        </div>

        {mode !== 'Positions' && (
          <footer className="trade-order">
            <dl className="play-metrics" aria-live="polite">
              <div><dt>{sell ? 'Proceeds' : short ? 'Collateral' : 'Order total'}</dt><dd>{money(total)}</dd></div>
              {leverage > 1 ? <>
                <div><dt>Cash down</dt><dd>{money(down)}</dd></div>
                <div><dt>Debt</dt><dd>{money(total - down)}</dd></div>
              </> : sell && avgCost ? (
                <div><dt>Profit / loss</dt><dd><Gain value={(price - avgCost) * quantity} /></dd></div>
              ) : (
                <div><dt>{sell ? 'Cash after' : 'Available after'}</dt><dd>{money(sell ? game.cash + total : availableAfter)}</dd></div>
              )}
            </dl>
            <button onClick={trade} disabled={!quantity} className={`arcade-key${sell || short ? ' arcade-sell' : ''}`}>
              {quantity ? `${mode} ${qty(quantity)} ${name}${leverage > 1 ? ` · ${leverage}×` : ''}` : 'Not enough cash'}
            </button>
          </footer>
        )}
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
