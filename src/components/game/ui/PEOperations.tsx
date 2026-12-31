'use client'

import { getAvailableCash } from '@/lib/game/portfolio'
import { useGame } from '@/hooks/useGame'
import { getPEAbilities } from '@/lib/game/lifestyleAssets'
import type { LifestyleAsset } from '@/lib/game/types'
import { formatLargePrice } from '@/lib/utils/formatMoney'
import { AssetSprite } from './AssetSprite'

interface PEOperationsProps {
  asset: LifestyleAsset
  view: 'preview' | 'owned' | 'actions'
}

export function PEOperations({ asset, view }: PEOperationsProps) {
  const cash = useGame(getAvailableCash)
  const { executePEAbility, canExecutePEAbility, getPEAbilityStatus } = useGame()
  const abilities = getPEAbilities(asset.id)
  if (!abilities.length) return null

  return (
    <section className="play-operations">
      <h3 className="menu-label">
        {view === 'actions' ? <><AssetSprite id={asset.id} />{asset.name}</> : 'Special operations'}
      </h3>
      {abilities.map(ability => {
        const status = view === 'preview' ? null : getPEAbilityStatus(ability.id)
        const canExecute = view !== 'preview' && canExecutePEAbility(ability.id, asset.id)
        return (
          <div className="arcade-frame play-operation" key={ability.id}>
            <h4>{ability.name}</h4>
            <p>{ability.flavor}</p>
            {status?.isUsed ? (
              <p className={status.didBackfire === null ? 'text-mh-news' : status.didBackfire ? 'play-danger' : 'text-mh-profit-green'}>
                {status.didBackfire === null
                  ? ability.repeatable ? 'Tip in progress…' : `Pending day ${status.usedOnDay}`
                  : `${status.didBackfire ? 'Backfired' : 'Executed'} day ${status.usedOnDay}`}
              </p>
            ) : (
              <>
                <details open={view === 'actions' && canExecute}>
                  <summary>
                    <span>Cost {formatLargePrice(ability.cost)}</span>
                    <span>{Math.round(ability.backfireChance * 100)}% backfire</span>
                  </summary>
                  <p className="play-danger">{ability.backfireExplanation}</p>
                </details>
                {view !== 'preview' && (
                  <button
                    className="arcade-key"
                    disabled={!canExecute}
                    onClick={() => executePEAbility(ability.id, asset.id)}
                  >
                    {cash < ability.cost ? `Need ${formatLargePrice(ability.cost - cash)}` : 'Execute'}
                  </button>
                )}
              </>
            )}
          </div>
        )
      })}
    </section>
  )
}
