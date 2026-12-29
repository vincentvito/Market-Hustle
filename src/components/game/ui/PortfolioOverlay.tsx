'use client'

import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import { AssetSprite } from './AssetSprite'
import { ASSETS } from '@/lib/game/assets'
import { LIFESTYLE_ASSETS, LUXURY_ASSETS, RISK_TIER_COLORS, RISK_TIER_LABELS, getLuxuryAsset } from '@/lib/game/lifestyleAssets'
import { formatPrice, formatLargePrice, formatCompact } from '@/lib/utils/formatMoney'
import type { LuxuryAssetId } from '@/lib/game/types'

function getPEAbilityDescription(assetId: string, dailyReturn?: number): string | null {
  const abilityDescriptions: Record<string, string> = {
    pe_smokeys_on_k: 'Unlocks insider tips from congressional staffers',
    pe_capitol_consulting: 'Unlocks lobbying abilities',
    pe_blackstone_services: 'Unlocks destabilization operations',
    pe_lazarus_genomics: 'Unlocks bioweapon research',
    pe_apex_media: 'Unlocks misinformation campaigns',
  }

  if (abilityDescriptions[assetId]) {
    return abilityDescriptions[assetId]
  }

  if (dailyReturn) {
    return `+${(dailyReturn * 100).toFixed(0)}%/day income`
  }

  return null
}

interface PortfolioOverlayProps {
  onSelectAsset?: (assetId: string) => void
  onSelectLifestyle?: (assetId: string) => void
  onSelectLuxury?: (assetId: LuxuryAssetId) => void
}

