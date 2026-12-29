'use client'

import { useState, useEffect } from 'react'
import { ASSETS } from '@/lib/game/assets'
import { LIFESTYLE_ASSETS } from '@/lib/game/lifestyleAssets'
import { useGame } from '@/hooks/useGame'
import { ArcadeMarket } from './ArcadeMarket'
import { AssetCell } from './AssetCell'
import { AssetListView } from './AssetListView'
import { LifestyleCatalog } from './LifestyleCatalog'

type TabType = 'stocks' | 'properties' | 'private_equity'

export function AssetGrid() {
  const { selectAsset, selectedTheme, pendingLifestyleAssetId, pendingLuxuryAssetId } = useGame()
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
    if (pendingLuxuryAssetId) {
      setActiveTab('properties')
    }
  }, [pendingLifestyleAssetId, pendingLuxuryAssetId])
  const isArcade = selectedTheme === 'arcade'
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'
  const isModern3List = selectedTheme === 'modern3list'
  const isRetro2 = selectedTheme === 'retro2'
  const isBloomberg = selectedTheme === 'bloomberg'

  const getTabWrapperClass = () => {
    if (isArcade) return 'arcade-tabs'
    if (isBloomberg) return 'flex border-b-2 border-[#ff8c00] bg-black'
    if (isModern3) return 'flex p-1 bg-[#0f1419] rounded mt-0 mb-0 mx-2'
    return 'flex border-b border-mh-border'
  }

  const getTabClass = (isActive: boolean) => {
    if (isArcade) return isActive ? 'is-active' : ''
    const base = 'flex-1 py-2 md:py-2.5 text-[13px] md:text-sm font-bold transition-colors'

    if (isBloomberg) {
      return `${base} font-mono tracking-wider ${
        isActive
          ? 'text-[#ffcc00] bg-[#1a1000] border-b-2 border-[#ff8c00]'
          : 'text-[#ff8c00] hover:text-[#ffcc00] bg-black'
      }`
    }

    if (isModern3) {
      return `${base} rounded ${
        isActive
          ? 'text-[#0a0e14] bg-[#00d4aa] font-semibold'
          : 'text-[#4a5568] hover:text-mh-text-bright bg-transparent'
      }`
    }

    return `${base} font-mono ${
      isActive
        ? 'text-mh-accent-blue border-b-2 border-mh-accent-blue bg-[#0d1a24]'
        : 'text-[#4a5568] hover:text-mh-text-bright bg-mh-bg'
    }`
  }

  const tabs: { id: TabType; label: string }[] = [
    { id: 'stocks', label: 'STOCKS' },
    { id: 'properties', label: 'PROPERTIES' },
    { id: 'private_equity', label: 'PRIVATE EQUITY' },
  ]

  return (
    <div id="tutorial-asset-grid" className="flex flex-col flex-1 min-h-0">
      <div className={getTabWrapperClass()}>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            aria-pressed={activeTab === id}
            className={getTabClass(activeTab === id)}
          >
            {label}
            {isArcade && id === 'stocks' && <span className="arcade-count"> ({ASSETS.length})</span>}
          </button>
        ))}
      </div>

      {activeTab === 'stocks' ? (
        isArcade ? (
          <ArcadeMarket />
        ) : isModern3List ? (
          <AssetListView />
        ) : (
          <>
            <div className={`flex-1 min-h-0 lg:hidden overflow-auto grid grid-cols-3 ${
              isBloomberg
                ? 'gap-px bg-[#333333]'
                : isRetro2
                  ? 'gap-1.5 p-1.5 bg-mh-bg'
                  : isModern3
                    ? 'gap-1.5 p-1.5 bg-mh-bg'
                    : 'gap-px bg-mh-border'
            }`}>
              {ASSETS.map((asset, index) => (
                <AssetCell
                  key={asset.id}
                  asset={asset}
                  onSelect={selectAsset}
                  id={index === 0 ? 'tutorial-price-movement' : undefined}
                  priceId={index === 0 ? 'tutorial-price-section' : undefined}
                />
              ))}
            </div>
            <div className={`hidden lg:flex flex-1 min-h-0 overflow-auto ${
              isBloomberg
                ? 'bg-[#333333]'
                : isRetro2
                  ? 'bg-mh-bg'
                  : isModern3
                    ? 'bg-mh-bg'
                    : 'bg-mh-border'
            }`}>
              <div className={`grid lg:grid-cols-4 gap-2 p-2 w-full`}>
                {ASSETS.map((asset, index) => (
                  <AssetCell
                    key={asset.id}
                    asset={asset}
                    onSelect={selectAsset}
                    id={index === 0 ? 'tutorial-price-movement' : undefined}
                    priceId={index === 0 ? 'tutorial-price-section' : undefined}
                  />
                ))}
              </div>
            </div>
          </>
        )
      ) : activeTab === 'properties' ? (
        <LifestyleCatalog filterCategory="property" />
      ) : (
        <LifestyleCatalog filterCategory="private_equity" />
      )}
    </div>
  )
}
