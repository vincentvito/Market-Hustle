'use client'

import { formatPrice } from '@/lib/utils/formatMoney'
import { useGame } from '@/hooks/useGame'
import type { Asset } from '@/lib/game/types'

interface AssetCellProps {
  asset: Asset
  onSelect: (assetId: string) => void
  id?: string
  priceId?: string
}

function formatQty(n: number): string {
  if (Number.isInteger(n)) return n.toLocaleString('en-US')
  return Number(n.toFixed(3)).toString()
}

export function AssetCell({ asset, onSelect, id, priceId }: AssetCellProps) {
  const price = useGame(state => state.prices[asset.id] || 0)
  const owned = useGame(state => state.holdings[asset.id] || 0)
  const prevPrice = useGame(state => state.prevPrices[asset.id] || 0)
  const selectedTheme = useGame(state => state.selectedTheme)
  const hasLeveraged = useGame(state => state.leveragedPositions.some(p => p.assetId === asset.id))
  const hasShort = useGame(state => state.shortPositions.some(p => p.assetId === asset.id))
  const change = prevPrice > 0 ? ((price - prevPrice) / prevPrice) * 100 : 0
  const isOwned = owned > 0
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'
  const isRetro2 = selectedTheme === 'retro2'
  const isBloomberg = selectedTheme === 'bloomberg'
  const hasPosition = isOwned || hasLeveraged || hasShort

  const getBackgroundClass = () => {
    if (isBloomberg) return 'bg-black'
    if (isModern3) return 'bg-[#0f1419]'
    if (hasPosition) return 'bg-[#0d1a24] border-mh-accent-blue/30'
    return 'bg-mh-bg'
  }

  const getModern3OwnedGlow = (): React.CSSProperties => {
    if (!isModern3 || !hasPosition) return {}
    if (change >= 0) {
      return { boxShadow: '0 0 25px rgba(0, 212, 170, 0.5), 0 0 40px rgba(0, 212, 170, 0.25)' }
    }
    return { boxShadow: '0 0 25px rgba(255, 71, 87, 0.5), 0 0 40px rgba(255, 71, 87, 0.25)' }
  }

  const getModern3CardShadow = (): React.CSSProperties => {
    if (!isModern3 || hasPosition) return {}
    return { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3), 0 4px 16px rgba(0, 0, 0, 0.2)' }
  }

  const getModern3AccentStyle = (): React.CSSProperties => {
    if (!isModern3) return {}
    const opacity = Math.min(Math.max(Math.abs(change) * 0.15, 0.35), 0.99)
    const opacityHex = Math.floor(opacity * 255).toString(16).padStart(2, '0')
    const color = change >= 0 ? '#00d4aa' : '#ff4757'
    return {
      background: `linear-gradient(90deg, transparent, ${color}${opacityHex}, transparent)`
    }
  }

  const getRetro2CardStyle = (): React.CSSProperties => {
    if (!isRetro2) return {}
    if (hasPosition) {
      return { boxShadow: change >= 0 ? '0 0 15px rgba(0, 255, 136, 0.35)' : '0 0 15px rgba(255, 82, 82, 0.35)' }
    }
    return { boxShadow: '0 0 8px rgba(255, 255, 255, 0.1)' }
  }

  const getBloombergCellStyle = (): React.CSSProperties => {
    if (!isBloomberg) return {}
    if (change >= 5) return { backgroundColor: '#003300', borderColor: '#004400' }
    if (change > 0) return { backgroundColor: '#001a00', borderColor: '#003300' }
    if (change <= -5) return { backgroundColor: '#330000', borderColor: '#440000' }
    if (change < 0) return { backgroundColor: '#1a0000', borderColor: '#330000' }
    return { backgroundColor: '#0a0800', borderColor: '#333333' }
  }

  const getCombinedStyle = (): React.CSSProperties => ({
    ...getModern3OwnedGlow(),
    ...getModern3CardShadow(),
    ...getRetro2CardStyle(),
    ...getBloombergCellStyle()
  })

  return (
    <button
      id={id}
      aria-haspopup="dialog"
      onClick={() => onSelect(asset.id)}
      className={`
        flex flex-col items-center justify-center border border-mh-border
        cursor-pointer text-center relative overflow-hidden px-1 py-1 md:px-2
        ${hasPosition ? 'min-h-[84px]' : 'min-h-[64px] md:min-h-[78px]'}
        ${isModern3 ? 'rounded-lg' : ''}
        ${isRetro2 ? 'rounded' : ''}
        ${getBackgroundClass()}
      `}
      style={getCombinedStyle()}
    >
      {isModern3 && hasPosition && (
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={getModern3AccentStyle()}
        />
      )}
      <div className={`font-bold text-mh-text-bright truncate w-full ${isModern3 ? 'text-[11px] md:text-sm' : 'text-[11px] md:text-base'}`}>
        {asset.name}
      </div>
      <div id={priceId} className="flex flex-col items-center">
        <div className={`font-bold text-mh-text-bright ${isModern3 ? 'text-base md:text-xl' : 'text-sm md:text-2xl'}`}>
          ${formatPrice(price)}
        </div>
        <div
          className={`font-bold ${isModern3 ? 'text-[11px] md:text-sm mt-0' : 'text-[11px] md:text-base mt-0.5'} ${
            change > 0
              ? 'text-mh-profit-green'
              : change < 0
                ? 'text-mh-loss-red'
                : 'text-mh-text-dim'
          }`}
        >
          {change > 0 ? '▲' : change < 0 ? '▼' : '•'} {change > 0 ? '+' : ''}
          {change.toFixed(1)}%
        </div>
      </div>
      {hasPosition && (
        <div className="flex gap-0.5 mt-0.5 flex-wrap justify-center">
          {isOwned && (
            <span className="text-[8px] md:text-xs font-bold px-1 py-0 rounded bg-mh-accent-blue/20 text-mh-accent-blue border border-mh-accent-blue/40">
              ×{formatQty(owned)}
            </span>
          )}
          {hasShort && (
            <span className="text-[8px] md:text-xs font-bold px-1 py-0 rounded bg-red-500/20 text-red-400 border border-red-500/40">
              SHORT
            </span>
          )}
          {hasLeveraged && (
            <span className="text-[8px] md:text-xs font-bold px-1 py-0 rounded bg-yellow-500/20 text-yellow-400 border border-yellow-500/40">
              MARGIN
            </span>
          )}
        </div>
      )}
    </button>
  )
}