export function PortfolioOverlay({ onSelectAsset, onSelectLifestyle, onSelectLuxury }: PortfolioOverlayProps) {
  const {
    selectedTheme,
    showPortfolio,
    setShowPortfolio,
    holdings,
    prices,
    cash,
    day,
    gameDuration,
    activeInvestments,
    ownedLifestyle,
    lifestylePrices,
    leveragedPositions,
    shortPositions,
    ownedLuxury,
    getNetWorth,
    getPortfolioValue,
    getPortfolioChange,
    getInvestmentChange,
    getAvgCost,
    getTotalPortfolioChange,
    showPortfolioBeforeAdvance,
    setShowPortfolioBeforeAdvance,
    portfolioAdvancePending,
    confirmAdvance,
  } = useGame()

  if (!showPortfolio) return null

  const portfolioValue = getPortfolioValue()
  const dailyChange = getPortfolioChange()
  const totalChange = getTotalPortfolioChange()
  const netWorth = getNetWorth()

  return (
    <GameDialog title="Portfolio" art="portfolio" onClose={() => setShowPortfolio(false)}>
      <div className="play-positions">
        <div className="play-inset text-center">
          <span className="menu-label">Portfolio value</span>
          <div className="play-balance">{formatCompact(portfolioValue)}</div>
          <div className="flex justify-center gap-4 mt-2">
            {([['Today', dailyChange], ['Total', totalChange]] as const).map(([label, change]) => (
              <span key={label}>{label} <strong className={change >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'}>
                {change >= 0 ? '+' : ''}{change.toFixed(1)}%
              </strong></span>
            ))}
          </div>
        </div>

        {ASSETS.filter(a => holdings[a.id] > 0).length > 0 && (
          <div className="py-2">
            {ASSETS.filter(a => holdings[a.id] > 0).map(asset => {
              const qty = holdings[asset.id]
              const value = qty * prices[asset.id]
              const investmentChange = getInvestmentChange(asset.id)
              const avgCost = getAvgCost(asset.id)
              const pctOfPortfolio = portfolioValue > 0 ? (value / portfolioValue) * 100 : 0

              return (
                <div
                  key={asset.id}
                  onClick={() => onSelectAsset?.(asset.id)}
                  className={`py-3 px-4 border-b border-[#1a2a3a] flex justify-between items-center ${
                    onSelectAsset ? 'cursor-pointer hover:bg-[#1a2a3a]/50 active:bg-[#1a2a3a]' : ''
                  }`}
                >
                  {selectedTheme === 'arcade' && <AssetSprite id={asset.id} />}
                  <div className="flex-1">
                    <div className="text-mh-text-bright font-bold text-sm mb-1">
                      {asset.name}
                    </div>
                    <div className="text-mh-text-dim text-[11px]">
                      {qty} {qty === 1 ? 'share' : 'shares'}
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      Avg cost: ${formatPrice(avgCost)}
                    </div>
                    <div className="mt-1.5 h-1 bg-[#1a2a3a] rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-mh-accent-blue"
                        style={{ width: `${pctOfPortfolio}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-mh-accent-blue font-bold text-sm mb-1">
                      {formatCompact(value)}
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        investmentChange >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                      }`}
                    >
                      {investmentChange >= 0 ? '▲' : '▼'}
                      {investmentChange >= 0 ? '+' : ''}
                      {investmentChange.toFixed(1)}%
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      {pctOfPortfolio.toFixed(1)}% of portfolio
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {leveragedPositions.length > 0 && (
          <div className="border-t border-mh-border">
            <div className="px-4 py-2 bg-[#0a1520]">
              <div className="text-mh-accent-blue text-[10px] font-bold tracking-wider">
                📈 LEVERAGED POSITIONS
              </div>
            </div>
            {leveragedPositions.map(pos => {
              const asset = ASSETS.find(a => a.id === pos.assetId)
              if (!asset) return null
              const currentPrice = prices[pos.assetId] || 0
              const currentValue = pos.qty * currentPrice
              const equity = currentValue - pos.debtAmount
              const originalEquity = pos.qty * pos.entryPrice / pos.leverage
              const pl = equity - originalEquity
              const plPct = originalEquity > 0 ? (pl / originalEquity) * 100 : 0
              const isUnderwater = equity < 0

              return (
                <div
                  key={pos.id}
                  onClick={() => onSelectAsset?.(pos.assetId)}
                  className={`py-3 px-4 border-b border-[#1a2a3a] flex justify-between items-center ${
                    onSelectAsset ? 'cursor-pointer hover:bg-[#1a2a3a]/50 active:bg-[#1a2a3a]' : ''
                  } ${isUnderwater ? 'bg-mh-loss-red/10' : ''}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-mh-accent-blue text-[10px] font-bold px-1.5 py-0.5 bg-mh-accent-blue/20 rounded">
                        {pos.leverage}x
                      </span>
                      <span className="text-mh-text-bright font-bold text-sm">
                        {asset.name}
                      </span>
                    </div>
                    <div className="text-mh-text-dim text-[11px]">
                      {pos.qty} shares @ ${formatPrice(pos.entryPrice)}
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      Debt: {formatCompact(pos.debtAmount)}
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className={`font-bold text-sm mb-1 ${isUnderwater ? 'text-mh-loss-red' : 'text-mh-accent-blue'}`}>
                      {formatCompact(equity)}
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        isUnderwater ? 'text-mh-loss-red animate-pulse' : plPct >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                      }`}
                    >
                      {plPct >= 0 ? '▲' : '▼'}
                      {plPct >= 0 ? '+' : ''}
                      {plPct.toFixed(1)}%
                    </div>
                    {isUnderwater && (
                      <div className="text-mh-loss-red text-[10px] mt-0.5 font-bold">
                        UNDERWATER
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {shortPositions.length > 0 && (
          <div className="border-t border-mh-border">
            <div className="px-4 py-2 bg-[#151008]">
              <div className="text-yellow-500 text-[10px] font-bold tracking-wider">
                🩳 SHORT POSITIONS
              </div>
            </div>
            {shortPositions.map(pos => {
              const asset = ASSETS.find(a => a.id === pos.assetId)
              if (!asset) return null
              const currentPrice = prices[pos.assetId] || 0
              const currentLiability = pos.qty * currentPrice
              const pl = pos.cashReceived - currentLiability
              const plPct = pos.cashReceived > 0 ? (pl / pos.cashReceived) * 100 : 0

              return (
                <div
                  key={pos.id}
                  onClick={() => onSelectAsset?.(pos.assetId)}
                  className={`py-3 px-4 border-b border-[#1a2a3a] flex justify-between items-center ${
                    onSelectAsset ? 'cursor-pointer hover:bg-[#1a2a3a]/50 active:bg-[#1a2a3a]' : ''
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-yellow-500 text-[10px] font-bold px-1.5 py-0.5 bg-yellow-500/20 rounded">
                        SHORT
                      </span>
                      <span className="text-mh-text-bright font-bold text-sm">
                        {asset.name}
                      </span>
                    </div>
                    <div className="text-mh-text-dim text-[11px]">
                      {pos.qty} shares @ ${formatPrice(pos.entryPrice)}
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      Received: {formatCompact(pos.cashReceived)}
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-yellow-500 font-bold text-sm mb-1">
                      -{formatCompact(currentLiability)}
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        plPct >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                      }`}
                    >
                      {plPct >= 0 ? '▲' : '▼'}
                      {plPct >= 0 ? '+' : ''}
                      {plPct.toFixed(1)}%
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      Liability
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {activeInvestments.length > 0 && (
          <div className="border-t border-mh-border">
            <div className="px-4 py-2 bg-[#0a0d10]">
              <div className="text-mh-text-dim text-[10px] font-bold tracking-wider">
                🚀 PRIVATE INVESTMENTS
              </div>
            </div>
            {activeInvestments.map(inv => {
              const daysRemaining = inv.resolvesDay - day
              return (
                <div
                  key={inv.startupId}
                  className="py-3 px-4 border-b border-[#1a2a3a] flex justify-between items-center"
                >
                  <div className="flex-1">
                    <div className="text-mh-news font-bold text-sm mb-1">
                      {inv.startupName}
                    </div>
                    <div className="text-mh-text-dim text-[11px]">
                      Invested Day {inv.investedDay}
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-mh-accent-blue font-bold text-sm mb-1">
                      {formatCompact(inv.amount)}
                    </div>
                    <div className="text-mh-text-dim text-[10px]">
                      {daysRemaining > 0
                        ? `Resolves in ${daysRemaining} day${daysRemaining > 1 ? 's' : ''}`
                        : 'Resolving today'
                      }
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {ownedLifestyle.length > 0 && (
          <div className="border-t border-mh-border">
            <div className="px-4 py-2 bg-[#0a0d10]">
              <div className="text-mh-text-dim text-[10px] font-bold tracking-wider">
                🏠 LIFESTYLE ASSETS
              </div>
            </div>
            {ownedLifestyle.map(owned => {
              const asset = LIFESTYLE_ASSETS.find(a => a.id === owned.assetId)
              if (!asset) return null
              const currentPrice = lifestylePrices[owned.assetId] || asset.basePrice
              const profitLoss = currentPrice - owned.purchasePrice
              const profitLossPct = ((currentPrice / owned.purchasePrice) - 1) * 100
              const pctOfPortfolio = portfolioValue > 0 ? (currentPrice / portfolioValue) * 100 : 0

              return (
                <div
                  key={owned.assetId}
                  onClick={() => onSelectLifestyle?.(owned.assetId)}
                  className={`py-3 px-4 border-b border-[#1a2a3a] flex justify-between items-center ${
                    onSelectLifestyle ? 'cursor-pointer hover:bg-[#1a2a3a]/50 active:bg-[#1a2a3a]' : ''
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <AssetSprite id={asset.id} />
                      <span className="text-mh-text-bright font-bold text-sm">
                        {asset.name}
                      </span>
                      {asset.riskTier && (
                        <span
                          className="text-[9px] px-1.5 py-0.5 rounded font-bold"
                          style={{
                            color: RISK_TIER_COLORS[asset.riskTier],
                            background: `${RISK_TIER_COLORS[asset.riskTier]}20`,
                          }}
                        >
                          {RISK_TIER_LABELS[asset.riskTier]}
                        </span>
                      )}
                    </div>
                    <div className="text-mh-text-dim text-[11px]">
                      Bought Day {owned.purchaseDay} for {formatLargePrice(owned.purchasePrice)}
                    </div>
                    {asset.category === 'private_equity' && (
                      <div className="text-yellow-400 text-[11px] font-medium mt-0.5">
                        {getPEAbilityDescription(asset.id, asset.dailyReturn)}
                      </div>
                    )}
                    <div className="mt-1.5 h-1 bg-[#1a2a3a] rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-mh-accent-blue"
                        style={{ width: `${Math.min(pctOfPortfolio, 100)}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-mh-accent-blue font-bold text-sm mb-1">
                      {formatLargePrice(currentPrice)}
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        profitLossPct >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'
                      }`}
                    >
                      {profitLossPct >= 0 ? '▲' : '▼'}
                      {profitLossPct >= 0 ? '+' : ''}
                      {profitLossPct.toFixed(1)}%
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      {pctOfPortfolio.toFixed(1)}% of portfolio
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {ownedLuxury.length > 0 && (
          <div className="border-t border-mh-border">
            <div className="px-4 py-2 bg-[#0a0d10]">
              <div className="text-purple-400 text-[10px] font-bold tracking-wider">
                ✨ LUXURY ASSETS
              </div>
            </div>
            {ownedLuxury.map(luxuryId => {
              const asset = getLuxuryAsset(luxuryId)
              if (!asset) return null
              const currentValue = asset.basePrice
              const sellValue = Math.floor(currentValue * 0.80)
              const pctOfPortfolio = portfolioValue > 0 ? (currentValue / portfolioValue) * 100 : 0

              return (
                <div
                  key={luxuryId}
                  onClick={() => onSelectLuxury?.(luxuryId)}
                  className={`py-3 px-4 border-b border-[#1a2a3a] flex justify-between items-center ${
                    onSelectLuxury ? 'cursor-pointer hover:bg-[#1a2a3a]/50 active:bg-[#1a2a3a]' : ''
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <AssetSprite id={asset.id} />
                      <span className="text-mh-text-bright font-bold text-sm">
                        {asset.name}
                      </span>
                    </div>
                    <div className="text-mh-text-dim text-[11px]">
                      {asset.dailyCost > 0 ? `${formatLargePrice(asset.dailyCost)}/day upkeep` : 'No upkeep'}
                    </div>
                    <div className="mt-1.5 h-1 bg-[#1a2a3a] rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-purple-500"
                        style={{ width: `${Math.min(pctOfPortfolio, 100)}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-purple-400 font-bold text-sm mb-1">
                      {formatLargePrice(currentValue)}
                    </div>
                    <div className="text-mh-loss-red text-xs font-bold">
                      Sells for {formatLargePrice(sellValue)}
                    </div>
                    <div className="text-mh-text-dim text-[10px] mt-0.5">
                      {pctOfPortfolio.toFixed(1)}% of portfolio
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="p-4 border-t border-mh-border flex justify-between items-center bg-[#0a0f14]">
          <div className="text-mh-text-dim font-bold">NET WORTH</div>
          <div className="text-right">
            <div className="text-mh-text-bright font-bold text-lg">
              {formatCompact(netWorth)}
            </div>
            <div className="text-mh-text-dim text-[10px] mt-0.5">
              {formatCompact(cash)} cash
              {activeInvestments.length > 0 && (
                <span className="text-mh-news"> + {formatCompact(activeInvestments.reduce((sum, inv) => sum + inv.amount, 0))} startups</span>
              )}
              {ownedLifestyle.length > 0 && (
                <span className="text-mh-accent-blue"> + {formatCompact(ownedLifestyle.reduce((sum, owned) => sum + (lifestylePrices[owned.assetId] || 0), 0))} lifestyle</span>
              )}
              {ownedLuxury.length > 0 && (
                <span className="text-purple-400"> + {formatCompact(ownedLuxury.reduce((sum, id) => {
                  const asset = getLuxuryAsset(id)
                  return sum + (asset?.basePrice || 0)
                }, 0))} luxury</span>
              )}
              {leveragedPositions.length > 0 && (
                <span className="text-mh-accent-blue">
                  {' '}+ {formatCompact(leveragedPositions.reduce((sum, pos) => {
                    const currentValue = pos.qty * (prices[pos.assetId] || 0)
                    return sum + (currentValue - pos.debtAmount)
                  }, 0))} leveraged
                </span>
              )}
              {shortPositions.length > 0 && (() => {
                const shortPL = shortPositions.reduce((sum, pos) => {
                  return sum + (pos.cashReceived - pos.qty * (prices[pos.assetId] || 0))
                }, 0)
                return (
                  <span className={shortPL >= 0 ? 'text-mh-profit-green' : 'text-mh-loss-red'}>
                    {' '}{shortPL >= 0 ? '+' : '-'} {formatCompact(Math.abs(shortPL))} short
                  </span>
                )
              })()}
            </div>
          </div>
        </div>

        <button className="menu-recap w-full py-3" role="switch" aria-checked={showPortfolioBeforeAdvance} onClick={() => setShowPortfolioBeforeAdvance(!showPortfolioBeforeAdvance)}>
          Show portfolio before advancing
          <span aria-hidden="true">{showPortfolioBeforeAdvance ? 'ON' : 'OFF'}</span>
        </button>
        <button className="arcade-key" onClick={portfolioAdvancePending ? confirmAdvance : () => setShowPortfolio(false)}>
          {portfolioAdvancePending ? (day >= gameDuration ? 'Finish' : 'Advance ▶') : 'Back to market'}
        </button>
      </div>
    </GameDialog>
  )
}
