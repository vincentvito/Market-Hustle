'use client'

import { useEffect, useState } from 'react'
import { useGame } from '@/hooks/useGame'
import { LUXURY_ASSETS } from '@/lib/game/lifestyleAssets'
import { GameDialog } from './ArcadePanel'
import { AssetSprite } from './AssetSprite'
import type { LuxuryAsset } from '@/lib/game/types'

function formatPrice(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}M`
  }
  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}K`
  }
  return `$${value.toFixed(0)}`
}

export function ActionsTabBuy() {
  const { cash, ownedLuxury, buyLuxuryAsset, sellLuxuryAsset, selectedTheme, setShowGiftsModal, wifeSuspicion, pendingLuxuryAssetId, setPendingLuxuryAsset } = useGame()
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'
  const [sellConfirmAsset, setSellConfirmAsset] = useState<LuxuryAsset | null>(() => {
    if (pendingLuxuryAssetId && ownedLuxury.includes(pendingLuxuryAssetId)) {
      return LUXURY_ASSETS.find(a => a.id === pendingLuxuryAssetId) ?? null
    }
    return null
  })

  useEffect(() => {
    if (pendingLuxuryAssetId) {
      setPendingLuxuryAsset(null)
    }
  }, [pendingLuxuryAssetId, setPendingLuxuryAsset])

  const handleClick = (asset: LuxuryAsset) => {
    const isOwned = ownedLuxury.includes(asset.id)
    if (isOwned) {
      setSellConfirmAsset(asset)
    } else if (cash >= asset.basePrice) {
      buyLuxuryAsset(asset.id)
    }
  }

  const handleSell = (asset: LuxuryAsset) => {
    sellLuxuryAsset(asset.id)
    setSellConfirmAsset(null)
  }

  return (
    <div className={`flex-1 overflow-auto ${isModern3 ? 'p-2 space-y-2' : ''}`}>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setShowGiftsModal(true)}
        className="w-full p-3 text-left transition-colors border-b border-mh-border bg-[#131d2c] hover:bg-[#1a283d] flex items-center justify-between gap-3"
      >
        <div>
          <div className="text-sm font-bold text-mh-text-bright">Buy a Gift</div>
          <div className="text-xs text-mh-text-dim">Lower spouse suspicion ({Math.round(wifeSuspicion)}%) to reduce divorce risk</div>
        </div>
        <span className="text-xs font-bold text-mh-accent-blue shrink-0">OPEN →</span>
      </button>
      {LUXURY_ASSETS.map(asset => {
        const isOwned = ownedLuxury.includes(asset.id)
        const canAfford = cash >= asset.basePrice

        return (
          <button
            key={asset.id}
            onClick={() => handleClick(asset)}
            disabled={!isOwned && !canAfford}
            className={`w-full p-3 text-left transition-colors ${
              isModern3
                ? `rounded-lg bg-[#0f1419] ${isOwned ? 'border border-[#ffd700]/30' : ''}`
                : `border-b border-mh-border ${
                    isOwned
                      ? 'bg-[#1a1500] hover:bg-[#221c00]'
                      : 'bg-mh-bg hover:bg-[#111920]'
                  }`
            } ${!canAfford && !isOwned ? 'opacity-75 cursor-not-allowed border border-mh-loss-red/20' : ''}`}
            style={isModern3 ? {
              boxShadow: isOwned
                ? '0 2px 8px rgba(255, 215, 0, 0.15)'
                : '0 2px 6px rgba(0, 0, 0, 0.2)'
            } : undefined}
          >
            <div className="flex items-start gap-3">
              <AssetSprite id={asset.id} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-mh-text-bright truncate">
                    {asset.name}
                  </span>
                  {isOwned && (
                    <span className="text-xs text-[#ffd700] font-bold">OWNED</span>
                  )}
                </div>
                <div className="text-xs text-mh-text-dim mt-0.5 line-clamp-1">
                  {asset.description}
                </div>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="text-sm font-bold text-mh-text-main">
                    {formatPrice(asset.basePrice)}
                  </span>
                  {asset.dailyCost > 0 && (
                    <span className="text-xs font-bold text-mh-loss-red">
                      -{formatPrice(asset.dailyCost)}/day
                    </span>
                  )}
                  {asset.dailyCost < 0 && (
                    <span className="text-xs font-bold text-mh-profit-green">
                      +{formatPrice(Math.abs(asset.dailyCost))}/day
                    </span>
                  )}
                  {asset.dailyCost === 0 && (
                    <span className="text-xs font-bold text-mh-profit-green">
                      No upkeep
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-amber-400 mt-1">
                  {asset.passiveBenefit}
                </div>
                {!canAfford && !isOwned && (
                  <div className="text-[10px] text-mh-loss-red mt-1">
                    Need {formatPrice(asset.basePrice - cash)} more
                  </div>
                )}
                {isOwned && (
                  <div className="text-[10px] text-mh-text-dim mt-1">
                    Tap to sell for {formatPrice(Math.floor(asset.basePrice * 0.80))}
                  </div>
                )}
              </div>
            </div>
          </button>
        )
      })}

      {sellConfirmAsset && (() => {
        const sellPrice = Math.floor(sellConfirmAsset.basePrice * 0.80)
        const loss = sellConfirmAsset.basePrice - sellPrice

        return (
          <GameDialog title="Sell luxury" art="luxury" className="play-catalog" onClose={() => setSellConfirmAsset(null)}>
            <div className="play-item flex items-start gap-3 mb-4">
              <div className="text-3xl"><AssetSprite id={sellConfirmAsset.id} /></div>
              <div className="flex-1">
                <div className="text-lg font-bold text-mh-text-bright">
                  Sell {sellConfirmAsset.name}?
                </div>
                <div className="text-sm text-mh-text-dim mt-1">
                  {sellConfirmAsset.description}
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-lg font-bold text-mh-text-main">
                    {formatPrice(sellPrice)}
                  </span>
                  <span className="text-sm font-bold text-mh-loss-red">
                    -{formatPrice(loss)} (-20% depreciation)
                  </span>
                </div>
                <div className="text-xs text-mh-text-dim mt-1">
                  Original price: {formatPrice(sellConfirmAsset.basePrice)}
                </div>
              </div>
            </div>

            <div className="play-controls">
              <button
                onClick={() => setSellConfirmAsset(null)}
                className="arcade-frame menu-secondary"
              >
                CANCEL
              </button>
              <button
                onClick={() => handleSell(sellConfirmAsset)}
                className="arcade-key arcade-sell"
              >
                SELL
              </button>
            </div>
          </GameDialog>
        )
      })()}
    </div>
  )
}
