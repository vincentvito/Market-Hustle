'use client'

import { tradeScale } from '@/lib/game/assets'
import { AssetSprite } from '../ui/AssetSprite'
import { useState } from 'react'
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
        className="block h-8 w-full cursor-pointer disabled:cursor-default"
        style={{ accentColor: 'currentColor' }}
      />
      <div className="grid grid-cols-4 gap-1">
        {[25, 50, 75, 100].map(percent => {
          const amount = Math.floor(max * percent / 100)
          const label = percent === 100 ? (side === 'Sell' ? 'ALL' : 'MAX') : `${percent}%`
          return (
            <button
              key={percent}
              aria-label={`${side} ${label}`}
              disabled={!amount}
              onClick={() => onChange(amount)}
              className="h-8 text-xs font-bold border border-mh-border rounded bg-mh-bg/40 hover:brightness-125 disabled:opacity-30"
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
  const { checkout, loading: checkoutLoading } = useStripeCheckout()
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

  const isArcade = selectedTheme === 'arcade'
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'
  const isRetro2 = selectedTheme === 'retro2'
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
      <div
        className="fixed inset-0 bg-black/70 z-[60]"
        onClick={onClose}
      />

      <div
        className={`fixed bottom-0 left-0 right-0 z-[70] trade-sheet-animate overflow-y-auto
          md:bottom-auto md:top-1/2 md:left-1/2 md:w-[480px] md:max-h-[80vh] md:rounded-xl
          ${isBloomberg
            ? 'bg-black border-t-2 border-[#ff8c00] rounded-none md:border-2 md:border-[#ff8c00]'
            : isModern3
              ? 'bg-[#0f1419] rounded-t-xl md:border md:border-[#1a2230]'
              : 'bg-[#0d1117] border-t border-mh-border rounded-t-xl md:border md:border-mh-border'
        }`}
        style={{
          maxHeight: 'calc(100% - 60px)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          ...(isModern3 ? {
            boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 212, 170, 0.15)'
          } : isRetro2 ? {
            boxShadow: '0 -2px 15px rgba(0, 255, 136, 0.2)'
          } : {})
        }}
      >
        <div
          className={`flex items-center px-4 py-3 gap-3 ${
            isBloomberg ? 'border-b border-[#333333]' : isModern3 ? '' : 'border-b border-mh-border'
          }`}
          style={isModern3 ? {
            borderBottom: '1px solid rgba(0, 212, 170, 0.2)',
            background: 'linear-gradient(180deg, rgba(0,212,170,0.05) 0%, transparent 100%)'
          } : undefined}
        >
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-mh-text-dim hover:text-mh-text-main transition-colors"
            aria-label="Close"
          >
            <span className="text-xl">▼</span>
          </button>

          {isArcade && <AssetSprite id={asset.id} />}
          <div className="flex-1">
            <div className={isArcade ? 'arcade-sheet-name' : 'text-lg font-bold text-mh-text-bright'}>{asset.name}</div>
            {owned > 0 && (
              <div className="text-xs text-mh-accent-blue">
                OWN: {formatQty(owned)} (${formatPrice(owned * price)})
              </div>
            )}
          </div>

          <div className="text-right">
            <div className="text-xl font-bold text-mh-text-main">${formatTradePrice(price)}</div>
            <div
              className={`text-sm font-bold ${
                change > 0
                  ? 'text-mh-profit-green'
                  : change < 0
                    ? 'text-mh-loss-red'
                    : 'text-mh-text-dim'
              }`}
            >
              {change > 0 ? '▲' : change < 0 ? '▼' : '•'} {change > 0 ? '+' : ''}
              {change.toFixed(1)}%
            </div>
          </div>
        </div>

        {asset && priceHistory[asset.id] && priceHistory[asset.id].length > 0 && (
          <div className={`px-4 py-2 ${
            isBloomberg ? 'border-b border-[#333333] bg-[#0a1628]' : 'border-b border-mh-border bg-[#080a0d]'
          }`}>
            <div className={`text-xs mb-1 ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>PRICE HISTORY</div>
            <div className="flex justify-center">
              <CandlestickChart
                candles={priceHistory[asset.id]}
                width={360}
                height={86}
                isBloomberg={isBloomberg}
                maxDays={gameDuration}
              />
            </div>
          </div>
        )}

        <div className={`px-4 py-3 ${
          isBloomberg ? 'border-b border-[#333333]' : isModern3 ? '' : 'border-b border-mh-border'
        } ${canBuy
          ? isBloomberg ? 'bg-[#001a00]' : isModern3 ? 'bg-[#0a1a15]' : 'bg-[#0a1510]'
          : isBloomberg ? 'bg-black' : isModern3 ? 'bg-[#0f1419]' : 'bg-[#0d1117]'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-mh-profit-green">BUY</span>
            <span className="text-xs text-mh-text-dim">
              MAX: {maxBuy / scale}
            </span>
          </div>

          <div className="flex items-center gap-1 mb-2">
            <span className="text-xs text-mh-text-dim mr-1">MARGIN:</span>
            {LEVERAGE_LEVELS.map(lvl => (
              <button
                key={lvl}
                onClick={() => {
                  if (!isPro) { setShowUpgradeDialog(true); return }
                  setLeverage(leverage === lvl ? 1 : lvl)
                  setBuyTicks(1)
                }}
                className={`px-2 py-1 text-xs font-bold rounded transition-colors ${
                  isPro && leverage === lvl
                    ? 'bg-mh-accent-blue text-mh-bg'
                    : 'bg-[#1a2a3a] text-mh-text-dim hover:text-mh-text-bright'
                }`}
              >
                {lvl}x{!isPro && <span className="ml-0.5 opacity-60">🔒</span>}
              </button>
            ))}
            {isPro && leverage > 1 && (
              <span className="text-xs text-mh-accent-blue ml-2">
                DEBT: {formatCost((buyQty * price) * (1 - 1/leverage))}
              </span>
            )}
          </div>

          <OrderSize
            side="Buy"
            max={maxBuy}
            scale={scale}
            ticks={Math.min(maxBuy, buyTicks)}
            onChange={setBuyTicks}
          />
          <div className="mt-2 text-center font-bold text-mh-text-bright text-sm">
            {buyQty} × ${formatTradePrice(price)} = <span className="text-mh-profit-green">{formatCost(buyQty * price)}</span>
            {effectiveLeverage > 1 && <span className="text-xs text-mh-text-main"> (↓{formatCost(buyQty * price / effectiveLeverage)})</span>}
          </div>

          <button
            onClick={handleBuy}
            disabled={!canBuy}
            className={isArcade ? 'arcade-key w-full mt-2' : `w-full mt-2 py-2 rounded text-base font-bold font-mono transition-colors ${
              canBuy
                ? isBloomberg
                  ? 'cursor-pointer hover:brightness-110 border'
                  : 'bg-mh-profit-green/20 text-mh-profit-green cursor-pointer hover:bg-mh-profit-green/30 border border-mh-profit-green/50'
                : 'bg-[#111920] text-mh-text-dim cursor-default border border-mh-border/50'
            }`}
            style={canBuy && isBloomberg ? {
              backgroundColor: '#003300',
              borderColor: '#00cc00',
              color: '#00cc00'
            } : canBuy && isModern3 ? {
              boxShadow: '0 0 15px rgba(0, 212, 170, 0.3)'
            } : canBuy && isRetro2 ? {
              boxShadow: '0 0 12px rgba(0, 255, 136, 0.25)'
            } : undefined}
          >
            BUY
          </button>
        </div>

        <div className={`px-4 py-3 ${canSell
          ? isBloomberg ? 'bg-[#1a1400]' : isModern3 ? 'bg-[#17140a]' : 'bg-[#151208]'
          : isBloomberg ? 'bg-black opacity-50' : isModern3 ? 'bg-[#0f1419] opacity-50' : 'bg-[#0d1117] opacity-50'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-amber-400">SELL</span>

            <div className="flex items-center gap-1 text-xs">
              <button
                onClick={() => { setIsShortMode(false); setSellTicks(1) }}
                className={`px-2 py-1 rounded transition-colors ${
                  !isShortMode
                    ? 'bg-amber-500/30 text-amber-400'
                    : 'text-mh-text-dim hover:text-mh-text-bright'
                }`}
              >
                REGULAR
              </button>
              <button
                onClick={() => {
                  if (!isPro) { setShowUpgradeDialog(true); return }
                  setIsShortMode(true)
                  setSellTicks(1)
                }}
                className={`px-2 py-1 rounded transition-colors ${
                  isPro && isShortMode
                    ? 'bg-yellow-500/30 text-yellow-500'
                    : 'text-mh-text-dim hover:text-mh-text-bright'
                }`}
              >
                SHORT{!isPro && <span className="ml-0.5 opacity-60">🔒</span>}
              </button>
            </div>

            <span className="text-xs text-mh-text-dim">
              {short ? `MAX: ${maxSell / scale}` : `OWN: ${formatQty(owned)}`}
            </span>
          </div>

          <OrderSize
            side={short ? 'Short' : 'Sell'}
            max={maxSell}
            scale={scale}
            ticks={Math.min(maxSell, sellTicks)}
            onChange={setSellTicks}
          />
          <div className="mt-2 text-center font-bold text-mh-text-bright text-sm">
            {sellQty} × ${formatTradePrice(price)} = <span className="text-amber-400">{formatCost(sellQty * price)}</span>
          </div>

          <button
            onClick={handleSell}
            disabled={!canSell}
            className={isArcade ? 'arcade-key arcade-sell w-full mt-2' : `w-full mt-2 py-2 rounded text-base font-bold font-mono transition-colors ${
              canSell
                ? isBloomberg
                  ? 'cursor-pointer hover:brightness-110 border'
                  : 'bg-amber-500/15 text-amber-300 cursor-pointer hover:bg-amber-500/25 border border-amber-500/40'
                : 'bg-[#111920] text-mh-border cursor-default border border-mh-border/30'
            }`}
            style={canSell && isBloomberg ? {
              backgroundColor: '#1a1400',
              borderColor: '#f59e0b',
              color: '#f59e0b'
            } : canSell && isModern3 ? {
              boxShadow: '0 0 15px rgba(245, 158, 11, 0.2)'
            } : undefined}
          >
            {short ? 'SHORT' : 'SELL'}
            {!short && avgCost > 0 && canSell && (
              profit === 0 ? ' · BREAK EVEN' : (
                <span className={profit > 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'}>
                  {' · '}{profit > 0 ? '+' : '−'}{formatCost(Math.abs(profit))} {profit > 0 ? 'profit' : 'loss'}
                </span>
              )
            )}
          </button>
        </div>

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
      </div>

      <ProUpgradeDialog
        isOpen={showUpgradeDialog}
        onClose={() => setShowUpgradeDialog(false)}
        onCheckout={handleCheckout}
        isWin={false}
        loading={checkoutLoading}
      />

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
