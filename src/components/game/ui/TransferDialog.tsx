'use client'

import { useState, type CSSProperties } from 'react'
import { getAvailableCash, getCardInterest } from '@/lib/game/portfolio'
import { roundMoney } from '@/lib/game/trades'
import { useGame } from '@/hooks/useGame'
import { GameDialog } from './ArcadePanel'

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const format = money.format

export function TransferDialog({ account, onClose }: { account: 'vault' | 'credit'; onClose: () => void }) {
  const availableCash = useGame(getAvailableCash)
  const { cash, creditCardDebt, trustFundBalance, getNetWorth, setCreditCardDebt, borrowCreditCardDebt, depositToTrust, withdrawFromTrust } = useGame()
  const credit = account === 'credit'
  const [outflow, setOutflow] = useState(!credit || creditCardDebt > 0)
  const [amount, setAmount] = useState(0)
  const modes = credit ? ['Repay', 'Borrow'] : ['Deposit', 'Withdraw']
  const action = modes[outflow ? 0 : 1]
  const available = credit
    ? (outflow ? Math.min(availableCash, creditCardDebt) : getNetWorth() - creditCardDebt)
    : (outflow ? availableCash : trustFundBalance)
  const max = Math.max(0, available)
  const step = max >= 10000 ? 100 : max >= 1000 ? 10 : max >= 1 ? 1 : .01
  const ticks = Math.ceil(max / step)
  const value = Math.min(amount, max)
  const cashAfter = roundMoney(cash + (outflow ? -value : value))
  const debtAfter = roundMoney(creditCardDebt + (outflow ? -value : value))
  const trustAfter = roundMoney(trustFundBalance + (outflow ? value : -value))

  function confirm() {
    if (value <= 0) return
    if (credit) {
      if (outflow) setCreditCardDebt(debtAfter)
      else borrowCreditCardDebt(value)
    } else {
      if (outflow) depositToTrust(value)
      else withdrawFromTrust(value)
    }
    onClose()
  }

  return (
    <GameDialog art={account} title={credit ? 'Credit card' : 'Offshore trust'} onClose={onClose}>
      <div className="menu-stack">
        <p className="menu-lead">
          {credit ? 'Interest compounds at 1.75% per day.' : 'Money in the trust is protected from SEC fines, divorce settlements and IRS penalties.'}
        </p>
        <div className="play-split play-inset">
          <div>
            <span className="menu-label">{credit ? 'Current debt' : 'Trust balance'}</span>
            <span className={credit ? 'play-balance play-danger' : 'play-balance'}>{format(credit ? creditCardDebt : trustFundBalance)}</span>
          </div>
          <div>
            <span className="menu-label">{availableCash < cash ? 'Available' : 'Cash'}</span>
            <span className="play-balance">{format(availableCash)}</span>
          </div>
        </div>
        <div className="menu-options" role="group" aria-label="Transfer type">
          {modes.map((mode, index) => (
            <button key={mode} aria-pressed={outflow === (index === 0)} onClick={() => {
              setOutflow(index === 0)
              setAmount(0)
            }}>{mode}</button>
          ))}
        </div>
        <div>
          <div className="play-split">
            <label className="menu-label" htmlFor={account}>{action} amount</label>
            <output className="play-balance">{format(value)}</output>
          </div>
          <input
            id={account} className="play-slider" type="range" min={0} max={ticks} disabled={!max}
            value={value === max ? ticks : Math.round(value / step)}
            aria-valuetext={format(value)}
            style={{ '--fill': `${max ? 100 * value / max : 0}%` } as CSSProperties}
            onChange={event => setAmount(Math.min(max, Number(event.target.value) * step))}
          />
          <div className="menu-options">
            {[25, 50, 75, 100].map(percent => (
              <button key={percent} disabled={!max} onClick={() => setAmount(percent === 100 ? max : Math.round(max * percent) / 100)}>
                {percent === 100 ? 'Max' : `${percent}%`}
              </button>
            ))}
          </div>
          {!max && <p className="menu-muted mt-2">{credit && !outflow ? 'Borrowing requires net worth above your card balance.' : `No funds available to ${action.toLowerCase()}.`}</p>}
        </div>
        <div className="play-projection play-inset">
          <p className="play-split">Cash after transfer<strong>{format(cashAfter)}</strong></p>
          <p className="play-split">{credit ? 'New debt' : 'New trust balance'}<strong>{format(credit ? debtAfter : trustAfter)}</strong></p>
          {credit && <p className="play-split">New daily interest<span className="play-danger">{format(getCardInterest(debtAfter))}</span></p>}
        </div>
        <div className="play-controls">
          <button className="arcade-frame menu-secondary" onClick={onClose}>Cancel</button>
          <button className={credit && !outflow ? 'arcade-key arcade-sell' : 'arcade-key'} onClick={confirm} disabled={!value}>
            {action}
          </button>
        </div>
      </div>
    </GameDialog>
  )
}
