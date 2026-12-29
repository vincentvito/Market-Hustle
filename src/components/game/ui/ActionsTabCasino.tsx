'use client'

import { useState } from 'react'
import { AssetSprite } from './AssetSprite'
import { useGame } from '@/hooks/useGame'
import { CasinoRoulette } from '../casino/CasinoRoulette'
import { CasinoBlackjack } from '../casino/CasinoBlackjack'

type CasinoScreen = 'lobby' | 'roulette' | 'blackjack'

export function ActionsTabCasino() {
  const { ownedLifestyle, cash } = useGame()
  const ownsCasino = ownedLifestyle.some(item => item.assetId === 'pe_vegas_casino')
  const [screen, setScreen] = useState<CasinoScreen>('lobby')

  if (!ownsCasino) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <AssetSprite id="pe_vegas_casino" />
        <div className="text-mh-text-dim text-sm font-bold mb-1">CASINO LOCKED</div>
        <div className="text-mh-text-dim text-sm">
          Purchase the Las Vegas Casino ($1B) to unlock gambling.
        </div>
      </div>
    )
  }

  if (screen === 'lobby') {
    return (
      <div className="menu-stack">
        <p className="menu-muted">${Math.floor(cash).toLocaleString('en-US')} available</p>
        <button className="arcade-frame play-choice" onClick={() => setScreen('roulette')}>
          <strong>Roulette</strong>
          Bet on red, black, or zero. European odds.
        </button>
        <button className="arcade-frame play-choice" onClick={() => setScreen('blackjack')}>
          <strong>Blackjack</strong>
          Beat the dealer to 21. Double down if you dare.
        </button>
      </div>
    )
  }

  if (screen === 'roulette') {
    return <CasinoRoulette onBack={() => setScreen('lobby')} />
  }

  if (screen === 'blackjack') {
    return <CasinoBlackjack onBack={() => setScreen('lobby')} />
  }

  return null
}
