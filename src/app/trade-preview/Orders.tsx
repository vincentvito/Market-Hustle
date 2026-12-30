import { useState, type CSSProperties } from 'react'
import { tradeScale } from '@/lib/game/assets'
import { getAvailableCash } from '@/lib/game/portfolio'
import type { GameStore } from '@/hooks/useGame'
import type { LeverageLevel } from '@/lib/game/types'
import { formatBalance as money } from '@/lib/utils/formatMoney'

export const layouts = ['Split', 'Shared', 'Classic', 'Target'] as const
export type Layout = typeof layouts[number]
type Side = 'Buy' | 'Sell' | 'Short'
type Size = { percent: number } | { ticks: number }
const levels = [1, 2, 5, 10] as const
export const amount = (quantity: number) => quantity.toLocaleString('en-US', { maximumFractionDigits: 3 })

// Keep a percentage tied to its own limit. A manual adjustment always means exact units.
function order(game: GameStore, id: string, side: Side, size: Size, leverage: LeverageLevel = 1) {
  const scale = tradeScale(id)
  const price = game.prices[id]
  const available = getAvailableCash(game)
  const cents = Math.floor(available * leverage * 100 + 1e-6)
  const max = side === 'Sell' ? Math.round((game.holdings[id] || 0) * scale)
    : Math.floor(cents * scale / Math.round(price * 100))
  const percent = 'percent' in size ? size.percent : undefined
  const ticks = Math.min(max, 'ticks' in size ? size.ticks : Math.max(1, Math.floor(max * size.percent / 100)))
  const qty = ticks / scale
  const value = qty * price
  const down = value / leverage
  const profit = (price - game.getAvgCost(id)) * qty
  function submit() {
    if (!qty) return
    if (side === 'Sell') game.sell(id, qty)
    else if (side === 'Short') game.shortSell(id, qty)
    else if (leverage > 1) game.buyWithLeverage(id, qty, leverage)
    else game.buy(id, qty)
  }
  return { side, leverage, percent, max, ticks, scale, qty, value, profit, down, left: available - down, submit }
}
type Order = ReturnType<typeof order>

function Execute({ ticket, detail = false }: { ticket: Order; detail?: boolean }) {
  const { side, qty, value, leverage, submit } = ticket
  return (
    <button className={`arcade-key ${side === 'Buy' ? '' : 'arcade-sell'}`} disabled={!qty} onClick={submit}>
      <span>{side}{qty > 0 && ` ${amount(qty)}`}{leverage > 1 && ` · ${leverage}×`}</span>
      {detail && <small>{qty ? money(value) : side === 'Sell' ? 'None owned' : 'No funds'}</small>}
    </button>
  )
}

function Breakdown({ ticket }: { ticket: Order }) {
  const { side, qty, profit, down, value, leverage } = ticket
  if (!qty) return <span>{side === 'Sell' ? 'None owned' : 'Not enough cash'}</span>
  if (side === 'Sell') return <span>P/L <b data-sign={Math.sign(profit)}>{money(profit, true)}</b></span>
  if (side === 'Short') return <span>Collateral <b>{money(value)}</b></span>
  if (leverage === 1) return <span>Cash left <b>{money(ticket.left)}</b></span>
  return (
    <span className="practice-debt">
      <span>Down <b>{money(down)}</b></span>
      <span>Debt <b>{money(value - down)}</b></span>
    </span>
  )
}

function Range({ label, value, min, max, text, change }: {
  label: string; value: number; min: number; max: number; text: string; change: (next: number) => void
}) {
  return (
    <input type="range" className="play-slider" aria-label={label} aria-valuetext={text}
      min={min} max={max || 1} value={value} disabled={max <= min}
      style={{ '--fill': `${max > min ? (value - min) * 100 / (max - min) : max ? 100 : 0}%` } as CSSProperties}
      onChange={event => change(event.currentTarget.valueAsNumber)} />
  )
}

function Presets({ label, max, percent, change }: {
  label: string; max: number; percent?: number; change: (pct: number) => void
}) {
  return (
    <div className="menu-options practice-presets">
      {[25, 50, 75, 100].map(pct => {
        const name = pct < 100 ? `${pct}%` : label === 'Sell' ? 'All' : 'Max'
        return <button key={pct} aria-label={`${label} ${name}`} disabled={!max}
          aria-pressed={!!max && percent === pct} onClick={() => change(pct)}>{name}</button>
      })}
    </div>
  )
}

function SideControl({ ticket, change, compact }: { ticket: Order; change: (size: Size) => void; compact?: boolean }) {
  const { side, ticks, scale, max, qty, value, percent } = ticket
  return (
    <div className="practice-side" data-side={side}>
      <div className="practice-limit"><strong>{side}</strong> <span>Max {amount(max / scale)}</span></div>
      {!compact && (
        <div className="practice-step">
          <button disabled={ticks <= 1} aria-label={`Decrease ${side}`} onClick={() => change({ ticks: ticks - 1 })}>−</button>
          <strong>{amount(qty)}</strong>
          <button disabled={ticks >= max} aria-label={`Increase ${side}`} onClick={() => change({ ticks: ticks + 1 })}>+</button>
        </div>
      )}
      <Range label={`${side} quantity`} value={ticks} min={max ? 1 : 0} max={max}
        text={amount(qty)} change={ticks => change({ ticks })} />
      <Presets label={side} max={max} percent={percent} change={percent => change({ percent })} />
      <div className="practice-summary">
        {!compact && <strong>{money(value)}</strong>}
        <Breakdown ticket={ticket} />
      </div>
      <Execute ticket={ticket} detail={compact} />
    </div>
  )
}

