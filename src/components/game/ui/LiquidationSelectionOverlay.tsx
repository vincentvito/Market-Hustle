'use client'

import { useState } from 'react'
import { AssetSprite } from './AssetSprite'
import { DealDialog } from './DealDialog'
import { formatBalance, formatTradeResult } from '@/lib/utils/formatMoney'
import { useGame } from '@/hooks/useGame'
import { liquidationOptions, type SelectableAsset } from '@/lib/game/liquidation'
import { tradeScale } from '@/lib/game/assets'
import { getShortCollateral } from '@/lib/game/portfolio'
import { holdingChange, roundMoney } from '@/lib/game/trades'

interface SelectedEntry {
  asset: SelectableAsset
  sellQuantity: number
}

const assetLabels = {
  luxury: 'Luxury',
  lifestyle: 'Asset',
  leveraged: 'Margin',
  short: 'Short',
  trading: 'Stock',
}

function formatQty(qty: number, assetId: string): string {
  const scale = tradeScale(assetId)
  return scale === 1 ? String(qty) : qty.toFixed(scale === 1000 ? 3 : 2)
}

export function LiquidationSelectionOverlay() {
  const game = useGame()
  const { pendingLiquidation, cash, prices, shortPositions, confirmLiquidationSelection, cancelStartupLiquidation } = game
  const [selectedEntries, setSelectedEntries] = useState<SelectedEntry[]>([])

  if (!pendingLiquidation) return null

  const { amountNeeded, reason } = pendingLiquidation

  const isVoluntary = reason === 'startup_investment'
  const selectableAssets = liquidationOptions(game, isVoluntary)
  const spendable = isVoluntary ? roundMoney(cash - getShortCollateral(shortPositions)) : cash
  const shortfall = Math.max(0, roundMoney(amountNeeded - spendable))
  const proceeds = (asset: SelectableAsset, qty: number) => asset.type === 'trading'
    ? -holdingChange(asset.quantity, -qty, prices[asset.id])
    : roundMoney(asset.currentValue + (asset.collateral ?? 0))
  const selectedValue = roundMoney(selectedEntries.reduce((sum, entry) =>
    sum + proceeds(entry.asset, entry.sellQuantity), 0))
  const remaining = Math.max(0, roundMoney(shortfall - selectedValue))
  const allSelected = selectableAssets.length > 0 && selectedEntries.length === selectableAssets.length
  const canConfirm = remaining <= 0 || (reason !== 'startup_investment' && (selectableAssets.length === 0 || allSelected))
  const progress = shortfall > 0 ? Math.min((selectedValue / shortfall) * 100, 100) : 100

  const getStep = (assetId: string) => 1 / tradeScale(assetId)
  const isPartialEligible = (asset: SelectableAsset) => asset.type === 'trading' && asset.quantity > getStep(asset.id)

  const toggleAsset = (asset: SelectableAsset) => {
    setSelectedEntries(prev => {
      const exists = prev.find(e => e.asset.id === asset.id && e.asset.type === asset.type)
      if (exists) {
        return prev.filter(e => !(e.asset.id === asset.id && e.asset.type === asset.type))
      }
      // For partial-eligible trading assets, compute a smart default quantity
      if (isPartialEligible(asset)) {
        const scale = tradeScale(asset.id)
        const ticks = Math.ceil(Math.round(remaining * 100) * scale / Math.round(prices[asset.id] * 100))
        const smartQty = Math.min(asset.quantity, Math.max(1, ticks) / scale)
        return [...prev, { asset, sellQuantity: smartQty }]
      }
      return [...prev, { asset, sellQuantity: asset.quantity }]
    })
  }

  const updateQuantity = (assetId: string, assetType: string, newQty: number) => {
    const scale = tradeScale(assetId)
    setSelectedEntries(prev =>
      prev.map(entry =>
        entry.asset.id === assetId && entry.asset.type === assetType
          ? { ...entry, sellQuantity: Math.max(1 / scale, Math.min(Math.round(newQty * scale) / scale, entry.asset.quantity)) }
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
          currentValue: proceeds(entry.asset, entry.sellQuantity),
          quantity: entry.sellQuantity,
        }))
      )
      setSelectedEntries([])
    }
  }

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
          <div><dt>{spendable === cash ? 'Cash' : 'Available'}</dt><dd>{formatBalance(spendable)}</dd></div>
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
          const displayValue = proceeds(asset, entry?.sellQuantity ?? asset.quantity)

          return (
            <div key={`${asset.type}-${asset.id}`}>
              <button onClick={() => toggleAsset(asset)} aria-pressed={!!entry} className="portfolio-row">
                <span className="liquidation-check" aria-hidden="true">{entry && '✓'}</span>
                <AssetSprite id={asset.assetId ?? asset.id} />
                <span className="portfolio-asset">
                  <strong>{asset.name}</strong>
                  {assetLabels[asset.type]}
                  {(asset.type === 'trading' || asset.type === 'leveraged' || asset.type === 'short') && (
                    <> · {formatQty(asset.quantity, asset.assetId ?? asset.id)} shares{asset.type === 'leveraged' && ' (equity)'}</>
                  )}
                </span>
                <span className="portfolio-value">
                  <strong>{formatBalance(displayValue)}</strong>
                  {asset.profitLoss !== undefined && (
                    <span className="portfolio-gain" data-sign={Math.sign(asset.profitLoss)}>
                      {formatTradeResult(asset.profitLoss)}
                    </span>
                  )}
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
