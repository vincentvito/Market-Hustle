'use client'

import { useState, useEffect, useMemo } from 'react'
import { useGame } from '@/hooks/useGame'
import { PROPERTIES, PRIVATE_EQUITY, LUXURY_ASSETS, RISK_TIER_COLORS, RISK_TIER_LABELS, getPEAbilities, PE_ABILITIES } from '@/lib/game/lifestyleAssets'
import { AssetSprite } from '../ui/AssetSprite'
import { GameDialog } from '../ui/ArcadePanel'
import type { LifestyleAsset, LifestyleCategory, LuxuryAsset, LuxuryAssetId, PEAbilityId } from '@/lib/game/types'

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

function formatReturn(dailyReturn: number): string {
  const pct = (dailyReturn * 100).toFixed(1)
  if (dailyReturn > 0) return `+${pct}%/day`
  return `${pct}%/day`
}

type CategoryId = LifestyleCategory | 'luxury'

const CATEGORIES: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'property', label: 'PROPERTIES', emoji: '🏠' },
  { id: 'private_equity', label: 'PRIVATE EQUITY', emoji: '💼' },
  { id: 'luxury', label: 'LUXURY', emoji: '✨' },
]

interface LifestyleCatalogProps {
  filterCategory?: 'property' | 'private_equity'
}

