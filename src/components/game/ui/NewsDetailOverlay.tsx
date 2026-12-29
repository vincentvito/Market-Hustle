'use client'

import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import { ASSETS } from '@/lib/game/assets'
import { NEWS_EXPLANATIONS } from '@/lib/game/newsExplanations'
import { NEWS_CONTENT } from '@/lib/game/newsContent'
import type { MarketForecast, MarketSurprise } from '@/lib/game/types'

const DYNAMIC_EXPLANATIONS: { prefix: string; explanation: string }[] = [
  {
    prefix: 'PE RETURNS:',
    explanation: "This is PASSIVE INCOME from your Private Equity holdings. You bought PE assets (Blackstone Services, Growth Partners, Apex Media, etc.) in the Lifestyle tab. These PE funds own stakes in real companies. Every day, they generate returns through: (1) Management fees from portfolio companies, (2) Dividends from profitable businesses they own, (3) Realized gains when they sell investments. The amount shown is calculated as ~0.1% of your total PE portfolio value PER DAY. More PE assets = bigger daily passive income. This cash is automatically added to your balance - no action needed."
  },
  {
    prefix: 'RENTAL INCOME:',
    explanation: "This is PASSIVE INCOME from your real estate portfolio. You bought properties (Miami Condo, NYC Penthouse, Monaco Villa, Dubai Palace, etc.) in the Lifestyle tab. Each property generates rental income based on: (1) The property's base rental yield (varies by location and property type), (2) Current market conditions affecting rent prices. The amount shown is your DAILY rental income from ALL properties combined. More properties = bigger daily income. This cash is automatically added to your balance - no action needed. Note: Properties never generate negative income (rent floor is $0)."
  },
  // Luxury asset daily costs
  {
    prefix: 'JET MAINTENANCE:',
    explanation: "Your G650ER private jet requires constant upkeep. This daily cost covers: hangar fees at private terminals, flight crew salaries (pilots, attendants), fuel reserves, mandatory FAA inspections, insurance premiums, and routine maintenance. Owning a jet isn't just the purchase price - it's a lifestyle commitment that costs roughly 1% of the aircraft's value per day to maintain flight-ready status. The benefit? +30% deal frequency from networking at 45,000 feet."
  },
  {
    prefix: 'YACHT UPKEEP:',
    explanation: "Your 85-meter mega yacht is a floating palace that requires a full-time crew of 15+. Daily costs include: captain and crew salaries, docking fees at premium marinas, fuel for generators and propulsion, constant maintenance against saltwater corrosion, insurance, and provisions. A yacht this size costs roughly 1% of its value annually just to keep afloat - that's your daily burn rate. The benefit? -20% discount on all PE purchases from deals made on the high seas."
  },
  {
    prefix: 'TEAM PAYROLL:',
    explanation: "The LA Lakers roster doesn't pay itself. This daily cost covers: player salaries (including max contracts), coaching staff, training personnel, medical team, front office executives, and facility operations at Crypto.com Arena. NBA teams operate at a loss for most owners - the value is in appreciation, championship prestige, and the ultimate status symbol. You own LeBron's legacy team. There's no financial benefit. Just pure flex."
  },
  {
    prefix: 'ART INSURANCE:',
    explanation: "Your Basquiat, Warhol, and Banksy collection requires specialized fine art insurance and climate-controlled storage. Daily costs cover: insurance premiums against theft, damage, and depreciation claims, museum-grade storage facilities, security systems, and periodic authentication and appraisal services. Unlike other luxury assets, art tends to appreciate over time. The benefit? -20% probability of Tax Event encounters - the IRS is less aggressive with collectors who donate to museums."
  },
]

interface NewsContent {
  blurb: string | null
  analysis: string
}

function getNewsContent(headline: string, effects: Record<string, number>, baseHeadline?: string): NewsContent {
  const lookupKey = baseHeadline || headline

  const content = NEWS_CONTENT[lookupKey]
  if (content) {
    const analysis = content.analysis || NEWS_EXPLANATIONS[lookupKey] || generateFallbackAnalysis(effects)
    return {
      blurb: content.blurb || null,
      analysis
    }
  }

  if (NEWS_EXPLANATIONS[lookupKey]) {
    return {
      blurb: null,
      analysis: NEWS_EXPLANATIONS[lookupKey]
    }
  }

  for (const { prefix, explanation } of DYNAMIC_EXPLANATIONS) {
    if (headline.startsWith(prefix)) {
      return {
        blurb: null,
        analysis: explanation
      }
    }
  }

  return {
    blurb: null,
    analysis: generateFallbackAnalysis(effects)
  }
}

