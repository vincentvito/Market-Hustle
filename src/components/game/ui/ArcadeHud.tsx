import { useGame } from '@/hooks/useGame'
import { useRoom } from '@/hooks/useRoom'
import { formatCompact } from '@/lib/utils/formatMoney'

function balance(value: number) {
  if (Math.abs(value) >= 1_000_000) return formatCompact(value)
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export function ArcadeHud({ onDebtClick }: { onDebtClick: () => void }) {
  const { day, gameDuration, cash, creditCardDebt, getNetWorth, getPortfolioValue, setShowPortfolio } = useGame()
  const roomCode = useRoom(state => state.roomCode)
  const net = getNetWorth()
  return (
    <>
      <header className="arcade-hud arcade-frame">
        <span>MARKET HUSTLE</span>
        {roomCode && <span>ROOM {roomCode}</span>}
        <button id="tutorial-net-worth" aria-haspopup="dialog" onClick={() => setShowPortfolio(true)}>
          NET WORTH <span className={net < 0 ? 'text-mh-loss-red' : 'text-mh-text-bright'}>{balance(net)}</span>
        </button>
        <span id="tutorial-day-counter">DAY {day}/{gameDuration}</span>
      </header>
      <div className="arcade-stats">
        <div className="arcade-frame" id="tutorial-cash">CASH<span>{balance(cash)}</span></div>
        <button className="arcade-frame" id="tutorial-debt" onClick={onDebtClick}>
          DEBT<span>{balance(creditCardDebt)}</span>
        </button>
        <button className="arcade-frame" aria-haspopup="dialog" onClick={() => setShowPortfolio(true)}>
          PORTFOLIO<span>{balance(getPortfolioValue())}</span>
        </button>
      </div>
    </>
  )
}

const paths = {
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