export function LifestyleCatalog({ filterCategory }: LifestyleCatalogProps = {}) {
  const {
    lifestylePrices,
    ownedLifestyle,
    ownedLuxury,
    cash,
    buyLifestyle,
    sellLifestyle,
    buyLuxuryAsset,
    sellLuxuryAsset,
    selectedTheme,
    executePEAbility,
    canExecutePEAbility,
    getPEAbilityStatus,
    pendingLifestyleAssetId,
    pendingLuxuryAssetId,
    setPendingLifestyleAsset,
    setPendingLuxuryAsset,
  } = useGame()
  const isArcade = selectedTheme === 'arcade'
  const isRetro2 = selectedTheme === 'retro2'
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'

  const [activeCategory, setActiveCategory] = useState<CategoryId>(filterCategory || 'property')
  const [selectedAsset, setSelectedAsset] = useState<LifestyleAsset | null>(null)
  const [sellConfirmAsset, setSellConfirmAsset] = useState<LifestyleAsset | null>(null)
  const [selectedLuxuryAsset, setSelectedLuxuryAsset] = useState<LuxuryAsset | null>(null)
  const [sellConfirmLuxury, setSellConfirmLuxury] = useState<LuxuryAsset | null>(null)
  const [selectedPEAsset, setSelectedPEAsset] = useState<LifestyleAsset | null>(null) // PE bottom sheet
  const [sellConfirmPE, setSellConfirmPE] = useState<LifestyleAsset | null>(null) // PE sell confirmation
  const [backfireTooltip, setBackfireTooltip] = useState<PEAbilityId | null>(null) // Which ability's backfire explanation is shown

  useEffect(() => {
    if (filterCategory) {
      setActiveCategory(filterCategory)
    }
  }, [filterCategory])

  const assets = activeCategory === 'property'
    ? PROPERTIES
    : activeCategory === 'private_equity'
      ? PRIVATE_EQUITY
      : []

  const ownedIds = useMemo(() => new Set(ownedLifestyle.map(o => o.assetId)), [ownedLifestyle])
  const ownedMap = new Map(ownedLifestyle.map(o => [o.assetId, o]))

  useEffect(() => {
    if (pendingLifestyleAssetId) {
      const allAssets = [...PROPERTIES, ...PRIVATE_EQUITY]
      const asset = allAssets.find(a => a.id === pendingLifestyleAssetId)
      if (asset) {
        const isOwned = ownedIds.has(asset.id)
        const isPE = asset.category === 'private_equity'

        setActiveCategory(asset.category)

        if (isPE) {
          isOwned ? setSellConfirmPE(asset) : setSelectedPEAsset(asset)
        } else {
          isOwned ? setSellConfirmAsset(asset) : setSelectedAsset(asset)
        }
      }
      setPendingLifestyleAsset(null)
    }
  }, [pendingLifestyleAssetId, ownedIds, setPendingLifestyleAsset])

  useEffect(() => {
    if (pendingLuxuryAssetId && !filterCategory) {
      const asset = LUXURY_ASSETS.find(a => a.id === pendingLuxuryAssetId)
      if (asset) {
        const isOwned = ownedLuxury.includes(asset.id)
        setActiveCategory('luxury')
        isOwned ? setSellConfirmLuxury(asset) : setSelectedLuxuryAsset(asset)
      }
      setPendingLuxuryAsset(null)
    }
  }, [pendingLuxuryAssetId, filterCategory, ownedLuxury, setPendingLuxuryAsset])

  const handleBuy = (asset: LifestyleAsset) => {
    const price = lifestylePrices[asset.id] || asset.basePrice
    if (cash >= price) {
      buyLifestyle(asset.id)
      setSelectedAsset(null)
    }
  }

  const handleSell = (asset: LifestyleAsset) => {
    sellLifestyle(asset.id)
    setSellConfirmAsset(null)
  }

  const handleBuyLuxury = (asset: LuxuryAsset) => {
    if (cash >= asset.basePrice) {
      buyLuxuryAsset(asset.id)
      setSelectedLuxuryAsset(null)
    }
  }

  const handleSellLuxury = (asset: LuxuryAsset) => {
    sellLuxuryAsset(asset.id)
    setSellConfirmLuxury(null)
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {!filterCategory && (
        <div className={`flex ${
          isModern3
            ? 'gap-1 p-1 bg-[#0f1419] rounded'
            : 'border-b border-mh-border bg-[#0a1218]'
        }`}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-1 py-2 text-xs font-bold transition-colors ${
                isModern3
                  ? `rounded ${activeCategory === cat.id
                      ? 'text-[#0a0e14] bg-[#00d4aa]'
                      : 'text-mh-text-dim hover:text-mh-text-bright'}`
                  : `font-mono ${activeCategory === cat.id
                      ? 'text-mh-text-bright bg-[#111920] border-b border-mh-accent-blue'
                      : 'text-mh-text-dim hover:text-mh-text-main'}`
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {activeCategory === 'luxury' && (
        <div className={`flex-1 overflow-auto ${isModern3 ? 'p-2 space-y-2' : ''}`}>
          {LUXURY_ASSETS.map(asset => {
            const isOwned = ownedLuxury.includes(asset.id)
            const sellPrice = Math.floor(asset.basePrice * 0.80)

            return (
              <button
                key={asset.id}
                onClick={() => isOwned ? setSellConfirmLuxury(asset) : setSelectedLuxuryAsset(asset)}
                className={`w-full p-3 text-left transition-colors ${
                  isModern3
                    ? `rounded-lg bg-[#0f1419] ${isOwned ? 'border border-[#ffd700]/30' : ''}`
                    : `border-b border-mh-border ${
                        isOwned
                          ? 'bg-[#1a1500] hover:bg-[#221c00]'
                          : 'bg-mh-bg hover:bg-[#111920]'
                      }`
                }`}
                style={isModern3 ? {
                  boxShadow: isOwned
                    ? '0 2px 8px rgba(255, 215, 0, 0.15)'
                    : '0 2px 6px rgba(0, 0, 0, 0.2)'
                } : undefined}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{asset.emoji}</div>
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
                      {asset.dailyCost === 0 && (
                        <span className="text-xs font-bold text-mh-profit-green">
                          No upkeep
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-amber-400 mt-1">
                      {asset.passiveBenefit}
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      )}

      {activeCategory !== 'luxury' && (
      <div className={isArcade ? 'arcade-catalog' : `flex-1 overflow-auto ${isModern3 ? 'p-2 space-y-2' : ''}`}>
        {assets.map(asset => {
          const price = lifestylePrices[asset.id] || asset.basePrice
          const isOwned = ownedIds.has(asset.id)
          const ownedItem = ownedMap.get(asset.id)
          const profitLoss = isOwned && ownedItem ? price - ownedItem.purchasePrice : 0
          const profitLossPct = isOwned && ownedItem ? ((price / ownedItem.purchasePrice) - 1) * 100 : 0
          const isPE = asset.category === 'private_equity'

          return (
            <button
              key={asset.id}
              onClick={() => {
                if (isPE) {
                  isOwned ? setSellConfirmPE(asset) : setSelectedPEAsset(asset)
                } else {
                  isOwned ? setSellConfirmAsset(asset) : setSelectedAsset(asset)
                }
              }}
              className={isArcade ? 'arcade-frame p-3 text-left' : `w-full p-3 text-left transition-colors ${
                isModern3
                  ? `rounded-lg bg-[#0f1419] ${isOwned ? 'border border-[#00d4aa]/30' : ''}`
                  : `border-b border-mh-border ${
                      isOwned
                        ? isRetro2 ? 'bg-[#0d1a10] hover:bg-[#111a14]' : 'bg-[#0d1a24] hover:bg-[#111920]'
                        : 'bg-mh-bg hover:bg-[#111920]'
                    }`
              }`}
              style={isModern3 ? {
                boxShadow: isOwned
                  ? '0 2px 8px rgba(0, 0, 0, 0.3)'
                  : '0 2px 6px rgba(0, 0, 0, 0.2)'
              } : undefined}
            >
              <div className="flex items-start gap-3">
                {isArcade ? <AssetSprite id={asset.id} /> : <div className="text-2xl">{asset.emoji}</div>}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={isArcade ? 'arcade-sheet-name' : 'text-sm font-bold text-mh-text-bright truncate'}>
                      {asset.name}
                    </span>
                    {isOwned && (
                      <span className="text-xs text-mh-accent-blue font-bold">OWNED</span>
                    )}
                    {asset.riskTier && (
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                        style={{
                          color: RISK_TIER_COLORS[asset.riskTier],
                          background: `${RISK_TIER_COLORS[asset.riskTier]}20`,
                        }}
                      >
                        {RISK_TIER_LABELS[asset.riskTier]}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-mh-text-dim mt-0.5 line-clamp-1">
                    {asset.description}
                  </div>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-sm font-bold text-mh-text-main">
                      {formatPrice(price)}
                    </span>
                    <span className={`text-xs font-bold ${
                      asset.dailyReturn > 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                    }`}>
                      {formatReturn(asset.dailyReturn)}
                    </span>
                    {isOwned && (
                      <span className={`text-xs font-bold ${
                        profitLoss >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                      }`}>
                        {profitLoss >= 0 ? '+' : ''}{profitLossPct.toFixed(0)}% P/L
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
      )}

      {selectedAsset && (
        <GameDialog title="Property" art="realty" className="play-catalog" onClose={() => setSelectedAsset(null)}>
          <div className="play-item flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="text-3xl md:text-4xl"><AssetSprite id={selectedAsset.id} /></div>
            <div className="flex-1">
              <div className="text-lg md:text-xl font-bold text-mh-text-bright">
                {selectedAsset.name}
              </div>
              <div className="text-sm md:text-base text-mh-text-dim mt-1">
                {selectedAsset.description}
              </div>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="text-lg font-bold text-mh-text-main">
                  {formatPrice(lifestylePrices[selectedAsset.id] || selectedAsset.basePrice)}
                </span>
                <span className={`text-sm md:text-base font-bold ${
                  selectedAsset.dailyReturn > 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                }`}>
                  {formatReturn(selectedAsset.dailyReturn)}
                </span>
                {selectedAsset.riskTier && (
                  <span
                    className="text-xs px-2 py-0.5 rounded font-bold"
                    style={{
                      color: RISK_TIER_COLORS[selectedAsset.riskTier],
                      background: `${RISK_TIER_COLORS[selectedAsset.riskTier]}20`,
                    }}
                  >
                    {RISK_TIER_LABELS[selectedAsset.riskTier]}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="play-controls">
            <button
              onClick={() => setSelectedAsset(null)}
              className="arcade-frame menu-secondary"
            >
              CANCEL
            </button>
            <button
              onClick={() => handleBuy(selectedAsset)}
              disabled={cash < (lifestylePrices[selectedAsset.id] || selectedAsset.basePrice)}
              className="arcade-key"
            >
              {cash >= (lifestylePrices[selectedAsset.id] || selectedAsset.basePrice) ? 'BUY' : 'Need cash'}
            </button>
          </div>
        </GameDialog>
      )}

      {sellConfirmAsset && (() => {
        const price = lifestylePrices[sellConfirmAsset.id] || sellConfirmAsset.basePrice
        const ownedItem = ownedMap.get(sellConfirmAsset.id)
        const profitLoss = ownedItem ? price - ownedItem.purchasePrice : 0
        const profitLossPct = ownedItem ? ((price / ownedItem.purchasePrice) - 1) * 100 : 0

        return (
          <GameDialog title="Sell property" art="realty" className="play-catalog" onClose={() => setSellConfirmAsset(null)}>
            <div className="play-item flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
              <div className="text-3xl md:text-4xl"><AssetSprite id={sellConfirmAsset.id} /></div>
              <div className="flex-1">
                <div className="text-lg md:text-xl font-bold text-mh-text-bright">
                  Sell {sellConfirmAsset.name}?
                </div>
                <div className="text-sm md:text-base text-mh-text-dim mt-1">
                  {sellConfirmAsset.description}
                </div>
                <div className="flex items-center gap-4 mt-2 md:mt-3">
                  <span className="text-lg md:text-xl font-bold text-mh-text-main">
                    {formatPrice(price)}
                  </span>
                  <span className={`text-sm md:text-base font-bold ${
                    profitLoss >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                  }`}>
                    {profitLoss >= 0 ? '+' : ''}{formatPrice(Math.abs(profitLoss))} ({profitLossPct >= 0 ? '+' : ''}{profitLossPct.toFixed(0)}%)
                  </span>
                </div>
                {ownedItem && (
                  <div className="text-xs text-mh-text-dim mt-1">
                    Bought for {formatPrice(ownedItem.purchasePrice)} on Day {ownedItem.purchaseDay}
                  </div>
                )}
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

      {selectedLuxuryAsset && (
        <GameDialog title="Luxury" art="luxury" className="play-catalog" onClose={() => setSelectedLuxuryAsset(null)}>
          <div className="play-item flex items-start gap-3 mb-4">
            <div className="text-3xl"><AssetSprite id={selectedLuxuryAsset.id} /></div>
            <div className="flex-1">
              <div className="text-lg font-bold text-mh-text-bright">
                {selectedLuxuryAsset.name}
              </div>
              <div className="text-sm text-mh-text-dim mt-1">
                {selectedLuxuryAsset.description}
              </div>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <span className="text-lg font-bold text-mh-text-main">
                  {formatPrice(selectedLuxuryAsset.basePrice)}
                </span>
                {selectedLuxuryAsset.dailyCost > 0 && (
                  <span className="text-sm font-bold text-mh-loss-red">
                    -{formatPrice(selectedLuxuryAsset.dailyCost)}/day
                  </span>
                )}
                {selectedLuxuryAsset.dailyCost === 0 && (
                  <span className="text-sm font-bold text-mh-profit-green">
                    No upkeep
                  </span>
                )}
              </div>
              <div className="mt-2 p-2 rounded text-xs bg-amber-500/10 text-amber-400">
                <span className="font-bold">✨ Benefit: </span>
                {selectedLuxuryAsset.passiveBenefit}
              </div>
            </div>
          </div>

          <div className="play-controls">
            <button
              onClick={() => setSelectedLuxuryAsset(null)}
              className="arcade-frame menu-secondary"
            >
              CANCEL
            </button>
            <button
              onClick={() => handleBuyLuxury(selectedLuxuryAsset)}
              disabled={cash < selectedLuxuryAsset.basePrice}
              className="arcade-key"
            >
              {cash >= selectedLuxuryAsset.basePrice ? 'BUY' : 'Need cash'}
            </button>
          </div>
        </GameDialog>
      )}

      {sellConfirmLuxury && (() => {
        const sellPrice = Math.floor(sellConfirmLuxury.basePrice * 0.80)
        const loss = sellConfirmLuxury.basePrice - sellPrice
        const lossPct = -20

        return (
          <GameDialog title="Sell luxury" art="luxury" className="play-catalog" onClose={() => setSellConfirmLuxury(null)}>
            <div className="play-item flex items-start gap-3 mb-4">
              <div className="text-3xl"><AssetSprite id={sellConfirmLuxury.id} /></div>
              <div className="flex-1">
                <div className="text-lg font-bold text-mh-text-bright">
                  Sell {sellConfirmLuxury.name}?
                </div>
                <div className="text-sm text-mh-text-dim mt-1">
                  {sellConfirmLuxury.description}
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-lg font-bold text-mh-text-main">
                    {formatPrice(sellPrice)}
                  </span>
                  <span className="text-sm font-bold text-mh-loss-red">
                    -{formatPrice(loss)} ({lossPct}% depreciation)
                  </span>
                </div>
                <div className="text-xs text-mh-text-dim mt-1">
                  Original price: {formatPrice(sellConfirmLuxury.basePrice)}
                </div>
              </div>
            </div>

            <div className="play-controls">
              <button
                onClick={() => setSellConfirmLuxury(null)}
                className="arcade-frame menu-secondary"
              >
                CANCEL
              </button>
              <button
                onClick={() => handleSellLuxury(sellConfirmLuxury)}
                className="arcade-key arcade-sell"
              >
                SELL
              </button>
            </div>
          </GameDialog>
        )
      })()}

      {selectedPEAsset && (() => {
        const basePrice = lifestylePrices[selectedPEAsset.id] || selectedPEAsset.basePrice
        const ownsYacht = ownedLuxury.includes('mega_yacht')
        const price = ownsYacht ? Math.floor(basePrice * 0.80) : basePrice
        const abilities = getPEAbilities(selectedPEAsset.id)

        return (
          <GameDialog title="Private equity" art="deal" className="play-catalog" onClose={() => { setSelectedPEAsset(null); setBackfireTooltip(null) }}>
            <div className="play-item flex items-start gap-3 mb-4">
              <div className="text-3xl"><AssetSprite id={selectedPEAsset.id} /></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-lg font-bold text-mh-text-bright">
                    {selectedPEAsset.name}
                  </span>
                  {selectedPEAsset.riskTier && (
                    <span
                      className="text-xs px-2 py-0.5 rounded font-bold"
                      style={{
                        color: RISK_TIER_COLORS[selectedPEAsset.riskTier],
                        background: `${RISK_TIER_COLORS[selectedPEAsset.riskTier]}20`,
                      }}
                    >
                      {RISK_TIER_LABELS[selectedPEAsset.riskTier]}
                    </span>
                  )}
                </div>
                <div className="text-sm text-mh-text-dim mt-1">
                  {selectedPEAsset.description}
                </div>
                <div className="flex items-center gap-3 mt-2 flex-wrap">
                  <span className="text-lg font-bold text-mh-text-main">
                    {formatPrice(price)}
                  </span>
                  {ownsYacht && (
                    <span className="text-xs text-mh-profit-green">
                      -20% yacht discount
                    </span>
                  )}
                  <span className={`text-sm font-bold ${
                    selectedPEAsset.dailyReturn > 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                  }`}>
                    {formatReturn(selectedPEAsset.dailyReturn)}
                  </span>
                </div>
              </div>
            </div>

            {abilities.length > 0 && (
              <div className="mb-4">
                <div className="text-xs font-bold text-mh-text-dim mb-2 uppercase tracking-wide">
                  ⚡ Special Operations
                </div>
                <div className="space-y-2">
                  {abilities.map((ability) => (
                    <div
                      key={ability.id}
                      className={`p-2 rounded-lg ${
                        isModern3 ? 'bg-[#1a2028]' : 'bg-[#0a1218]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{ability.emoji}</span>
                        <span className="text-xs font-bold text-mh-text-bright">
                          {ability.name}
                        </span>
                      </div>
                      <div className="text-[10px] text-mh-text-dim mt-1">
                        {ability.flavor}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[10px]">
                        <span className="font-bold text-amber-400">
                          Cost: {formatPrice(ability.cost)}
                        </span>
                        <button
                          className="text-mh-loss-red hover:underline"
                          onClick={(e) => {
                            e.stopPropagation()
                            setBackfireTooltip(backfireTooltip === ability.id ? null : ability.id)
                          }}
                        >
                          ⚠️ {Math.round(ability.backfireChance * 100)}% backfire
                        </button>
                      </div>
                      {backfireTooltip === ability.id && (
                        <div className="text-[10px] text-mh-loss-red/80 mt-1 pl-1 border-l border-mh-loss-red/30">
                          {ability.backfireExplanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="play-controls">
              <button
                onClick={() => setSelectedPEAsset(null)}
                className="arcade-frame menu-secondary"
              >
                CANCEL
              </button>
              <button
                onClick={() => {
                  if (cash >= price) {
                    buyLifestyle(selectedPEAsset.id)
                    setSelectedPEAsset(null)
                  }
                }}
                disabled={cash < price}
                className="arcade-key"
              >
                {cash >= price ? 'BUY' : 'Need cash'}
              </button>
            </div>
          </GameDialog>
        )
      })()}

      {sellConfirmPE && (() => {
        const price = lifestylePrices[sellConfirmPE.id] || sellConfirmPE.basePrice
        const ownedItem = ownedMap.get(sellConfirmPE.id)
        const profitLoss = ownedItem ? price - ownedItem.purchasePrice : 0
        const profitLossPct = ownedItem ? ((price / ownedItem.purchasePrice) - 1) * 100 : 0
        const abilities = getPEAbilities(sellConfirmPE.id)

        return (
          <GameDialog title="Private equity" art="deal" className="play-catalog" onClose={() => { setSellConfirmPE(null); setBackfireTooltip(null) }}>
            <div className="play-item flex items-start gap-3 mb-4">
              <div className="text-3xl"><AssetSprite id={sellConfirmPE.id} /></div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-lg font-bold text-mh-text-bright">
                    Sell {sellConfirmPE.name}?
                  </span>
                  {sellConfirmPE.riskTier && (
                    <span
                      className="text-xs px-2 py-0.5 rounded font-bold"
                      style={{
                        color: RISK_TIER_COLORS[sellConfirmPE.riskTier],
                        background: `${RISK_TIER_COLORS[sellConfirmPE.riskTier]}20`,
                      }}
                    >
                      {RISK_TIER_LABELS[sellConfirmPE.riskTier]}
                    </span>
                  )}
                </div>
                <div className="text-sm text-mh-text-dim mt-1">
                  {sellConfirmPE.description}
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-lg font-bold text-mh-text-main">
                    {formatPrice(price)}
                  </span>
                  <span className={`text-sm font-bold ${
                    profitLoss >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                  }`}>
                    {profitLoss >= 0 ? '+' : ''}{formatPrice(Math.abs(profitLoss))} ({profitLossPct >= 0 ? '+' : ''}{profitLossPct.toFixed(0)}%)
                  </span>
                </div>
                {ownedItem && (
                  <div className="text-xs text-mh-text-dim mt-1">
                    Bought for {formatPrice(ownedItem.purchasePrice)} on Day {ownedItem.purchaseDay}
                  </div>
                )}
              </div>
            </div>

            {abilities.length > 0 && (
              <div className="mb-4">
                <div className="text-xs font-bold text-mh-text-dim mb-2 uppercase tracking-wide">
                  ⚡ Special Operations
                </div>
                <div className="space-y-2">
                  {abilities.map((ability) => {
                    const status = getPEAbilityStatus(ability.id)
                    const canExecute = canExecutePEAbility(ability.id, sellConfirmPE.id)
                    const needsCash = cash < ability.cost && !status.isUsed

                    return (
                      <div
                        key={ability.id}
                        className={`p-2 rounded-lg ${
                          isModern3 ? 'bg-[#1a2028]' : 'bg-[#0a1218]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-base">{ability.emoji}</span>
                            <span className="text-xs font-bold text-mh-text-bright">
                              {ability.name}
                            </span>
                          </div>
                          {status.isUsed && (
                            <span className={`text-[10px] ${
                              status.didBackfire === null
                                ? 'text-amber-400'
                                : status.didBackfire
                                  ? 'text-mh-loss-red'
                                  : 'text-mh-profit-green'
                            }`}>
                              {status.didBackfire === null
                                ? `⏳ Pending Day ${status.usedOnDay}`
                                : status.didBackfire
                                  ? `✗ Backfired Day ${status.usedOnDay}`
                                  : `✓ Executed Day ${status.usedOnDay}`
                              }
                            </span>
                          )}
                        </div>

                        <div className="text-[10px] text-mh-text-dim mt-1">
                          {ability.flavor}
                        </div>

                        {!status.isUsed && (
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2 text-[10px]">
                              <span className="font-bold text-amber-400">
                                Cost: {formatPrice(ability.cost)}
                              </span>
                              <button
                                className="text-mh-loss-red hover:underline"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setBackfireTooltip(backfireTooltip === ability.id ? null : ability.id)
                                }}
                              >
                                ⚠️ {Math.round(ability.backfireChance * 100)}% backfire
                              </button>
                            </div>
                            <button
                              onClick={() => executePEAbility(ability.id, sellConfirmPE.id)}
                              disabled={!canExecute}
                              className={`px-3 py-1 rounded text-[10px] font-bold ${
                                canExecute
                                  ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                                  : 'bg-[#111920] text-mh-border'
                              }`}
                            >
                              {needsCash ? `NEED ${formatPrice(ability.cost - cash)}` : 'EXECUTE'}
                            </button>
                          </div>
                        )}
                        {backfireTooltip === ability.id && !status.isUsed && (
                          <div className="text-[10px] text-mh-loss-red/80 mt-1 pl-1 border-l border-mh-loss-red/30">
                            {ability.backfireExplanation}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="play-controls">
              <button
                onClick={() => setSellConfirmPE(null)}
                className="arcade-frame menu-secondary"
              >
                CANCEL
              </button>
              <button
                onClick={() => {
                  sellLifestyle(sellConfirmPE.id)
                  setSellConfirmPE(null)
                }}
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
