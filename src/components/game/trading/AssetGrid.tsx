'use client'

import { useState, useEffect } from 'react'
import { ASSETS } from '@/lib/game/assets'
import { LIFESTYLE_ASSETS } from '@/lib/game/lifestyleAssets'
import { useGame } from '@/hooks/useGame'
import { ArcadeMarket } from './ArcadeMarket'
import { LifestyleCatalog } from './LifestyleCatalog'

type TabType = 'stocks' | 'properties' | 'private_equity'

export function AssetGrid() {
  const pendingLifestyleAssetId = useGame(state => state.pendingLifestyleAssetId)
  const [selectedTab, setSelectedTab] = useState<TabType>('stocks')
  // The walkthrough needs a live stock quote. Restore the player's tab when it ends.
  const showTutorial = useGame(state => state.showTutorial)
  const activeTab = showTutorial ? 'stocks' : selectedTab

  useEffect(() => {
    if (pendingLifestyleAssetId) {
      const asset = LIFESTYLE_ASSETS.find(a => a.id === pendingLifestyleAssetId)
      if (asset?.category === 'property') {
        setSelectedTab('properties')
      } else if (asset?.category === 'private_equity') {
        setSelectedTab('private_equity')
      }
    }
  }, [pendingLifestyleAssetId])

  const tabs: { id: TabType; label: string }[] = [
    { id: 'stocks', label: 'STOCKS' },
    { id: 'properties', label: 'PROPERTIES' },
    { id: 'private_equity', label: 'PRIVATE EQUITY' },
  ]

  return (
    <div id="tutorial-asset-grid" className="flex flex-col flex-1 min-h-0">
      <div className="arcade-tabs">
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setSelectedTab(id)}
            aria-pressed={activeTab === id}
            className={activeTab === id ? 'is-active' : ''}
          >
            {label}
            {id === 'stocks' && <span className="arcade-count"> ({ASSETS.length})</span>}
          </button>
        ))}
      </div>

      {activeTab === 'stocks' ? (
        <ArcadeMarket />
      ) : activeTab === 'properties' ? (
        <LifestyleCatalog filterCategory="property" />
      ) : (
        <LifestyleCatalog filterCategory="private_equity" />
      )}
    </div>
  )
}
