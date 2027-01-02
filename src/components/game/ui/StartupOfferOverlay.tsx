'use client'

import { useState } from 'react'
import { DealDialog } from './DealDialog'
import { formatBalance, formatCompact } from '@/lib/utils/formatMoney'
import { liquidationOptions } from '@/lib/game/liquidation'
import { getAvailableCash } from '@/lib/game/portfolio'
import { roundMoney } from '@/lib/game/trades'
import { useGame } from '@/hooks/useGame'
import type { Startup } from '@/lib/game/types'

function getRiskProfile(startup: Startup, hasPrivateJet: boolean): { failRate: number; maxMultiplier: number } {
  const failOutcome = startup.outcomes.find(o => o.multiplier === 0)
  const failRate = failOutcome ? Math.round(failOutcome.probability * 100) : 0
  const maxMultiplier = Math.max(...startup.outcomes.map(o => o.multiplier))
  return { failRate: Math.max(0, failRate - (hasPrivateJet ? 10 : 0)), maxMultiplier }
}

export function StartupOfferOverlay() {
  const game = useGame()
  const { pendingStartupOffer, cash: totalCash, investInStartup, dismissStartupOffer, liquidateForStartup, ownedLuxury } = game
  const [confirmingAmount, setConfirmingAmount] = useState<number | null>(null)

  if (!pendingStartupOffer) return null

  const { name, tagline, category, tier, duration, hotTake, pitch, founder, founderTitle, traction } = pendingStartupOffer
  const { failRate, maxMultiplier } = getRiskProfile(pendingStartupOffer, ownedLuxury.includes('private_jet'))

  const amounts = tier === 'angel' ? [10000, 20000, 50000] : [100000, 200000, 500000]
  const cash = getAvailableCash(game)
  const cashLabel = cash < totalCash ? 'Available' : 'Cash'
  const voluntaryProceeds = liquidationOptions(game, true).reduce(
    (sum, item) => sum + (item.type === 'trading' ? item.currentValue : roundMoney(item.currentValue + (item.collateral ?? 0))),
    0,
  )
  const maxInvestable = roundMoney(cash + voluntaryProceeds)

  const handleInvest = (amount: number) => {
    if (amount <= cash) {
      investInStartup(amount)
    } else if (maxInvestable >= amount) {
      setConfirmingAmount(amount)
    }
  }

  const handleConfirmLiquidate = () => {
    if (confirmingAmount) {
      liquidateForStartup(confirmingAmount)
      setConfirmingAmount(null)
    }
  }

  const title = tier === 'angel' ? 'Angel deal' : 'VC round'
  return (
    <DealDialog
      art="startup"
      title={`${title} · ${category}`}
      headline={name}
      metrics={
        <>
          <div><dt>Failure risk</dt><dd className="play-danger">{failRate}%</dd></div>
          <div><dt>Max return</dt><dd className="play-positive">{maxMultiplier}×</dd></div>
          <div><dt>Days</dt><dd>{duration[0]}–{duration[1]}</dd></div>
        </>
      }
      actions={confirmingAmount !== null ? (
        <>
          <button className="arcade-key" onClick={handleConfirmLiquidate}>Choose assets to sell</button>
          <button className="arcade-frame menu-secondary" onClick={() => setConfirmingAmount(null)}>Back</button>
        </>
      ) : (
        <>
          <p className="play-split deal-cash">Invest <span>{cashLabel} {formatBalance(cash)}</span></p>
          <div className="deal-amounts" role="group" aria-label="Invest">
            {amounts.map(amount => (
              <button
                key={amount}
                className="arcade-key"
                onClick={() => handleInvest(amount)}
                disabled={amount > cash && amount > maxInvestable}
              >
                {formatCompact(amount)}
                {amount > cash && amount <= maxInvestable && <small>Sell &amp; invest</small>}
              </button>
            ))}
          </div>
          <button className="arcade-frame menu-secondary" onClick={dismissStartupOffer}>Pass</button>
        </>
      )}
    >
      {confirmingAmount !== null ? (
        <div className="play-projection">
          <p className="play-split">Investment<strong>{formatBalance(confirmingAmount)}</strong></p>
          <p className="play-split">{cashLabel}<strong>{formatBalance(cash)}</strong></p>
          <p className="play-split">Need to sell<strong className="play-danger">{formatBalance(confirmingAmount - cash)}</strong></p>
        </div>
      ) : (
        <div className="deal-pitch">
          <h3 className="play-headline">“{hotTake || tagline}”</h3>
          {pitch && <p>{pitch}</p>}
          {founder && <p className="deal-founder"><strong>{founder}</strong>{founderTitle && ` · ${founderTitle}`}</p>}
          {traction && (
            <p className="deal-traction">
              <svg aria-hidden="true" width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
                <path d="M0 9h4v5H0zM6 5h4v9H6zM12 0h4v14h-4z" />
              </svg>
              {traction}
            </p>
          )}
        </div>
      )}
    </DealDialog>
  )
}
