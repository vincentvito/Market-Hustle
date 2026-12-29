'use client'

import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import { AssetSprite } from './AssetSprite'
import { LIFESTYLE_ASSETS, RISK_TIER_COLORS, RISK_TIER_LABELS } from '@/lib/game/lifestyleAssets'

export function PEExitOfferOverlay() {
  const { activePEExitOffer, acceptPEExitOffer, declinePEExitOffer, day } = useGame()

  if (!activePEExitOffer) return null

  const asset = LIFESTYLE_ASSETS.find(a => a.id === activePEExitOffer.assetId)
  if (!asset) return null

  const daysRemaining = activePEExitOffer.expiresDay - day
  const isIPO = activePEExitOffer.type === 'ipo'
  const riskTier = asset.riskTier || 'growth'
  const tierColor = RISK_TIER_COLORS[riskTier]
  const tierLabel = RISK_TIER_LABELS[riskTier]

  const formatMoney = (amount: number): string => {
    if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`
    if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(2)}M`
    if (amount >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`
    return `$${Math.round(amount).toLocaleString('en-US')}`
  }

  return (
    <GameDialog title={isIPO ? 'IPO opportunity' : 'Acquisition offer'} art="deal">
      <div className="menu-stack text-center">
        <div className="play-asset">
          <AssetSprite id={asset.id} />
          <div><h3>{asset.name}</h3><span style={{ color: tierColor }}>{tierLabel}</span></div>
        </div>
        <div className="play-inset">
          <span className="menu-label">{isIPO ? 'Going public' : 'Buyout offer'}</span>
          <p className="play-balance">{formatMoney(activePEExitOffer.offerAmount)}</p>
          <p>{activePEExitOffer.multiplier.toFixed(1)}× return</p>
        </div>
        <p className={daysRemaining <= 1 ? 'play-danger' : 'menu-muted'}>
          {daysRemaining === 1 ? 'Offer expires tomorrow' : `Offer expires in ${daysRemaining} days`}
        </p>
        <button className="arcade-key" onClick={acceptPEExitOffer}>Accept · {formatMoney(activePEExitOffer.offerAmount)}</button>
        <button className="arcade-frame menu-secondary" onClick={declinePEExitOffer}>Decline and keep shares</button>
      </div>
    </GameDialog>
  )
}
