'use client'

import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import type { InvestmentResultEvent } from '@/lib/game/types'

function formatMoney(amount: number): string {
  if (Math.abs(amount) >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`
  if (Math.abs(amount) >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`
  if (Math.abs(amount) >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`
  return `$${Math.round(amount).toLocaleString('en-US')}`
}

function getTitle(multiplier: number): string {
  if (multiplier === 0) return 'TOTAL LOSS'
  if (multiplier >= 10) return 'LEGENDARY WIN!'
  if (multiplier >= 5) return 'MASSIVE WIN!'
  if (multiplier >= 2) return 'BIG WIN!'
  if (multiplier >= 1) return 'INVESTMENT CASHED OUT'
  return 'INVESTMENT RESOLVED'
}

export function InvestmentResultOverlay() {
  const { activeCelebration, dismissCelebration } = useGame()

  if (!activeCelebration || activeCelebration.type !== 'investment_result') {
    return null
  }

  const event = activeCelebration as InvestmentResultEvent
  const {
    startupName,
    investedAmount,
    returnAmount,
    multiplier,
    profitLoss,
    profitLossPct,
    isProfit,
    headline,
  } = event

  return (
    <GameDialog art={isProfit ? 'portfolio' : 'startup'} title={getTitle(multiplier)} className={isProfit ? '' : 'play-loss'}>
      <div className="menu-stack text-center">
        <h3 className="play-headline">{startupName}</h3>
        <p className="menu-lead">“{headline}”</p>
        <div className="play-inset">
          <div className={isProfit ? 'play-balance' : 'play-balance play-danger'}>
            {profitLoss < 0 ? '−' : '+'}{formatMoney(Math.abs(profitLoss))}
          </div>
          <span>{profitLossPct >= 0 ? '+' : ''}{profitLossPct.toFixed(0)}% · {multiplier.toFixed(1)}× return</span>
        </div>
        <div className="play-metrics">
          <div><span>Invested</span><strong>{formatMoney(investedAmount)}</strong></div>
          <div><span>Returned</span><strong>{formatMoney(returnAmount)}</strong></div>
        </div>
        <button className="arcade-key" onClick={dismissCelebration}>{isProfit ? 'Collect winnings' : 'Continue'}</button>
      </div>
    </GameDialog>
  )
}
