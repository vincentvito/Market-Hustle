'use client'

import { useEffect } from 'react'
import { formatNetWorth } from '@/lib/utils/formatMoney'
import { getLossEnding } from '@/lib/game/endGameMessages'
import { useRoom } from '@/hooks/useRoom'
import { useAuth } from '@/contexts/AuthContext'

function formatRankLabel(rank: number): string {
  if (rank === 1) return '1st'
  if (rank === 2) return '2nd'
  if (rank === 3) return '3rd'
  return `${rank}th`
}

export function RoomLeaderboard() {
  const { user } = useAuth()
  const results = useRoom(state => state.results)
  const roomCode = useRoom(state => state.roomCode)
  const fetchResults = useRoom(state => state.fetchResults)

  const allRanked = results.length > 0 && results.every(r => r.rank !== null)

  useEffect(() => {
    fetchResults()
    if (allRanked) return

    const interval = setInterval(() => {
      fetchResults()
    }, 8_000)

    return () => clearInterval(interval)
  }, [fetchResults, allRanked])

  if (results.length === 0) return <p className="menu-muted" role="status">Waiting for final standings…</p>

  const sorted = [...results].sort((a, b) => (a.rank ?? 99) - (b.rank ?? 99))

  return (
    <div className="play-standings">
      <div className="text-mh-text-dim text-xs font-mono tracking-widest mb-1 text-center">
        ROOM {roomCode}
      </div>
      <div className="text-mh-text-bright text-lg font-mono mb-4 text-center">
        FINAL STANDINGS
      </div>

      <div className="border border-mh-border overflow-hidden">
        {sorted.map((result) => {
          const isYou = result.userId === user?.id
          const rank = result.rank ?? 0
          const isTop3 = rank > 0 && rank <= 3
          const ending = getLossEnding(result.outcome, result.finalNetWorth)

          return (
            <div
              key={result.userId}
              className={`flex items-center px-4 py-3 border-b border-mh-border last:border-b-0 ${
                isYou ? 'bg-mh-accent-blue/10' : isTop3 ? 'bg-mh-profit-green/5' : ''
              }`}
            >
              <span className={`w-12 font-mono text-sm ${
                rank === 1 ? 'text-mh-profit-green font-bold' :
                rank === 2 ? 'text-mh-accent-blue' :
                rank === 3 ? 'text-yellow-500' :
                'text-mh-text-dim'
              }`}>
                {rank ? formatRankLabel(rank) : '–'}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-mh-text-main text-sm truncate">
                  {result.username}
                  {isYou && <span className="text-mh-text-dim ml-1">(you)</span>}
                </div>
                <div className="text-mh-text-dim text-xs">
                  Day {result.daysSurvived} &middot; {(ending?.title ?? result.outcome.replaceAll('_', ' ')).toLowerCase()}
                </div>
              </div>
              <span className={`font-mono text-sm ${
                result.finalNetWorth >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
              }`}>
                {formatNetWorth(result.finalNetWorth).text}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
