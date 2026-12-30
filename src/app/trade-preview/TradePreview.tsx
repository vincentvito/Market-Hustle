'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useStore } from 'zustand'
import { CandlestickChart } from '@/components/game/charts/CandlestickChart'
import { GameDialog } from '@/components/game/ui/ArcadePanel'
import { AssetSprite } from '@/components/game/ui/AssetSprite'
import { ASSETS } from '@/lib/game/assets'
import { getAvailableCash } from '@/lib/game/portfolio'
import { formatBalance as money } from '@/lib/utils/formatMoney'
import { amount, layouts, Orders, ShortOrder, type Layout } from './Orders'
import { createPracticeMarket } from './sample'

export function TradePreview() {
  const stage = useRef<HTMLElement>(null)
  const [market] = useState(createPracticeMarket)
  const game = useStore(market)
  const [layout, setLayout] = useState<Layout>()
  const [id, setId] = useState('btc')
  const [reset, setReset] = useState(0)
  const [dialog, setDialog] = useState<'Short' | 'Positions'>()
  const asset = ASSETS.find(a => a.id === id)!
  const owned = game.holdings[id] || 0
  const price = game.prices[id]
  const change = game.getPriceChange(id)
  const gain = (price - game.getAvgCost(id)) * owned
  const positions = [...game.leveragedPositions, ...game.shortPositions].filter(p => p.assetId === id)
  const last = game.tradeLog.at(-1)

  useEffect(() => {
    const readLayout = () => setLayout(layouts.find(l => '#' + l.toLowerCase() === location.hash) ?? 'Split')
    const shortcut = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.target instanceof HTMLSelectElement || dialog) return
      const next = layouts['abcd'.indexOf(event.key.toLowerCase())]
      if (next) location.hash = next.toLowerCase()
    }
    readLayout()
    window.addEventListener('hashchange', readLayout)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('hashchange', readLayout)
      window.removeEventListener('keydown', shortcut)
    }
  }, [dialog])

  useEffect(() => {
    setDialog(undefined)
    if (!last) return
    const timer = window.setTimeout(() => market.setState({ activeBuyMessage: null, activeSellToast: null }), 1800)
    return () => window.clearTimeout(timer)
  }, [last, market])

  // Match the game dialog's top layer so the dev toolbar cannot cover Buy on small screens.
  const ready = !!layout
  useLayoutEffect(() => {
    const node = stage.current
    if (!node?.showPopover) return
    node.showPopover()
    return () => node.hidePopover()
  }, [ready])

  // Read the URL fragment before showing any orders, including direct links to B–D.
  if (!layout) return <main className="menu-page" aria-busy="true" />

  return (
    <main ref={stage} {...{ popover: "manual" }} className="menu-page practice" data-layout={layout}>
      <nav aria-label="Trade alternatives">
        <h1>Trade preview</h1>
        <div>
          {layouts.map((name, i) => <a key={name} href={'#' + name.toLowerCase()}
            aria-current={layout === name ? 'page' : undefined}>
            <b>{'ABCD'[i]}</b> {name}
          </a>)}
        </div>
        <button onClick={() => {
          market.setState(market.getInitialState(), true)
          setReset(n => n + 1)
        }}>↺ Reset</button>
      </nav>
      <section className="arcade-frame menu-panel play-panel play-trade" aria-label="Practice trade">
        <header>
          <h2>
            <AssetSprite id={id} />
            <span>
              <label className="practice-asset">
                {asset.name} <i aria-hidden="true" />
                <select aria-label="Asset" value={id} onChange={event => setId(event.target.value)}>
                  {ASSETS.map(a => <option value={a.id} key={a.id}>{a.name}</option>)}
                </select>
              </label>
              <span className="trade-price">{money(price)}
                <span data-sign={Math.sign(change)}>{change < 0 ? '▼ ' : '▲ +'}{change.toFixed(1)}%</span>
              </span>
            </span>
          </h2>
          <div className="practice-tools">
            {positions.length > 0 && <button onClick={() => setDialog('Positions')}>Positions ({positions.length})</button>}
            <button onClick={() => setDialog('Short')}>Short</button>
          </div>
        </header>
        <div className="practice-body">
          <div className="practice-market">
            <CandlestickChart candles={game.priceHistory[id]} />
            <dl className="play-metrics">
              <div><dt>Cash</dt><dd>{money(getAvailableCash(game))}</dd></div>
              <div><dt>Owned</dt><dd>{amount(owned)}</dd></div>
              <div><dt>Total P/L</dt><dd data-sign={Math.sign(gain)}>{owned ? money(gain, true) : '—'}</dd></div>
            </dl>
          </div>
          <Orders key={`${id}-${reset}-${game.tradeLog.length}`} game={game} id={id} layout={layout} />
        </div>
      </section>
      <footer role="status">
        {game.activeBuyMessage || game.activeSellToast?.message ||
          <>Practice funds <span>•</span> Day {game.day} <span>•</span> Trades are never saved</>}
      </footer>
      {dialog && (
        <GameDialog art="market" title={dialog + ' · ' + asset.name} className="practice-modal" onClose={() => setDialog(undefined)}>
          {dialog === 'Short' ? <ShortOrder game={game} id={id} /> :
            <ul className="trade-positions">
              {positions.map(p => (
                <li className="play-split" key={p.id}>
                  <div>
                    <strong>{'leverage' in p ? p.leverage + '× margin' : 'Short'} · {amount(p.qty)} @ {money(p.entryPrice)}</strong>
                    {'leverage' in p ? 'Debt ' + money(p.debtAmount) : 'Collateral ' + money(p.cashReceived)}
                  </div>
                  {'leverage' in p ?
                    <button className="arcade-frame menu-secondary" onClick={() => game.closeLeveragedPosition(p.id)}>Close position</button> :
                    <button className="arcade-frame menu-secondary" onClick={() => game.coverShort(p.id)}>Cover</button>}
                </li>
              ))}
            </ul>}
        </GameDialog>
      )}
    </main>
  )
}
