'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { tradeScale } from '@/lib/game/assets'
import { getAvailableCash, getDailyMarketBudget, getTradingCash, hasSellablePositions } from '@/lib/game/portfolio'
import { maxAffordableTicks, quoteMargin, quotePurchase, quoteSale, quoteShort, settleMargin, tradeValue } from '@/lib/game/trades'
import { formatTradeAmount as money, formatTradeResult, formatTradeReturn } from '@/lib/utils/formatMoney'
import { useGame } from '@/hooks/useGame'
import { useUserDetails } from '@/hooks/useUserDetails'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { CandlestickChart } from '../charts/CandlestickChart'
import { GameDialog } from '../ui/ArcadePanel'
import { AssetSprite } from '../ui/AssetSprite'
import { ProUpgradeDialog } from '../ui/ProUpgradeDialog'
import type { Asset, LeverageLevel } from '@/lib/game/types'

interface TradeSheetProps {
  asset: Asset
  positionId?: string
  onClose: () => void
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
  const { isPro } = useUserDetails()
  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()
  const [showUpgradeDialog, setShowUpgradeDialog] = useState(false)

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
  const tradingCash = getTradingCash(game)
  const shortableCash = getAvailableCash(game)
  const { remaining } = getDailyMarketBudget(game)
  const affordable = (budget: number) => maxAffordableTicks(budget, remaining, price, scale)
  const maxBuy = affordable(tradingCash * leverage)
  const maxSell = short ? affordable(shortableCash) : Math.round(owned * scale)
  const buyQty = Math.min(maxBuy, buyTicks) / scale
  const sellQty = Math.min(maxSell, sellTicks) / scale
  const purchase = quotePurchase(buyQty, price, leverage, owned)
  const sale = quoteSale(owned, short ? 0 : sellQty, price, game.costBasis[id])
  const margin = game.leveragedPositions.filter(pos => pos.assetId === id)
  const shorts = game.shortPositions.filter(pos => pos.assetId === id)
  const positions = [...margin, ...shorts]
  const holding = quoteSale(owned, owned, price, game.costBasis[id])
  const locked = !!game.pendingGameOver

  function handleBuy() {
    if (!buyQty) return
    if (leverage > 1) game.buyWithLeverage(id, buyQty, leverage)
    else game.buy(id, buyQty)
    if (!useGame.getState().activeErrorMessage) onClose()
  }

  function handleSell() {
    if (!sellQty) return
    if (short) game.shortSell(id, sellQty)
    else game.sell(id, sellQty)
    if (!useGame.getState().activeErrorMessage) onClose()
  }

  // Keep the position and its exit action together, even with many lots of one asset.
  const [activeId, setActiveId] = useState(positionId)
  const index = Math.max(0, positions.findIndex(pos => pos.id === activeId))
  const position = positions[index]
  const loan = position && 'leverage' in position ? quoteMargin(position, price) : null
  const shortQuote = position && 'cashReceived' in position ? quoteShort(position, price) : null
  const result = shortQuote ?? loan
  const settlement = loan && loan.equity < 0 ? settleMargin(game.cash, loan.equity) : null
  const principalRequired = shortQuote && position && 'cashReceived' in position
    ? Math.min(shortQuote.value, position.cashReceived) : 0
  const cannotCover = !!shortQuote && game.cash < principalRequired && hasSellablePositions(game)
  const shortSettlement = shortQuote && !cannotCover && shortQuote.value > game.cash
    ? settleMargin(game.cash, -shortQuote.value) : null
  const selectedPosition = useRef<HTMLLIElement>(null)
  useLayoutEffect(() => {
    if (positionId) selectedPosition.current?.focus({ preventScroll: true })
  }, [positionId])

  function stepPosition(direction: number) {
    setActiveId(positions[(index + direction + positions.length) % positions.length].id)
  }

  const title = (
    <>
      <span className="trade-name" data-long={name.length > 8}><AssetSprite id={id} />{name}</span>
      <strong className="trade-price">{money(price)}</strong>
      <span className={`trade-change ${change < 0 ? 'play-danger' : 'text-mh-accent-blue'}`}>
        <span>Today</span>
        {change > 0 ? '▲' : change < 0 ? '▼' : '•'} {formatTradeReturn(change)}
      </span>
    </>
  )

