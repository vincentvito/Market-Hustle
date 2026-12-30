'use client'

import { useState } from 'react'
import { AssetSprite } from './AssetSprite'
import { DealDialog } from './DealDialog'
import { formatBalance } from '@/lib/utils/formatMoney'
import { useGame } from '@/hooks/useGame'
import { LIFESTYLE_ASSETS, LUXURY_ASSETS } from '@/lib/game/lifestyleAssets'
import { ASSETS } from '@/lib/game/assets'
import { getOwnedLifestyleValue } from '@/lib/game/portfolio'

interface SelectableAsset {
  type: 'luxury' | 'lifestyle' | 'leveraged' | 'short' | 'trading'
  id: string
  name: string
  assetId?: string
  currentValue: number
  quantity: number
}

interface SelectedEntry {
  asset: SelectableAsset
  sellQuantity: number
}

const FRACTIONAL_ASSETS: Record<string, { step: number }> = {
  btc: { step: 0.001 },
  gold: { step: 0.01 },
}

const assetLabels = {
  luxury: 'Luxury',
  lifestyle: 'Asset',
  leveraged: 'Margin',
  short: 'Short',
  trading: 'Stock',
}

function formatQty(qty: number, assetId: string): string {
  const frac = FRACTIONAL_ASSETS[assetId]
  if (frac) {
    const decimals = frac.step < 0.01 ? 3 : 2
    return qty.toFixed(decimals)
  }
  return String(qty)
}

