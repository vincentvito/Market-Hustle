'use client'

import { useShallow } from 'zustand/react/shallow'
import { useGame } from '@/hooks/useGame'
import { useRoom } from '@/hooks/useRoom'
import { formatCompact, formatNetWorth } from '@/lib/utils/formatMoney'

export function Header() {
  const { day, gameDuration, getNetWorth, previousDayNetWorth, selectedTheme, setShowPortfolio } = useGame(
    useShallow(state => ({
      day: state.day,
      gameDuration: state.gameDuration,
      getNetWorth: state.getNetWorth,
      previousDayNetWorth: state.previousDayNetWorth,
      selectedTheme: state.selectedTheme,
      setShowPortfolio: state.setShowPortfolio,
    }))
  )
  const roomCode = useRoom(state => state.roomCode)
  const netWorth = getNetWorth()
  const { text: netWorthText, sizeClass: netWorthSize } = formatNetWorth(netWorth)
  const dailyChange = previousDayNetWorth !== null
    ? Math.round((netWorth - previousDayNetWorth) * 100) / 100 || 0
    : null
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'
  const isBloomberg = selectedTheme === 'bloomberg'

  const getNetWorthStyle = (): React.CSSProperties => {
    if (isModern3 && netWorth > 0) {
      return { textShadow: '0 0 20px rgba(0, 212, 170, 0.4)' }
    }
    return {}
  }

  const getBloombergNetWorthStyle = (): React.CSSProperties => {
    if (!isBloomberg || netWorth === 0) return {}
    return {
      backgroundColor: netWorth > 0 ? '#003300' : '#330000',
      color: netWorth > 0 ? '#00cc00' : '#ff3333',
      padding: '2px 8px',
    }
  }

  return (
    <div
      className={`px-4 pt-4 pb-1 md:px-6 md:pt-5 lg:pb-5 md:pb-2 flex justify-between items-start ${
        isBloomberg ? 'border-b border-[#333333]' : isModern3 ? '' : 'border-b border-mh-border'
      }`}
      style={isModern3 ? { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)' } : undefined}
    >
      <div id="tutorial-day-counter">
        <div className={`text-xs ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>DAY</div>
        <div className={`text-3xl md:text-4xl lg:text-5xl font-bold ${isBloomberg ? 'text-[#ff8c00]' : 'text-mh-text-bright glow-text'}`}>
          {day}<span className={`text-base ${isBloomberg ? 'text-[#8b6914]' : 'text-mh-text-dim'}`}>/{gameDuration}</span>
        </div>
      </div>

      {roomCode && (
        <div className="text-center">
          <div className={`text-[10px] ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>ROOM</div>
          <div className={`text-sm font-mono tracking-wider ${isBloomberg ? 'text-[#ff8c00]' : 'text-mh-accent-blue'}`}>
            {roomCode}
          </div>
        </div>
      )}

      <button
        type="button"
        id="tutorial-net-worth"
        aria-haspopup="dialog"
        className="text-right cursor-pointer bg-transparent border-0 p-0"
        onClick={() => setShowPortfolio(true)}
      >
        <span className={`block text-xs ${isBloomberg ? 'text-white font-bold' : 'text-mh-text-dim'}`}>NET WORTH</span>
        <span
          className={`block ${netWorthSize} font-bold ${
            isBloomberg ? '' : netWorth === 0 ? 'text-mh-text-bright' : netWorth > 0 ? 'text-mh-profit-green glow-green' : 'text-mh-loss-red glow-red'
          }`}
          style={isBloomberg ? getBloombergNetWorthStyle() : getNetWorthStyle()}
        >
          {netWorthText}
        </span>
        {dailyChange !== null && (
          <span
            className={`block text-[11px] font-bold ${
              dailyChange > 0 ? 'text-mh-profit-green' : dailyChange < 0 ? 'text-mh-loss-red' : 'text-mh-text-dim'
            }`}
          >
            TODAY {dailyChange > 0 ? '+' : ''}{formatCompact(dailyChange)}
          </span>
        )}
      </button>
    </div>
  )
}
