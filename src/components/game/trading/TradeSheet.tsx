'use client'

import { tradeScale } from '@/lib/game/assets'
import { GameDialog } from '../ui/ArcadePanel'
import { AssetSprite } from '../ui/AssetSprite'
import { useState, type CSSProperties } from 'react'
import { formatPrice, formatTradePrice } from '@/lib/utils/formatMoney'
import { useGame } from '@/hooks/useGame'
import { useUserDetails } from '@/hooks/useUserDetails'
import { useStripeCheckout, PENDING_CHECKOUT_KEY } from '@/hooks/useStripeCheckout'
import { CandlestickChart } from '@/components/game/charts/CandlestickChart'
import { ProUpgradeDialog } from '@/components/game/ui/ProUpgradeDialog'
import { AuthModal } from '@/components/auth/AuthModal'
import type { Asset, LeverageLevel } from '@/lib/game/types'

const LEVERAGE_LEVELS: LeverageLevel[] = [2, 5, 10]

interface TradeSheetProps {
  asset: Asset | null | undefined
  isOpen: boolean
  onClose: () => void
}

function formatQty(n: number): string {
  return String(Number(n.toFixed(3)))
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
  const accent = side === 'Buy' ? 'text-mh-profit-green' : 'text-amber-400'
  return (
    <div className={accent}>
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

export function TradeSheet({ asset, isOpen, onClose }: TradeSheetProps) {
  const {
    prices, holdings, cash, buy, sell, getPriceChange, priceHistory,
    shortPositions, leveragedPositions, shortSell, coverShort, buyWithLeverage, closeLeveragedPosition,
    selectedTheme, gameDuration, getAvgCost,
  } = useGame()
  const { isPro } = useUserDetails()
  const isLoggedIn = useGame(state => state.isLoggedIn)
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)

  // Store intent so the global handler in MarketHustle auto-triggers checkout after login
  function handleCheckout() {
    if (!isLoggedIn) {
      sessionStorage.setItem(PENDING_CHECKOUT_KEY, '1')
      setShowUpgradeDialog(false)
      setShowAuthModal(true)
      return
    }
    checkout()
  }

  const isBloomberg = selectedTheme === 'bloomberg'
  const [leverage, setLeverage] = useState<LeverageLevel>(1)
  const [isShortMode, setIsShortMode] = useState(false)

  const price = asset ? prices[asset.id] || 0 : 0
  const owned = asset ? holdings[asset.id] || 0 : 0
  const change = asset ? getPriceChange(asset.id) : 0

  const scale = tradeScale(asset?.id)
  const effectiveLeverage = isPro ? leverage : 1
  const short = isPro && isShortMode
  const [buyTicks, setBuyTicks] = useState(1)
  const [sellTicks, setSellTicks] = useState(1)
  const committed = shortPositions.reduce((sum, pos) => sum + pos.cashReceived, 0)
  const affordable = (budget: number) => price > 0
    ? Math.max(0, Math.floor(Math.round(budget * 100) * scale / Math.round(price * 100)))
    : 0
  const maxBuy = affordable(cash * effectiveLeverage)
  const maxSell = short ? affordable(cash - committed) : Math.round(owned * scale)
  const buyQty = Math.min(maxBuy, buyTicks) / scale
  const sellQty = Math.min(maxSell, sellTicks) / scale
  const canBuy = buyQty > 0
  const canSell = sellQty > 0
  const avgCost = asset ? getAvgCost(asset.id) : 0
  const profit = Math.round((price - avgCost) * sellQty * 100) / 100

  function handleBuy() {
    if (!asset || !canBuy) return
    if (effectiveLeverage > 1) buyWithLeverage(asset.id, buyQty, effectiveLeverage)
    else buy(asset.id, buyQty)
    onClose()
  }

  function handleSell() {
    if (!asset || !canSell) return
    if (short) shortSell(asset.id, sellQty)
    else sell(asset.id, sellQty)
    onClose()
  }

  if (!isOpen || !asset) return null

  return (
    <>
      <GameDialog
        title={<><AssetSprite id={asset.id} />{asset.name}</>}
        art="market"
        className="play-trade"
        onClose={onClose}
      >
        <div className="play-split trade-price">
          <strong>${formatTradePrice(price)}</strong>
          <span className={change < 0 ? 'play-danger' : 'text-mh-accent-blue'}>
            {change > 0 ? '▲' : change < 0 ? '▼' : '•'} {change > 0 ? '+' : ''}{change.toFixed(1)}%
          </span>
        </div>
        {!!priceHistory[asset.id]?.length && (
          <div className="trade-chart" aria-label="Price history">
            <CandlestickChart candles={priceHistory[asset.id]} width={420} height={83} isBloomberg={isBloomberg} maxDays={gameDuration} />
          </div>
        )}
        <section className="trade-order">
          <div className="play-split">
            <span className="menu-label">Buy</span>
            <span>Cash {formatCost(cash)} · Max {maxBuy / scale}</span>
          </div>
          <div className="trade-modes">
            <span>Margin</span>
            {LEVERAGE_LEVELS.map(lvl => (
              <button
                key={lvl}
                aria-pressed={isPro && leverage === lvl}
                onClick={() => {
                  if (!isPro) { setShowUpgradeDialog(true); return }
                  setLeverage(leverage === lvl ? 1 : lvl)
                  setBuyTicks(1)
                }}
              >
                {lvl}×
              </button>
            ))}
            {!isPro && <span className="trade-pro">Pro</span>}
            {effectiveLeverage > 1 && <span>Debt {formatCost(buyQty * price * (1 - 1 / effectiveLeverage))}</span>}
          </div>
          <OrderSize side="Buy" max={maxBuy} scale={scale} ticks={Math.min(maxBuy, buyTicks)} onChange={setBuyTicks} />
          <p>
            {buyQty} × ${formatTradePrice(price)} = <strong>{formatCost(buyQty * price)}</strong>
            {effectiveLeverage > 1 && ` (${formatCost(buyQty * price / effectiveLeverage)} down)`}
          </p>
          <button onClick={handleBuy} disabled={!canBuy} className="arcade-key">Buy</button>
        </section>

        <section className="trade-order trade-sell">
          <div className="play-split">
            <span className="menu-label">{short ? 'Short' : 'Sell'}</span>
            <span>{short ? `Max ${maxSell / scale}` : `Own ${formatQty(owned)} · ${formatCost(owned * price)}`}</span>
          </div>
          <div className="trade-modes">
            <button aria-pressed={!short} onClick={() => { setIsShortMode(false); setSellTicks(1) }}>Regular</button>
            <button aria-pressed={short} onClick={() => {
              if (!isPro) { setShowUpgradeDialog(true); return }
              setIsShortMode(true)
              setSellTicks(1)
            }}>Short</button>
            {!isPro && <span className="trade-pro">Pro</span>}
          </div>
          <OrderSize side={short ? 'Short' : 'Sell'} max={maxSell} scale={scale} ticks={Math.min(maxSell, sellTicks)} onChange={setSellTicks} />
          <p>{sellQty} × ${formatTradePrice(price)} = <strong>{formatCost(sellQty * price)}</strong></p>
          <button onClick={handleSell} disabled={!canSell} className="arcade-key arcade-sell">
            {short ? 'SHORT' : 'SELL'}
            {!short && avgCost > 0 && canSell && (
              profit === 0 ? ' · BREAK EVEN' : (
                <span className={profit > 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'}>
                  {' · '}{profit > 0 ? '+' : '−'}{formatCost(Math.abs(profit))} {profit > 0 ? 'profit' : 'loss'}
                </span>
              )
            )}
          </button>
        </section>

        {isPro && asset && leveragedPositions.filter(p => p.assetId === asset.id).length > 0 && (
          <div className="px-4 py-3 border-t border-mh-border bg-[#0a1520]">
            <div className="text-xs font-bold text-mh-accent-blue mb-2">LEVERAGED POSITIONS</div>
            {leveragedPositions
              .filter(pos => pos.assetId === asset.id)
              .map(pos => {
                const currentValue = pos.qty * price
                const equity = currentValue - pos.debtAmount
                const originalEquity = pos.qty * pos.entryPrice / pos.leverage
                const pl = equity - originalEquity
                const plPct = originalEquity > 0 ? (pl / originalEquity) * 100 : 0
                const isUnderwater = equity < 0
                return (
                  <div key={pos.id} className="flex items-center justify-between text-sm mb-1">
                    <span className="text-mh-text-dim">
                      {pos.leverage}x: {pos.qty} @ ${formatPrice(pos.entryPrice)}
                    </span>
                    <span className={isUnderwater ? 'text-mh-loss-red animate-pulse' : pl >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'}>
                      {pl >= 0 ? '+' : ''}{plPct.toFixed(1)}%
                    </span>
                    <button
                      onClick={() => closeLeveragedPosition(pos.id)}
                      className={`px-2 py-1 text-xs rounded ${
                        isUnderwater
                          ? 'bg-mh-loss-red/20 text-mh-loss-red'
                          : 'bg-mh-accent-blue/20 text-mh-accent-blue'
                      }`}
                    >
                      CLOSE
                    </button>
                  </div>
                )
              })}
          </div>
        )}

        {isPro && asset && shortPositions.filter(p => p.assetId === asset.id).length > 0 && (
          <div className="px-4 py-3 border-t border-mh-border bg-[#151008]">
            <div className="text-xs font-bold text-yellow-500 mb-2">OPEN SHORTS</div>
            {shortPositions
              .filter(pos => pos.assetId === asset.id)
              .map(pos => {
                const currentValue = pos.qty * price
                const pl = pos.cashReceived - currentValue
                const plPct = pos.cashReceived > 0 ? (pl / pos.cashReceived) * 100 : 0
                return (
                  <div key={pos.id} className="flex items-center justify-between text-sm mb-1">
                    <span className="text-mh-text-dim">
                      {pos.qty} @ ${formatPrice(pos.entryPrice)}
                    </span>
                    <span className={pl >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'}>
                      {pl >= 0 ? '+' : ''}{plPct.toFixed(1)}%
                    </span>
                    <button
                      onClick={() => coverShort(pos.id)}
                      className="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-500 rounded"
                    >
                      COVER
                    </button>
                  </div>
                )
              })}
          </div>
        )}
      </GameDialog>

      <ProUpgradeDialog
        isOpen={showUpgradeDialog}
        onClose={() => setShowUpgradeDialog(false)}
        onCheckout={handleCheckout}
        isWin={false}
        loading={checkoutLoading}
        error={checkoutError}
      />

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