  return (
    <>
      <GameDialog title={title} art="market" className="play-trade" onClose={onClose}>
        {!!candles?.length && <CandlestickChart candles={candles} maxDays={game.gameDuration} />}

        {isPro && position && result && (
          <ul className="trade-positions play-inset" aria-label="Open positions">
            <li ref={selectedPosition} tabIndex={-1} aria-posinset={index + 1} aria-setsize={positions.length}>
              <div aria-live="polite" aria-atomic="true">
                <div className="trade-entry">
                  <strong>{'leverage' in position ? `${position.leverage}× margin` : 'Short'}</strong>
                  <span>{position.qty.toLocaleString('en-US')} @ {money(position.entryPrice)}</span>
                </div>
                <div className="trade-result" data-sign={Math.sign(result.profitLoss)}>
                  {formatTradeResult(result.profitLoss)} <span>({formatTradeReturn(result.profitLossPct)})</span>
                </div>
                {loan && settlement && (
                  <div className="play-danger">
                    {money(-loan.equity)} due on close
                    {settlement.addedDebt > 0 && <div>{money(settlement.addedDebt)} goes on card</div>}
                  </div>
                )}
                {shortSettlement && shortSettlement.addedDebt > 0 && (
                  <div className="play-danger">{money(shortSettlement.addedDebt)} goes on card</div>
                )}
                {cannotCover && <div className="play-danger">Sell holdings to cover</div>}
              </div>
              <div className="trade-exit">
                {positions.length > 1 && (
                  <div className="trade-pager">
                    <button aria-label="Previous position" onClick={() => stepPosition(-1)}>‹</button>
                    <span>{index + 1}/{positions.length}</span>
                    <button aria-label="Next position" onClick={() => stepPosition(1)}>›</button>
                  </div>
                )}
                <button className="arcade-key" key={position.id}
                  disabled={locked || cannotCover}
                  onClick={() => loan ? game.closeLeveragedPosition(position.id) : game.coverShort(position.id)}>
                  {loan ? 'Close position' : 'Cover'}
                </button>
              </div>
            </li>
          </ul>
        )}

        <div className="trade-orders">
          <section className="trade-order trade-buy">
            <div className="play-split">
              <span className="menu-label">Buy</span>
              <span>{tradingCash < game.cash ? 'Available' : 'Cash'} {money(tradingCash)} · Max&nbsp;{maxBuy / scale}</span>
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
              {leverage > 1 && <span>Debt {money(purchase.debtAmount)}</span>}
            </div>
            <OrderSize side="Buy" max={maxBuy} scale={scale} ticks={Math.min(maxBuy, buyTicks)} onChange={setBuyTicks} />
            <p>
              {buyQty} × {money(price)} = <strong>{money(purchase.value)}</strong>
              {leverage > 1 && <span> ({money(purchase.downPayment)}&nbsp;down)</span>}
            </p>
            <button onClick={handleBuy} disabled={!buyQty || locked} className="arcade-key">Buy</button>
          </section>

          <section className="trade-order trade-sell">
            <div className="play-split">
              <span className="menu-label">{short ? 'Short' : 'Sell'}</span>
              <span>
                {short ? `Max ${maxSell / scale}` : `${owned} ${margin.length ? 'regular' : 'owned'} · ${money(holding.value)}`}
                {!short && !!holding.profitLoss && (
                  <span className={`trade-total ${holding.profitLoss < 0 ? 'play-danger' : 'text-mh-profit-green'}`}>
                    <span className="trade-separator"> · </span>{money(holding.profitLoss, true)} total
                  </span>
                )}
              </span>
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
            <p>{sellQty} × {money(price)} = <strong>{money(short ? tradeValue(sellQty, price) : sale.value)}</strong></p>
            <button onClick={handleSell} disabled={!sellQty || locked} className="arcade-key arcade-sell">
              {short ? 'SHORT' : sellQty > 0 ? `SELL ${sellQty}` : 'SELL'}
              {!short && game.costBasis[id] && sellQty > 0 && (
                <span><span className="trade-separator"> · </span>{sale.profitLoss === 0 ? 'BREAK EVEN' : formatTradeResult(sale.profitLoss)}</span>
              )}
            </button>
          </section>
        </div>
      </GameDialog>

      <ProUpgradeDialog
        isOpen={showUpgradeDialog}
        onClose={() => setShowUpgradeDialog(false)}
        onCheckout={checkout}
        isWin={false}
        loading={checkoutLoading}
        error={checkoutError}
      />
    </>
  )
}
