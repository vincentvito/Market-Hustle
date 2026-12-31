'use client'

import { getAvailableCash } from '@/lib/game/portfolio'
import { useGame } from '@/hooks/useGame'
import { getPresidentialAbilities } from '@/lib/game/presidentialAbilities'
import { AssetSprite } from './AssetSprite'
import type { PresidentialAbility, PresidentialAbilityId } from '@/lib/game/types'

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
  return value === 0 ? 'FREE' : `$${value.toFixed(0)}`
}

function formatEffects(ability: PresidentialAbility): string {
  const parts: string[] = []

  Object.entries(ability.effects).forEach(([assetId, effect]) => {
    const sign = effect > 0 ? '+' : ''
    parts.push(`${assetId.toUpperCase()} ${sign}${Math.round(effect * 100)}%`)
  })

  if (ability.cashGain) {
    parts.push(`+${formatPrice(ability.cashGain)} CASH`)
  }
  if (ability.fbiReset) {
    parts.push('FBI HEAT → 0')
  }
  if (ability.permanentImmunity) {
    parts.push('PERMANENT IMMUNITY')
  }
  if (ability.apexBoost) {
    parts.push(`APEX MEDIA +${Math.round(ability.apexBoost * 100)}%`)
  }
  if (ability.delayedEffect) {
    parts.push(`⚠️ INFLATION IN ${ability.delayedEffect.daysDelay} DAYS`)
  }

  if (parts.length > 4) {
    return parts.slice(0, 3).join(', ') + ` +${parts.length - 3} more`
  }
  return parts.join(', ') || 'No direct market effects'
}

export function PresidentialToolkit() {
  const cash = useGame(getAvailableCash)
  const {
    executePresidentialAbility,
    canExecutePresidentialAbility,
    usedPresidentialAbilities,
    hasPardoned,
  } = useGame()

  const abilities = getPresidentialAbilities()

  return (
    <div className="play-operations">

      <div className="flex items-center gap-2 mb-3">
        <AssetSprite id="pe_apex_media" />
        <div>
          <div className="text-sm font-bold text-amber-400 uppercase tracking-wide">
            Presidential Toolkit
          </div>
          <div className="text-[10px] text-mh-text-dim">
            Executive orders • One-time use only
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {abilities.map((ability: PresidentialAbility) => {
          const isUsed = usedPresidentialAbilities.some(u => u.abilityId === ability.id)
          const canExecute = canExecutePresidentialAbility(ability.id)
          const needsCash = cash < ability.cost && !isUsed
          const isPardonAbility = ability.id === 'pardon_yourself'

          return (
            <div
              key={ability.id}
              className={`arcade-frame play-operation ${isUsed ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4>{ability.name}</h4>
                </div>
                {isUsed && (
                  <span className={`text-[10px] ${
                    isPardonAbility && hasPardoned
                      ? 'text-mh-profit-green font-bold'
                      : 'text-amber-400'
                  }`}>
                    {isPardonAbility && hasPardoned ? '✓ IMMUNITY GRANTED' : '✓ SIGNED INTO LAW'}
                  </span>
                )}
              </div>

              <div className="text-[10px] text-mh-text-dim mt-1">
                {ability.flavor}
              </div>

              <div className="text-xs text-mh-accent-blue mt-1">
                {formatEffects(ability)}
              </div>

              {!isUsed && (
                <div className="mt-2">
                  <div className="flex items-center gap-3 text-[10px] mb-2">
                    <span className={`font-bold ${ability.cost === 0 ? 'text-mh-profit-green' : 'text-amber-400'}`}>
                      {formatPrice(ability.cost)}
                    </span>
                    {ability.delayedEffect && (
                      <span className="text-mh-loss-red">
                        Warning: Delayed crash
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => executePresidentialAbility(ability.id)}
                    disabled={!canExecute}
                    className="arcade-key"
                  >
                    {needsCash ? `NEED ${formatPrice(ability.cost - cash)}` : 'SIGN INTO LAW'}
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-3 text-center text-xs text-mh-text-dim">
        Each executive order can only be signed once.
      </div>
    </div>
  )
}
