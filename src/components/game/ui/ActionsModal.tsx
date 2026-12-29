'use client'

import { useGame } from '@/hooks/useGame'
import { GameDialog } from './ArcadePanel'
import { ActionsTabLeverage } from './ActionsTabLeverage'
import { ActionsTabBuy } from './ActionsTabBuy'
import { ActionsTabCasino } from './ActionsTabCasino'

const TABS = [
  { id: 'leverage', label: 'Leverage', art: 'deal', Content: ActionsTabLeverage },
  { id: 'buy', label: 'Buy', art: 'luxury', Content: ActionsTabBuy },
  { id: 'casino', label: 'Casino', art: 'casino', Content: ActionsTabCasino },
] as const

export function ActionsModal() {
  const { showActionsModal, activeActionsTab, setShowActionsModal, setActiveActionsTab } = useGame()
  if (!showActionsModal) return null
  const { art, Content } = TABS.find(tab => tab.id === activeActionsTab) ?? TABS[0]

  return (
    <GameDialog art={art} title="Actions" className="play-actions" onClose={() => setShowActionsModal(false)}>
      <div className="menu-options menu-tabs" role="group" aria-label="Actions">
        {TABS.map(tab => (
          <button key={tab.id} aria-pressed={tab.id === activeActionsTab} onClick={() => setActiveActionsTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div className="play-tab" key={activeActionsTab}>
        <Content />
      </div>
    </GameDialog>
  )
}
