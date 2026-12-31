'use client'

import type { ReactNode } from 'react'
import { useGame } from '@/hooks/useGame'
import { quoteMargin, quoteSale, quoteShort } from '@/lib/game/trades'
import { formatBalance as money, formatTradeAmount, formatTradeReturn } from '@/lib/utils/formatMoney'
import { ASSETS } from '@/lib/game/assets'
import { getLifestyleAsset, getLuxuryAsset, getPEAbilities } from '@/lib/game/lifestyleAssets'
import { getBalances, getOwnedLifestyleValue, hasPositions } from '@/lib/game/portfolio'
import type { LuxuryAssetId } from '@/lib/game/types'
import { GameDialog } from './ArcadePanel'
import { AssetSprite } from './AssetSprite'

function Gain({ amount, cost }: { amount: number; cost?: number }) {
  const cents = Math.round(amount * 100)
  const percent = cost && cost > 0 ? amount / cost * 100 : 0
  return (
    <span className="portfolio-gain" data-sign={Math.sign(cents)}>
      {cents === 0 && cost ? 'Break even' : money(amount, true)}
      {cents !== 0 && percent !== 0 && <> <span>({formatTradeReturn(percent, false)})</span></>}
    </span>
  )
}

function PositionResult({ profitLoss, profitLossPct }: { profitLoss: number; profitLossPct: number }) {
  return (
    <span className="portfolio-gain" data-sign={Math.sign(profitLoss)}>
      {profitLoss === 0 ? 'Break even' : <>{formatTradeAmount(profitLoss, true)} <span>({formatTradeReturn(profitLossPct, false)})</span></>}
    </span>
  )
}

function UnitPrices({ average, price }: { average: number; price: number }) {
  const paid = money(average)
  const current = money(price)
  if (!average || paid === current) return <span>{current} each</span>
  return <><span>Avg {paid}</span> <span>Now {current}</span></>
}

function Group({ title, count, label, children }: {
  title: string
  count: number
  label: ReactNode
  children: ReactNode
}) {
  if (!count) return null
  return (
    <section className="portfolio-group">
      <header>
        <h3>{title} <span>({count})</span></h3>
        <span>{label}</span>
      </header>
      <ul>{children}</ul>
    </section>
  )
}

function Holding({ sprite, name, badge, detail, value, result, onOpen }: {
  sprite: string
  name: string
  badge?: string
  detail: ReactNode
  value: ReactNode
  result: ReactNode
  onOpen?: () => void
}) {
  const content = (
    <>
      <AssetSprite id={sprite} />
      <span className="portfolio-asset">
        <strong>{name}{badge && <span className="portfolio-qty">{badge}</span>}</strong>
        <span>{detail}</span>
      </span>
      <span className="portfolio-value">
        <strong>{value}</strong>
        {result}
      </span>
    </>
  )
  return (
    <li>
      {onOpen ? (
        <button type="button" className="portfolio-row" onClick={onOpen} aria-haspopup="dialog">
          {content}
          <svg width="8" height="14" viewBox="0 0 8 14" fill="currentColor" aria-hidden="true">
            <path d="M0 0h3v3h3v2h2v4H6v2H3v3H0v-3h2V8h3V6H2V3H0z" />
          </svg>
        </button>
      ) : <div className="portfolio-row">{content}</div>}
    </li>
  )
}

interface PortfolioOverlayProps {
  onSelectAsset: (assetId: string, positionId?: string) => void
  onSelectLifestyle: (assetId: string) => void
  onSelectLuxury: (assetId: LuxuryAssetId) => void
}

