'use client'

import { formatBalance } from '@/lib/utils/formatMoney'
import { DealDialog } from './DealDialog'
import { useGame } from '@/hooks/useGame'
import { AssetSprite } from './AssetSprite'
import { getLifestyleAsset, RISK_TIER_LABELS } from '@/lib/game/lifestyleAssets'

export function PEExitOfferOverlay() {
  const { activePEExitOffer, acceptPEExitOffer, declinePEExitOffer, day } = useGame()

  if (!activePEExitOffer) return null

  const asset = getLifestyleAsset(activePEExitOffer.assetId)
  if (!asset) return null

  const daysRemaining = activePEExitOffer.expiresDay - day
  const isIPO = activePEExitOffer.type === 'ipo'
  const offer = formatBalance(activePEExitOffer.offerAmount)

  return (
    <DealDialog
      art="deal"
      title={isIPO ? 'IPO opportunity' : 'Acquisition offer'}
      headline={offer}
      metrics={
        <>
          <div><dt>Return</dt><dd className="play-positive">{activePEExitOffer.multiplier.toFixed(1)}×</dd></div>
          <div>
            <dt>Offer expires</dt>
            <dd className={daysRemaining <= 1 ? 'play-danger' : ''}>
              {daysRemaining <= 0 ? 'Today' : daysRemaining === 1 ? 'Tomorrow' : `In ${daysRemaining} days`}
            </dd>
          </div>
        </>
      }
      actions={
        <>
          <button className="arcade-key" onClick={acceptPEExitOffer}>Accept · {offer}</button>
          <button className="arcade-frame menu-secondary" onClick={declinePEExitOffer}>Decline and keep shares</button>
        </>
      }
    >
      <div className="play-asset">
        <AssetSprite id={asset.id} />
        <div>
          <h3>{asset.name}</h3>
          <p className="menu-lead">
            {isIPO ? 'Going public' : 'Buyout offer'}
            {asset.riskTier && <span className="text-mh-accent-blue"> · {RISK_TIER_LABELS[asset.riskTier]}</span>}
          </p>
        </div>
      </div>
    </DealDialog>
  )
}
