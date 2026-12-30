'use client'

import { DealDialog } from './DealDialog'
import { useGame } from '@/hooks/useGame'
import { formatBalance, formatCompact } from '@/lib/utils/formatMoney'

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

  const {
    startupName,
    investedAmount,
    returnAmount,
    multiplier,
    profitLoss,
    profitLossPct,
    isProfit,
    headline,
  } = activeCelebration

  return (
    <DealDialog
      art={isProfit ? 'portfolio' : 'startup'}
      title={getTitle(multiplier)}
      headline={formatBalance(profitLoss, true)}
      loss={!isProfit}
      metrics={
        <>
          <div><dt>Invested</dt><dd>{formatCompact(investedAmount)}</dd></div>
          <div><dt>Payout</dt><dd>{formatCompact(returnAmount)}</dd></div>
          <div>
            <dt>Return</dt>
            <dd className={isProfit ? 'play-positive' : 'play-danger'}>{multiplier.toFixed(1)}×</dd>
          </div>
        </>
      }
      actions={<button className="arcade-key" onClick={dismissCelebration}>{isProfit ? 'Collect winnings' : 'Continue'}</button>}
    >
      <h3 className="play-headline">
        {startupName}{' '}
        <span className="arcade-change" data-sign={Math.sign(profitLoss)}>
          {profitLossPct >= 0 ? '+' : ''}{profitLossPct.toLocaleString('en-US', { maximumFractionDigits: 0 })}%
        </span>
      </h3>
      <p className="menu-lead">{headline}</p>
    </DealDialog>
  )
}
