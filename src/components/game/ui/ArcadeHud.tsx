import { useLayoutEffect, useRef } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useGame } from '@/hooks/useGame'
import { useRoom } from '@/hooks/useRoom'
import { getBalances } from '@/lib/game/portfolio'

const compact = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', notation: 'compact', maximumSignificantDigits: 4,
})

function balance(value: number) {
  const magnitude = Math.abs(value)
  // Compact notation stops at trillions, so cap the width of even larger scores.
  if (magnitude >= 1e15) return (value < 0 ? '-$' : '$') + magnitude.toExponential(2).replace('e+', 'E')
  if (magnitude >= 1_000_000) return compact.format(value)
  const cents = magnitude > 0 && magnitude < 1
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: cents ? 2 : 0 })
}

export function ArcadeHud({ onDebtClick }: { onDebtClick: () => void }) {
  const game = useGame(useShallow(state => ({
    day: state.day,
    gameDuration: state.gameDuration,
    cash: state.cash,
    creditCardDebt: state.creditCardDebt,
    previousDayNetWorth: state.previousDayNetWorth,
    setShowPortfolio: state.setShowPortfolio,
    prices: state.prices,
    lifestylePrices: state.lifestylePrices,
    trustFundBalance: state.trustFundBalance,
    holdings: state.holdings,
    leveragedPositions: state.leveragedPositions,
    shortPositions: state.shortPositions,
    activeInvestments: state.activeInvestments,
    ownedLifestyle: state.ownedLifestyle,
    ownedLuxury: state.ownedLuxury,
  })))
  const { day, gameDuration, cash, creditCardDebt, previousDayNetWorth, setShowPortfolio } = game
  const roomCode = useRoom(state => state.roomCode)
  const { netWorth, portfolio } = getBalances(game)
  const hasPreviousDay = previousDayNetWorth !== null
  const change = hasPreviousDay ? Math.round((netWorth - previousDayNetWorth) * 100) / 100 || 0 : null
  const startRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const start = startRef.current!
    const logo = start.firstElementChild!
    const daily = logo.nextElementSibling
    const fitLogo = () => {
      const required = logo.getBoundingClientRect().width + (daily?.getBoundingClientRect().width ?? 0)
      start.toggleAttribute('data-hide-logo', required > start.getBoundingClientRect().width)
    }

    fitLogo()
    const observer = new ResizeObserver(fitLogo)
    observer.observe(start)
    observer.observe(logo)
    if (daily) observer.observe(daily)
    return () => observer.disconnect()
  }, [hasPreviousDay])

  return (
    <>
      <header className="arcade-hud arcade-frame">
        <div ref={startRef} className="arcade-hud-start">
          <span className="arcade-hud-logo">MARKET HUSTLE</span>
          {change !== null && (
            <span className="arcade-score-change" data-sign={Math.sign(change)}>
              TODAY <span>{change > 0 ? '+' : ''}{balance(change)}</span>
            </span>
          )}
        </div>
        <button className="arcade-score" id="tutorial-net-worth" aria-haspopup="dialog" onClick={() => setShowPortfolio(true)}>
          NET WORTH{' '}
          <span className={`arcade-score-value ${netWorth < 0 ? 'text-mh-loss-red' : 'text-mh-text-bright'}`}>{balance(netWorth)}</span>
        </button>
        <div className="arcade-hud-end">
          <span id="tutorial-day-counter">DAY <span>{day}/{gameDuration}</span></span>
          {roomCode && <span className="arcade-hud-room">ROOM {roomCode}</span>}
        </div>
      </header>
      <div className="arcade-stats">
        <div className="arcade-frame" id="tutorial-cash">CASH<span>{balance(cash)}</span></div>
        <button className="arcade-frame" id="tutorial-debt" aria-haspopup="dialog" onClick={onDebtClick}>
          {game.leveragedPositions.length ? 'CARD DEBT' : 'DEBT'}<span>{balance(creditCardDebt)}</span>
        </button>
        <button className="arcade-frame" aria-haspopup="dialog" onClick={() => setShowPortfolio(true)}>
          PORTFOLIO<span>{balance(portfolio)}</span>
        </button>
      </div>
    </>
  )
}

const paths = {
  settings: 'M8.5 1h3l.5 2.4 1.3.6 2.1-1.4 2 2L16 6.7l.6 1.3 2.4.5v3l-2.4.5-.6 1.3 1.4 2.1-2 2-2.1-1.4-1.3.6-.5 2.4h-3L8 16.6 6.7 16l-2.1 1.4-2-2L4 13.3 3.4 12 1 11.5v-3L3.4 8 4 6.7 2.6 4.6l2-2L6.7 4 8 3.4z M13 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  bank: 'M1 7h18L10 2z M4 9v7m4-9v9m4-9v9m4-9v9M2 16h16M1 19h18',
  card: 'M2 4h16v13H2zM2 8h16M5 13h5',
  target: 'M10 0v5m0 10v5M0 10h5m10 0h5M8 10h4M10 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14',
  next: 'M2 10h15m-7-7 7 7-7 7',
}

export function ArcadeIcon({ icon }: { icon: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor"
      strokeWidth={icon === 'next' ? 3 : 1.8} strokeLinejoin="bevel" width="26" height="26">
      <path d={paths[icon]} />
    </svg>
  )
}
