'use client'

import { AssetSprite } from './AssetSprite'
import { GameDialog } from './ArcadePanel'
import { getAvailableCash } from '@/lib/game/portfolio'
import { useGame } from '@/hooks/useGame'
import { GIFTS } from '@/lib/game/gifts'
import { formatCompact } from '@/lib/utils/formatMoney'

export function GiftsModal() {
  const showGiftsModal = useGame(state => state.showGiftsModal)
  if (!showGiftsModal) return null
  return <GiftsDialog />
}

function GiftsDialog() {
  const cash = useGame(getAvailableCash)
  const { setShowGiftsModal, wifeSuspicion, wifeSuspicionFrozenUntilDay, day, buyGift } = useGame()

  // Color-coded warnings based on suspicion level
  const getSuspicionColor = (suspicion: number) => {
    if (suspicion >= 80) return 'text-mh-loss-red'
    if (suspicion >= 60) return 'text-yellow-500'
    if (suspicion >= 40) return 'text-yellow-300'
    return 'text-mh-profit-green'
  }

  const getSuspicionLabel = (suspicion: number) => {
    if (suspicion >= 80) return 'CRITICAL'
    if (suspicion >= 60) return 'HIGH'
    if (suspicion >= 40) return 'MODERATE'
    return 'LOW'
  }

  return (
    <GameDialog art="luxury" title="Gifts" onClose={() => setShowGiftsModal(false)}>
      <div className="menu-stack">
        <div className="play-inset text-center">
          <div className="play-asset"><AssetSprite id="gift" /><span className="menu-label">Wife suspicion</span></div>
          <div className={`play-headline ${getSuspicionColor(wifeSuspicion)}`}>{wifeSuspicion.toFixed(0)}% · {getSuspicionLabel(wifeSuspicion)}</div>
          <p>{wifeSuspicion >= 90 ? 'Divorce imminent! Buy gifts now.' : 'Buy gifts to reduce suspicion.'}</p>
          {wifeSuspicionFrozenUntilDay != null && wifeSuspicionFrozenUntilDay >= day && (
            <p className="text-mh-accent-blue">Heat frozen until day {wifeSuspicionFrozenUntilDay}</p>
          )}
        </div>
        <p className="menu-muted">{formatCompact(cash)} available</p>
        {GIFTS.map(gift => (
          <button
            key={gift.id}
            className="arcade-frame play-choice"
            disabled={cash < gift.cost}
            onClick={() => buyGift(gift.id)}
          >
            <strong>Buy {gift.name} · {formatCompact(gift.cost)}</strong>
            <span className="text-mh-profit-green">−{gift.heatReduction}% heat{gift.freezeDays ? ` · ${gift.freezeDays}d freeze` : ''}</span>
            <p>{gift.description}</p>
          </button>
        ))}
      </div>
    </GameDialog>
  )
}