function generateFallbackAnalysis(effects: Record<string, number>): string {
  if (Object.keys(effects).length === 0) {
    return 'Watch for the next headline. Prices could move in either direction.'
  }

  const gainers = Object.entries(effects)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])

  const losers = Object.entries(effects)
    .filter(([, v]) => v < 0)
    .sort((a, b) => a[1] - b[1])

  const parts: string[] = []

  if (gainers.length > 0) {
    const topGainers = gainers.slice(0, 3)
    const assetNames = topGainers.map(([id]) => {
      const asset = ASSETS.find(a => a.id === id)
      return asset?.name || id.toUpperCase()
    })

    if (gainers.length === 1) {
      parts.push(`${assetNames[0]} is surging on this news`)
    } else if (gainers.length === 2) {
      parts.push(`${assetNames[0]} and ${assetNames[1]} are rallying hard`)
    } else {
      parts.push(`${assetNames.join(', ')} are all seeing strong gains`)
    }
  }

  if (losers.length > 0) {
    const topLosers = losers.slice(0, 3)
    const assetNames = topLosers.map(([id]) => {
      const asset = ASSETS.find(a => a.id === id)
      return asset?.name || id.toUpperCase()
    })

    if (losers.length === 1) {
      parts.push(`${assetNames[0]} is taking a hit`)
    } else if (losers.length === 2) {
      parts.push(`${assetNames[0]} and ${assetNames[1]} are under pressure`)
    } else {
      parts.push(`${assetNames.join(', ')} are all selling off`)
    }
  }

  if (parts.length === 0) {
    return "The market is processing this development. Stay alert for volatility."
  }

  return parts.join('. ') + '.'
}

function PredictionMarket({ forecast }: { forecast: MarketForecast }) {
  return (
    <section className="play-inset play-forecast">
      <h4 className="menu-label">
        <svg aria-hidden="true" viewBox="0 0 10 10" fill="currentColor">
          <path d="M0 6h2v4H0zM4 3h2v7H4zM8 0h2v10H8z" />
        </svg>
        Prediction market
        <span>Crowd odds</span>
      </h4>
      <ul>
        {forecast.map(({ label, percent }) => (
          <li key={label} data-leading={percent === forecast[0].percent || undefined}>
            <div className="play-split">{label}<strong>{percent}%</strong></div>
            <div className="play-odds-track" aria-hidden="true">
              <div style={{ width: `${percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function SurpriseRecap({ surprise }: { surprise: MarketSurprise }) {
  const { favorite, actual } = surprise
  return (
    <section className="play-inset play-surprise">
      <h4 className="menu-label">
        <svg aria-hidden="true" viewBox="0 0 10 12" fill="currentColor">
          <path d="M5 0h4v2H7v2H5v1h5v2H8v2H6v2H4v1H2v-2h1V8h1V7H0V5h2V3h2V1h1z" />
        </svg>
        Market surprise
      </h4>
      <dl>
        <div><dt>Expected</dt><dd className="play-split">{favorite.label}<strong>{favorite.percent}%</strong></dd></div>
        <div><dt>Actual</dt><dd className="play-split">{actual.label}<strong>{actual.percent}%</strong></dd></div>
      </dl>
    </section>
  )
}

export function NewsDetailOverlay() {
  const { selectedNews, setSelectedNews, getPriceChange } = useGame()

  if (!selectedNews) return null

  const { headline, effects, baseHeadline, watch, forecast, surprise } = selectedNews
  const moves = Object.fromEntries(Object.keys(effects).map(id => [id, getPriceChange(id)]))
  const { blurb, analysis } = getNewsContent(headline, moves, baseHeadline)

  const sortedEffects = Object.entries(moves)
    .map(([id, effect]) => {
      const asset = ASSETS.find(a => a.id === id)
      return { id, name: asset?.name || id.toUpperCase(), effect }
    })
    .sort((a, b) => b.effect - a.effect)

  const gainers = sortedEffects.filter(e => e.effect > 0)
  const losers = sortedEffects.filter(e => e.effect < 0)

  return (
    <GameDialog art="news" title={selectedNews.labelType === 'none' ? 'News' : selectedNews.labelType || 'News'} onClose={() => setSelectedNews(null)}>
      <div className="menu-stack">
        <h3 className="play-headline">{headline}</h3>
        {surprise && <SurpriseRecap surprise={surprise} />}
        {blurb && <p className="menu-lead">{blurb}</p>}
        {forecast && <PredictionMarket forecast={forecast} />}
        <div className="play-inset">
          <h4 className="menu-label">Market analysis</h4>
          <p>{analysis}</p>
          {watch && <p className="text-mh-accent-blue mt-2">Watch · {watch}</p>}
        </div>
        {[gainers, losers].map((moves, index) => moves.length > 0 && (
          <section key={index}>
            <h4 className="menu-label">{index === 0 ? 'Gainers' : 'Losers'}</h4>
            <ul className="menu-rows menu-scores">
              {moves.map(({ id, name, effect }) => (
                <li key={id}><strong>{name}</strong><output data-loss={effect < 0 || undefined}>{effect > 0 ? '+' : ''}{effect.toFixed(1)}%</output></li>
              ))}
            </ul>
          </section>
        ))}
        <button className="arcade-key" onClick={() => setSelectedNews(null)}>Back to market</button>
      </div>
    </GameDialog>
  )
}
