'use client'

import { useState } from 'react'
import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import type { Startup } from '@/lib/game/types'

function formatMoney(amount: number): string {
  if (Math.abs(amount) >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`
  if (Math.abs(amount) >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`
  return `$${Math.round(amount).toLocaleString('en-US')}`
}

function getRiskProfile(startup: Startup, hasPrivateJet: boolean): { failRate: number; maxMultiplier: number } {
  const failOutcome = startup.outcomes.find(o => o.multiplier === 0)
  const failRate = failOutcome ? Math.round(failOutcome.probability * 100) : 0
  const maxMultiplier = Math.max(...startup.outcomes.map(o => o.multiplier))
  return { failRate: Math.max(0, failRate - (hasPrivateJet ? 10 : 0)), maxMultiplier }
}

export function StartupOfferOverlay() {
  const { pendingStartupOffer, cash, investInStartup, dismissStartupOffer, liquidateForStartup, getNetWorth, ownedLuxury } = useGame()
  const [confirmingAmount, setConfirmingAmount] = useState<number | null>(null)

  if (!pendingStartupOffer) return null

  const { name, tagline, category, tier, duration, hotTake, pitch, founder, founderTitle, traction } = pendingStartupOffer
  const { failRate, maxMultiplier } = getRiskProfile(pendingStartupOffer, ownedLuxury.includes('private_jet'))

  const amounts = tier === 'angel' ? [10000, 20000, 50000] : [100000, 200000, 500000]
  const netWorth = getNetWorth()

  const handleInvest = (amount: number) => {
    if (amount <= cash) {
      investInStartup(amount)
    } else if (netWorth >= amount) {
      setConfirmingAmount(amount)
    }
  }

  const handleConfirmLiquidate = () => {
    if (confirmingAmount) {
      liquidateForStartup(confirmingAmount)
      setConfirmingAmount(null)
    }
  }

  return (
    <GameDialog art="startup" title={tier === 'angel' ? 'Angel deal' : 'VC round'}>
      <div className="menu-stack">
        <div>
          <h3 className="play-headline">{name}</h3>
          <p className="menu-lead">“{hotTake || tagline}”</p>
        </div>
        {confirmingAmount !== null ? (
          <>
            <div className="play-projection play-inset">
              <p className="play-split">Investment<strong>{formatMoney(confirmingAmount)}</strong></p>
              <p className="play-split">Cash<strong>{formatMoney(cash)}</strong></p>
              <p className="play-split">Need to sell<strong>{formatMoney(confirmingAmount - cash)}</strong></p>
            </div>
            <button className="arcade-key" onClick={handleConfirmLiquidate}>Choose assets to sell</button>
            <button className="menu-link" onClick={() => setConfirmingAmount(null)}>Back</button>
          </>
        ) : (
          <>
            <div className="play-inset play-projection">
              <h4 className="menu-label">{category} · The pitch</h4>
              {pitch && <p>{pitch}</p>}
              {founder && <p className="text-mh-news">{founder}{founderTitle && ` · ${founderTitle}`}</p>}
              {traction && <p className="text-mh-accent-blue">{traction}</p>}
            </div>
            <div className="play-metrics">
              <div><span>Failure risk</span><strong className="play-danger">{failRate}%</strong></div>
              <div><span>Max return</span><strong>{maxMultiplier}×</strong></div>
              <div><span>Days</span><strong>{duration[0]}–{duration[1]}</strong></div>
            </div>
            <div>
              <p className="play-split mb-2"><span className="menu-label">Invest</span><span>Cash ${cash.toLocaleString('en-US')}</span></p>
              <div className="menu-options">
                {amounts.map(amount => (
                  <button
                    key={amount}
                    onClick={() => handleInvest(amount)}
                    disabled={amount > cash && amount > netWorth}
                  >
                    {formatMoney(amount)}
                    {amount > cash && amount <= netWorth && <small>Sell &amp; invest</small>}
                  </button>
                ))}
              </div>
            </div>
            <button className="arcade-frame menu-secondary" onClick={dismissStartupOffer}>Pass</button>
          </>
        )}
      </div>
    </GameDialog>
  )
}
