'use client'

import { useState } from 'react'
import { useGame } from '@/hooks/useGame'
import type { GameDuration } from '@/lib/game/types'
import { ArcadeDialog } from './ArcadePanel'

const lengths = [
  [30, 'Standard'],
  [45, 'Extended'],
  [60, 'Marathon'],
] as const

interface GameLengthOptionsProps {
  value: GameDuration
  onChange: (days: GameDuration) => void
  showProLabels?: boolean
}

export function GameLengthOptions({ value, onChange, showProLabels }: GameLengthOptionsProps) {
  return (
    <div className="menu-options" role="group" aria-label="Game length">
      {lengths.map(([days, label]) => (
        <button key={days} aria-pressed={value === days} onClick={() => onChange(days)}>
          {days} days
          <small>{label}{days > 30 && showProLabels ? ' · Pro' : ''}</small>
        </button>
      ))}
    </div>
  )
}

interface GameLengthDialogProps {
  savedDay?: number
  onStart: (days: GameDuration) => void
  onClose: () => void
}

export function GameLengthDialog({ savedDay, onStart, onClose }: GameLengthDialogProps) {
  const defaultLength = useGame(state => state.selectedDuration)
  const [days, setDays] = useState(defaultLength)

  return (
    <ArcadeDialog title="Choose game length" art="pro" className="game-length" onClose={onClose}>
      <div className="menu-stack">
        <GameLengthOptions value={days} onChange={setDays} />
        {savedDay && (
          <p className="menu-lead">Starting a new game will replace your saved game on day {savedDay}.</p>
        )}
        <footer className="menu-stack">
          <button className="arcade-key" onClick={() => onStart(days)}>
            {savedDay ? 'Start new game' : 'Start game'}
          </button>
          {savedDay && <button className="menu-link" onClick={onClose}>Keep saved game</button>}
        </footer>
      </div>
    </ArcadeDialog>
  )
}
