'use client'

import { useGame } from '@/hooks/useGame'
import { formatCompact } from '@/lib/utils/formatMoney'

interface StatsBarProps {
  onDebtClick?: () => void
}

export function StatsBar({ onDebtClick }: StatsBarProps) {
  const {
    cash,
    creditCardDebt,
    getPortfolioValue,
    setShowPortfolio,
    selectedTheme,
  } = useGame()
  const portfolioValue = getPortfolioValue()
  const isBloomberg = selectedTheme === 'bloomberg'
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'

  return (
      <div className={`mx-3 md:mx-4 mt-0.5 md:mt-1 ${isModern3 ? 'mb-3' : 'mb-5'} space-y-2`}>
        <div className="flex items-center justify-between">
          <div id="tutorial-cash">
            <div className={`text-xs ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>CASH</div>
            <div className={`text-lg md:text-xl lg:text-2xl font-bold text-mh-text-bright ${isBloomberg ? 'text-white' : 'glow-text'}`}>
              {formatCompact(cash)}
            </div>
          </div>
          {creditCardDebt > 0 && (
            <div
              id="tutorial-debt"
              onClick={onDebtClick}
              className={onDebtClick ? 'cursor-pointer hover:opacity-80' : ''}
            >
              <div className={`text-xs ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>DEBT</div>
              <div className="text-lg md:text-xl lg:text-2xl font-bold text-mh-loss-red glow-red">
                {formatCompact(creditCardDebt)}
              </div>
            </div>
          )}
          <button type="button" aria-haspopup="dialog" className="text-right" onClick={() => setShowPortfolio(true)}>
            <span className={`block text-xs ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>PORTFOLIO</span>
            <span className={`block text-lg md:text-xl lg:text-2xl font-bold text-mh-text-bright ${isBloomberg ? 'text-white' : 'glow-text'}`}>
              {formatCompact(portfolioValue)}
            </span>
          </button>
        </div>

      </div>
  )
}