export function LiquidationSelectionOverlay() {
  const {
    pendingLiquidation,
    cash,
    holdings,
    prices,
    ownedLifestyle,
    lifestylePrices,
    ownedLuxury,
    leveragedPositions,
    shortPositions,
    confirmLiquidationSelection,
    cancelStartupLiquidation,
  } = useGame()

  const [selectedEntries, setSelectedEntries] = useState<SelectedEntry[]>([])

  if (!pendingLiquidation) return null

  const { amountNeeded, reason } = pendingLiquidation

  const selectableAssets: SelectableAsset[] = [
    ...ownedLuxury.map(luxuryId => {
      const asset = LUXURY_ASSETS.find(a => a.id === luxuryId)
      return {
        type: 'luxury' as const,
        id: luxuryId,
        name: asset?.name || 'Unknown',
        currentValue: asset?.basePrice || 0,
        quantity: 1,
      }
    }),
    ...ownedLifestyle.map(owned => {
      const asset = LIFESTYLE_ASSETS.find(a => a.id === owned.assetId)
      return {
        type: 'lifestyle' as const,
        id: owned.assetId,
        name: asset?.name || 'Unknown Asset',
        currentValue: getOwnedLifestyleValue(owned, lifestylePrices, asset?.basePrice ?? 0),
        quantity: 1,
      }
    }),
    ...leveragedPositions
      .map(pos => {
        const currentPrice = prices[pos.assetId] || 0
        const equity = Math.max(0, (currentPrice * pos.qty) - pos.debtAmount)
        const asset = ASSETS.find(a => a.id === pos.assetId)
        return {
          type: 'leveraged' as const,
          id: pos.id,
          assetId: pos.assetId,
          name: asset?.name || pos.assetId,
          currentValue: equity,
          quantity: pos.qty,
        }
      })
      .filter(a => a.currentValue > 0),
    ...shortPositions
      .map(pos => {
        const currentPrice = prices[pos.assetId] || 0
        const liability = currentPrice * pos.qty
        const profit = Math.max(0, pos.cashReceived - liability)
        const asset = ASSETS.find(a => a.id === pos.assetId)
        return {
          type: 'short' as const,
          id: pos.id,
          assetId: pos.assetId,
          name: asset?.name || pos.assetId,
          currentValue: profit,
          quantity: pos.qty,
        }
      })
      .filter(a => a.currentValue > 0),
    ...Object.entries(holdings)
      .filter(([, qty]) => qty > 0)
      .map(([assetId, qty]) => {
        const asset = ASSETS.find(a => a.id === assetId)
        const currentPrice = prices[assetId] || 0
        return {
          type: 'trading' as const,
          id: assetId,
          name: asset?.name || assetId,
          currentValue: currentPrice * qty,
          quantity: qty,
        }
      }),
  ]

  const shortfall = Math.max(0, amountNeeded - cash)
  const selectedValue = selectedEntries.reduce((sum, entry) => {
    if (entry.asset.type === 'trading') {
      const pricePerUnit = entry.asset.quantity > 0 ? entry.asset.currentValue / entry.asset.quantity : 0
      return sum + pricePerUnit * entry.sellQuantity
    }
    return sum + entry.asset.currentValue
  }, 0)
  const remaining = Math.max(0, shortfall - selectedValue)
  const allSelected = selectableAssets.length > 0 && selectedEntries.length === selectableAssets.length
  const canConfirm = remaining <= 0 || (reason !== 'startup_investment' && (selectableAssets.length === 0 || allSelected))
  const progress = shortfall > 0 ? Math.min((selectedValue / shortfall) * 100, 100) : 100

  const isPartialEligible = (asset: SelectableAsset) => {
    if (asset.type !== 'trading') return false
    const frac = FRACTIONAL_ASSETS[asset.id]
    return frac ? asset.quantity > frac.step : asset.quantity > 1
  }

  const getStep = (assetId: string) => FRACTIONAL_ASSETS[assetId]?.step || 1

  const toggleAsset = (asset: SelectableAsset) => {
    setSelectedEntries(prev => {
      const exists = prev.find(e => e.asset.id === asset.id && e.asset.type === asset.type)
      if (exists) {
        return prev.filter(e => !(e.asset.id === asset.id && e.asset.type === asset.type))
      }
      // For partial-eligible trading assets, compute a smart default quantity
      if (isPartialEligible(asset)) {
        const pricePerUnit = asset.quantity > 0 ? asset.currentValue / asset.quantity : 0
        // Recalculate remaining based on current selections (before adding this one)
        const currentSelected = prev.reduce((sum, e) => {
          if (e.asset.type === 'trading') {
            const ppu = e.asset.quantity > 0 ? e.asset.currentValue / e.asset.quantity : 0
            return sum + ppu * e.sellQuantity
          }
          return sum + e.asset.currentValue
        }, 0)
        const currentRemaining = Math.max(0, shortfall - currentSelected)
        const step = getStep(asset.id)
        const smartQty = pricePerUnit > 0
          ? Math.min(asset.quantity, Math.max(step, Math.ceil(currentRemaining / pricePerUnit / step) * step))
          : asset.quantity
        return [...prev, { asset, sellQuantity: smartQty }]
      }
      return [...prev, { asset, sellQuantity: asset.quantity }]
    })
  }

  const updateQuantity = (assetId: string, assetType: string, newQty: number) => {
    const step = getStep(assetId)
    setSelectedEntries(prev =>
      prev.map(entry =>
        entry.asset.id === assetId && entry.asset.type === assetType
          ? { ...entry, sellQuantity: Math.max(step, Math.min(Math.round(newQty / step) * step, entry.asset.quantity)) }
          : entry
      )
    )
  }

  const selectAll = () => {
    setSelectedEntries(selectableAssets.map(asset => ({
      asset,
      sellQuantity: asset.quantity,
    })))
  }

  const handleConfirm = () => {
    if (canConfirm) {
      confirmLiquidationSelection(
        selectedEntries.map(entry => ({
          type: entry.asset.type,
          id: entry.asset.id,
          currentValue: entry.asset.type === 'trading' && entry.asset.quantity > 0
            ? (entry.asset.currentValue / entry.asset.quantity) * entry.sellQuantity
            : entry.asset.currentValue,
          quantity: entry.sellQuantity,
        }))
      )
      setSelectedEntries([])
    }
  }

  const isVoluntary = reason === 'startup_investment'
  const reasonText = {
    sec: 'SEC fine',
    divorce: 'Divorce settlement',
    tax: 'Tax penalty',
    startup_investment: pendingLiquidation.startupOffer?.name ?? 'Startup investment',
  }[reason]

  return (
    <DealDialog
      title={isVoluntary ? 'Sell assets to invest' : 'Asset seizure'}
      headline={reasonText}
      art={isVoluntary ? 'portfolio' : 'investigation'}
      loss={!isVoluntary}
      metrics={
        <>
          <div><dt>Cash</dt><dd>{formatBalance(cash)}</dd></div>
          <div><dt>Shortfall</dt><dd className="play-danger">{formatBalance(shortfall)}</dd></div>
          <div><dt>Selected</dt><dd className="play-positive">{formatBalance(selectedValue)}</dd></div>
        </>
      }
      actions={
        <>
          <div className="play-split liquidation-status">
            <span aria-live="polite">
              {remaining <= 0 ? 'Sufficient assets selected' : canConfirm
                ? `${formatBalance(remaining)} added to debt`
                : `Need ${formatBalance(remaining)} more`}
            </span>
            {selectableAssets.length > 0 && <button className="menu-link" onClick={selectAll}>Select all</button>}
          </div>
          <div className="play-odds-track" aria-hidden="true">
            <div style={{ width: `${progress}%` }} />
          </div>
          <div className="play-controls">
            {isVoluntary && (
              <button className="arcade-frame menu-secondary" onClick={() => {
                setSelectedEntries([])
                cancelStartupLiquidation()
              }}>Cancel</button>
            )}
            <button onClick={handleConfirm} disabled={!canConfirm} className={isVoluntary ? 'arcade-key' : 'arcade-key arcade-sell'}>
              {canConfirm ? isVoluntary ? 'Confirm & invest' : 'Confirm liquidation' : 'Select more assets'}
            </button>
          </div>
        </>
      }
    >
      <div className="play-liquidation-list">
        {!isVoluntary && cash > 0 && <p className="menu-muted py-2">{formatBalance(cash)} cash will be used</p>}
        {selectableAssets.length === 0 && <p className="menu-lead py-4">No assets to liquidate</p>}
        {selectableAssets.map(asset => {
          const entry = selectedEntries.find(e => e.asset.id === asset.id && e.asset.type === asset.type)
          const canPartial = isPartialEligible(asset)
          const pricePerUnit = asset.quantity > 0 ? asset.currentValue / asset.quantity : 0
          const displayValue = canPartial && entry ? pricePerUnit * entry.sellQuantity : asset.currentValue

          return (
            <div key={`${asset.type}-${asset.id}`}>
              <button onClick={() => toggleAsset(asset)} aria-pressed={!!entry} className="portfolio-row">
                <span className="liquidation-check" aria-hidden="true">{entry && '✓'}</span>
                <AssetSprite id={asset.assetId ?? asset.id} />
                <span className="portfolio-asset">
                  <strong>{asset.name}</strong>
                  {assetLabels[asset.type]}
                  {(asset.type === 'trading' || asset.type === 'leveraged' || asset.type === 'short') && (
                    <> · {formatQty(asset.quantity, asset.id)} shares{asset.type !== 'trading' && ' (equity)'}</>
                  )}
                </span>
                <span className="portfolio-value">
                  <strong>{formatBalance(displayValue)}</strong>
                  {canPartial && entry && entry.sellQuantity < asset.quantity && <>of {formatBalance(asset.currentValue)}</>}
                </span>
              </button>

              {canPartial && entry && (
                <div className="liquidation-quantity">
                  <div className="play-quantity">
                    <div className="menu-options">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(asset.id, asset.type, entry.sellQuantity - getStep(asset.id))}
                        disabled={entry.sellQuantity <= getStep(asset.id)}
                      >−</button>
                      <span>{formatQty(entry.sellQuantity, asset.id)} / {formatQty(asset.quantity, asset.id)}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(asset.id, asset.type, entry.sellQuantity + getStep(asset.id))}
                        disabled={entry.sellQuantity >= asset.quantity}
                      >+</button>
                    </div>
                    <div className="menu-options">
                      {[25, 50, 75, 100].map(pct => {
                        const step = getStep(asset.id)
                        const qty = pct === 100 ? asset.quantity : Math.max(step, Math.round(asset.quantity * pct / 100 / step) * step)
                        return (
                          <button
                            key={pct}
                            onClick={() => updateQuantity(asset.id, asset.type, qty)}
                            aria-pressed={Math.abs(entry.sellQuantity - qty) < step * 0.5}
                          >
                            {pct === 100 ? 'All' : `${pct}%`}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <p className="menu-muted mt-2">Selling {formatQty(entry.sellQuantity, asset.id)} = {formatBalance(displayValue)}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </DealDialog>
  )
}
