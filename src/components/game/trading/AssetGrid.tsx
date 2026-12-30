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
  const [activeTab, setActiveTab] = useState<TabType>('stocks')

  useEffect(() => {
    if (pendingLifestyleAssetId) {
      const asset = LIFESTYLE_ASSETS.find(a => a.id === pendingLifestyleAssetId)
      if (asset?.category === 'property') {
        setActiveTab('properties')
      } else if (asset?.category === 'private_equity') {
        setActiveTab('private_equity')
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
            onClick={() => setActiveTab(id)}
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