export function PortfolioOverlay({ onSelectAsset, onSelectLifestyle, onSelectLuxury }: PortfolioOverlayProps) {
  const game = useGame()
  if (!game.showPortfolio) return null

  const {
    cash, creditCardDebt, trustFundBalance, holdings, prices, getAvgCost,
    leveragedPositions, shortPositions, activeInvestments, ownedLifestyle, lifestylePrices, ownedLuxury,
    day, gameDuration, setShowPortfolio, showPortfolioBeforeAdvance, setShowPortfolioBeforeAdvance,
    portfolioAdvancePending, confirmAdvance,
  } = game
  const close = () => setShowPortfolio(false)
  const { portfolio, netWorth } = getBalances(game)
  const market = ASSETS.filter(asset => holdings[asset.id] > 0).map(({ id, name }) => {
    const qty = holdings[id]
    const price = prices[id]
    const avg = getAvgCost(id)
    const sale = quoteSale(qty, qty, price, game.costBasis[id])
    return { id, name, qty, price, avg, sale, value: sale.value }
  }).sort((a, b) => b.value - a.value)
  const marketGain = market.reduce((sum, item) => sum + item.sale.profitLoss, 0)
  const lifestyle = ownedLifestyle.flatMap(owned => {
    const asset = getLifestyleAsset(owned.assetId)
    return asset ? [{ ...owned, asset, value: getOwnedLifestyleValue(owned, lifestylePrices, asset.basePrice) }] : []
  }).sort((a, b) => b.value - a.value)

  return (
    <GameDialog
      title={<>Portfolio <span className={portfolio < 0 ? 'play-danger' : ''}>{money(portfolio)}</span></>}
      art="portfolio"
      className="play-summary play-portfolio"
      onClose={close}
    >
      <div className="play-scroll">
        <dl className="play-metrics">
          <div><dt>Cash</dt><dd>{money(cash)}</dd></div>
          {trustFundBalance > 0 && <div><dt>Trust</dt><dd>{money(trustFundBalance)}</dd></div>}
          <div><dt>Card debt</dt><dd className={creditCardDebt > 0 ? 'play-danger' : ''}>{money(-creditCardDebt)}</dd></div>
          <div><dt>Net worth</dt><dd className={netWorth < 0 ? 'play-danger' : ''}>{money(netWorth)}</dd></div>
        </dl>

        {!hasPositions(game) && (
          <div className="portfolio-empty">
            <AssetSprite id="cash" />
            <h3>No holdings yet</h3>
            <p>Choose an asset on the market, then tap Buy.</p>
          </div>
        )}

        <Group title="Market" count={market.length} label={market.length > 1
          ? <>Since purchase <Gain amount={marketGain} /></> : 'Value & return'}>
          {market.map(({ id, name, qty, price, avg, sale, value }) => (
            <Holding key={id} sprite={id} name={name} badge={'×' + qty.toLocaleString('en-US')}
              detail={<UnitPrices average={avg} price={price} />}
              value={money(value)} result={avg > 0 && <PositionResult {...sale} />}
              onOpen={() => onSelectAsset(id)} />
          ))}
        </Group>

        <Group title="Margin" count={leveragedPositions.length} label="Gain / loss on cash down">
          {leveragedPositions.map(pos => {
            const asset = ASSETS.find(a => a.id === pos.assetId)
            if (!asset) return null
            const result = quoteMargin(pos, prices[pos.assetId])
            const { downPayment, debtAmount, equity } = result
            return (
              <Holding key={pos.id} sprite={asset.id} name={asset.name} badge={pos.leverage + '× margin'}
                detail={<>{pos.qty.toLocaleString('en-US')} at {formatTradeAmount(pos.entryPrice)}<br />
                  {formatTradeAmount(downPayment)} down<br />Debt {formatTradeAmount(debtAmount)}</>}
                value={<PositionResult {...result} />}
                result={equity < 0
                  ? <span className="play-danger">{formatTradeAmount(-equity)} due on close</span>
                  : <span>{formatTradeAmount(equity)} back on close</span>}
                onOpen={() => onSelectAsset(asset.id, pos.id)} />
            )
          })}
        </Group>

        <Group title="Shorts" count={shortPositions.length} label="Gain / loss">
          {shortPositions.map(pos => {
            const asset = ASSETS.find(a => a.id === pos.assetId)
            if (!asset) return null
            const result = quoteShort(pos, prices[pos.assetId])
            return (
              <Holding key={pos.id} sprite={asset.id} name={asset.name}
                detail={<>{pos.qty.toLocaleString('en-US')} at {money(pos.entryPrice)}<br />Sold for {money(pos.cashReceived)}</>}
                value={<PositionResult {...result} />}
                result={<span>Cover {formatTradeAmount(result.value)}</span>}
                onOpen={() => onSelectAsset(asset.id, pos.id)} />
            )
          })}
        </Group>

        <Group title="Startups" count={activeInvestments.length} label="Invested">
          {activeInvestments.map(inv => (
            <Holding key={inv.startupId} sprite="cash" name={inv.startupName}
              detail={'Invested day ' + inv.investedDay} value={money(inv.amount)}
              result={<span>{inv.resolvesDay > day ? 'Resolves day ' + inv.resolvesDay : 'Resolves today'}</span>} />
          ))}
        </Group>

        {(['property', 'private_equity'] as const).map(category => {
          const items = lifestyle.filter(item => item.asset.category === category)
          return (
            <Group key={category} title={category === 'property' ? 'Properties' : 'Private equity'}
              count={items.length} label="Market value">
              {items.map(({ asset, value, purchaseDay, purchasePrice }) => {
                const abilities = getPEAbilities(asset.id)
                return (
                  <Holding key={asset.id} sprite={asset.id} name={asset.name}
                    detail={<>Paid {money(purchasePrice)} on day {purchaseDay}
                      <span className="portfolio-perk">{money(asset.dailyReturn * purchasePrice)}/day income</span>
                      {abilities.length > 0 && <span className="portfolio-perk">{abilities.map(a => a.name).join(' · ')}</span>}
                    </>}
                    value={money(value)} result={<Gain amount={value - purchasePrice} cost={purchasePrice} />}
                    onOpen={() => onSelectLifestyle(asset.id)} />
                )
              })}
            </Group>
          )
        })}

        <Group title="Luxury" count={ownedLuxury.length} label="Value">
          {ownedLuxury.map(id => {
            const asset = getLuxuryAsset(id)
            if (!asset) return null
            const upkeep = asset.dailyCost
            return (
              <Holding key={id} sprite={id} name={asset.name}
                detail={upkeep ? money(Math.abs(upkeep)) + (upkeep > 0 ? '/day upkeep' : '/day income') : 'No upkeep'}
                value={money(asset.basePrice)} result={<span>Sells for {money(Math.floor(asset.basePrice * 0.8))}</span>}
                onOpen={() => onSelectLuxury(id)} />
            )
          })}
        </Group>
      </div>

      <footer>
        <button type="button" className="menu-recap" role="switch" aria-checked={showPortfolioBeforeAdvance}
          onClick={() => setShowPortfolioBeforeAdvance(!showPortfolioBeforeAdvance)}>
          Show before next day
          <span aria-hidden="true">{showPortfolioBeforeAdvance ? 'ON' : 'OFF'}</span>
        </button>
        <button type="button" className="arcade-key" onClick={portfolioAdvancePending ? confirmAdvance : close}>
          {portfolioAdvancePending ? (day >= gameDuration ? 'Finish' : 'Advance ▶') : 'Back to market'}
        </button>
      </footer>
    </GameDialog>
  )
}
