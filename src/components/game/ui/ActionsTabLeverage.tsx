'use client'

import { useState } from 'react'
import { AssetSprite } from './AssetSprite'
import { useGame } from '@/hooks/useGame'
import { getPEAbilities, PRIVATE_EQUITY } from '@/lib/game/lifestyleAssets'
import { PresidentialToolkit } from './PresidentialToolkit'
import { PEOperations } from './PEOperations'
import { formatLargePrice } from '@/lib/utils/formatMoney'

export function ActionsTabLeverage() {
  const { ownedLifestyle, isPresident } = useGame()
  const [lockedClickedId, setLockedClickedId] = useState<string | null>(null)

  const ownedPE = ownedLifestyle.filter(item =>
    item.assetId.startsWith('pe_')
  )
  const ownedPEIds = new Set(ownedPE.map(item => item.assetId))

  const peCompaniesWithAbilities = PRIVATE_EQUITY.filter(
    pe => getPEAbilities(pe.id).length > 0
  )

  const lockedCompanies = peCompaniesWithAbilities.filter(pe => !ownedPEIds.has(pe.id))
  return (
    <div className="menu-stack">
      {ownedPE.length === 0 && (
        <p className="menu-lead text-mh-news">Invest in Private Equity to unlock leverage operations.</p>
      )}
      {peCompaniesWithAbilities.filter(pe => ownedPEIds.has(pe.id)).map(company =>
        isPresident && company.id === 'pe_apex_media'
          ? <PresidentialToolkit key={company.id} />
          : <PEOperations key={company.id} asset={company} view="actions" />
      )}
      {lockedCompanies.length > 0 && (
        <section>
          <h3 className="menu-label">Locked abilities</h3>
          <div className="play-listings">
            {lockedCompanies.map(company => getPEAbilities(company.id).map(ability => (
              <button
                key={ability.id}
                type="button"
                className="arcade-frame play-listing text-left"
                onClick={() => {
                  setLockedClickedId(ability.id)
                  setTimeout(() => setLockedClickedId(null), 2500)
                }}
              >
                <AssetSprite id={company.id} />
                <span>
                  <span className="arcade-sheet-name">{ability.name}</span>
                  <span className="block text-xs text-mh-text-dim">{ability.flavor}</span>
                  <span className="catalog-price">{formatLargePrice(ability.cost)}</span>
                  <span className="block text-xs text-mh-news">
                    {lockedClickedId === ability.id ? 'Invest in Private Equity to unlock.' : company.name}
                  </span>
                </span>
              </button>
            )))}
          </div>
        </section>
      )}
    </div>
  )
}