function Shared({ buy, sell, percent, change }: { buy: Order; sell: Order; percent: number; change: (pct: number) => void }) {
  return (
    <>
      <div className="practice-allocation">
        <div className="practice-limit"><span>Of cash</span><strong>{percent}%</strong><span>Of holdings</span></div>
        <Range label="Order percentage" min={1} max={100} value={percent} text={percent + '%'} change={change} />
        <Presets label="Use" max={100} percent={percent} change={change} />
      </div>
      <div className="practice-pair">
        {[buy, sell].map(ticket => (
          <div className="practice-side" key={ticket.side} data-side={ticket.side}>
            <div className="practice-summary">
              <strong>{money(ticket.value)}</strong>
              <Breakdown ticket={ticket} />
            </div>
            <Execute ticket={ticket} />
          </div>
        ))}
      </div>
    </>
  )
}

function Target({ buy, sell, owned, percent, change }: {
  buy: Order; sell: Order; owned: number; percent: number; change: (pct: number) => void
}) {
  const ticket = percent < 0 ? sell : buy
  const after = owned + Math.sign(percent) * ticket.qty
  const direction = percent < 0 ? 'Sell' : 'Buy'
  return (
    <div className="practice-target" data-side={percent ? direction : undefined}>
      <div className="practice-limit">
        <span>Long now <b>{amount(owned)}</b></span>
        <strong aria-live="polite">{percent ? `${direction} ${Math.abs(percent)}%` : 'Hold'}</strong>
        <span>Target <b>{amount(after)}</b></span>
      </div>
      <input className="play-slider" type="range" min={-100} max={100} value={percent}
        disabled={!sell.max && !buy.max} aria-label="Change position"
        aria-valuetext={percent ? `${direction} ${amount(ticket.qty)}` : 'Hold'}
        onChange={event => {
          const pct = event.currentTarget.valueAsNumber
          change((pct < 0 ? sell : buy).max ? pct : 0)
        }} />
      <div className="practice-direction">
        {[-100, -50, -25, 0, 25, 50, 100].map(pct => (
          <button key={pct} disabled={pct < 0 ? !sell.max : pct > 0 && !buy.max}
            aria-label={pct ? `${pct < 0 ? 'Sell' : 'Buy'} ${Math.abs(pct)}%` : 'Hold'}
            data-side={pct < 0 ? 'Sell' : pct ? 'Buy' : undefined}
            aria-pressed={pct === percent} onClick={() => change(pct)}>
            {pct === -100 ? 'All' : pct === 100 ? 'Max' : pct === 0 ? '0' : `${pct > 0 ? '+' : ''}${pct}%`}
          </button>
        ))}
      </div>
      <div className="practice-summary">
        {percent ? <><strong>{money(ticket.value)}</strong><Breakdown ticket={ticket} /></> :
          <><b data-side="Sell">◀ Sell holdings</b><b data-side="Buy">Buy with cash ▶</b></>}
      </div>
      {percent ? <Execute ticket={ticket} /> : <button className="arcade-key" disabled>Choose an amount</button>}
    </div>
  )
}

export function Orders({ game, id, layout }: { game: GameStore; id: string; layout: Layout }) {
  const [leverage, setLeverage] = useState<LeverageLevel>(1)
  const [purchase, setPurchase] = useState<Size>({ percent: 25 })
  const [sale, setSale] = useState<Size>({ percent: 25 })
  const [shared, setShared] = useState(25)
  const [target, setTarget] = useState(0)
  const common = layout === 'Shared' ? { percent: shared } : layout === 'Target' ? { percent: Math.abs(target) } : null
  const buy = order(game, id, 'Buy', common ?? purchase, leverage)
  const sell = order(game, id, 'Sell', common ?? sale)
  const owned = (game.holdings[id] || 0) + game.leveragedPositions
    .filter(p => p.assetId === id).reduce((sum, p) => sum + p.qty, 0)
  return (
    <div className="practice-orders">
      <div className="trade-leverage" role="group" aria-label="Buy leverage">
        <span>Buy leverage</span>
        <div className="menu-options">
          {levels.map(level => <button key={level} aria-pressed={level === leverage}
            onClick={() => setLeverage(level)}>{level}×</button>)}
        </div>
      </div>
      {layout === 'Shared' ? (
        <Shared buy={buy} sell={sell} percent={shared} change={setShared} />
      ) : layout === 'Target' ? (
        <Target buy={buy} sell={sell} owned={owned} percent={target} change={setTarget} />
      ) : (
        <div className={layout === 'Split' ? 'practice-pair' : 'practice-stack'}>
          <SideControl ticket={buy} change={setPurchase} compact={layout === 'Classic'} />
          <SideControl ticket={sell} change={setSale} compact={layout === 'Classic'} />
        </div>
      )}
    </div>
  )
}

export function ShortOrder({ game, id }: { game: GameStore; id: string }) {
  const [size, setSize] = useState<Size>({ percent: 25 })
  return <SideControl ticket={order(game, id, 'Short', size)} change={setSize} />
}
