'use client'

import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import { ASSETS } from '@/lib/game/assets'
import { newsCopy, outcomeTitle } from '@/lib/game/newsCopy'
import type { MarketForecast, MarketSurprise } from '@/lib/game/types'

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
      <p className="mb-2">These odds show what traders think might happen. The favorite can still lose.</p>
      <ul>
        {forecast.map(({ label, percent }) => (
          <li key={label} data-leading={percent === forecast[0].percent || undefined}>
            <div className="play-split">{outcomeTitle(label)}<strong>{percent}%</strong></div>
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
      <p className="mb-2">The crowd’s top pick lost. Both percentages show the odds before the result.</p>
      <dl>
        <div><dt>Expected</dt><dd className="play-split">{outcomeTitle(favorite.label)}<strong>{favorite.percent}%</strong></dd></div>
        <div><dt>Actual</dt><dd className="play-split">{outcomeTitle(actual.label)}<strong>{actual.percent}%</strong></dd></div>
      </dl>
    </section>
  )
}

export function NewsDetailOverlay() {
  const { selectedNews, setSelectedNews, getPriceChange } = useGame()

  if (!selectedNews) return null

  const { effects, watch, forecast, surprise } = selectedNews
  const moves = Object.fromEntries(Object.keys(effects).map(id => [id, getPriceChange(id)]))
  const { title, summary, analysis } = newsCopy(selectedNews)

  const sortedEffects = Object.entries(moves)
    .map(([id, effect]) => {
      const asset = ASSETS.find(a => a.id === id)
      return { id, name: asset?.name || id.toUpperCase(), effect }
    })
    .sort((a, b) => b.effect - a.effect)

  const gainers = sortedEffects.filter(e => e.effect > 0)
  const losers = sortedEffects.filter(e => e.effect < 0)
  const hasOppositeMove = Object.entries(effects).some(([id, effect]) => {
    const dayMove = moves[id] ?? 0
    return (effect > 0 && dayMove < 0) || (effect < 0 && dayMove > 0)
  })

  return (
    <GameDialog art="news" title={selectedNews.labelType === 'none' ? 'News' : selectedNews.labelType || 'News'} onClose={() => setSelectedNews(null)}>
      <div className="menu-stack">
        <h3 className="play-headline">{title}</h3>
        <div className="play-inset">
          <h4 className="menu-label">What it means</h4>
          <p>{summary}</p>
          {watch && <p className="text-mh-accent-blue mt-2">Watch · {watch}</p>}
        </div>
        {surprise && <SurpriseRecap surprise={surprise} />}
        {forecast && <PredictionMarket forecast={forecast} />}
        {analysis && (
          <details className="play-inset">
            <summary className="cursor-pointer">More context</summary>
            <p className="mt-2">{analysis}</p>
          </details>
        )}
        {[gainers, losers].map((moves, index) => moves.length > 0 && (
          <section key={index}>
            <h4 className="menu-label">{index === 0 ? 'Up today' : 'Down today'}</h4>
            <ul className="menu-rows menu-scores">
              {moves.map(({ id, name, effect }) => (
                <li key={id}><strong>{name}</strong><output data-loss={effect < 0 || undefined}>{effect > 0 ? '+' : ''}{effect.toFixed(1)}%</output></li>
              ))}
            </ul>
          </section>
        ))}
        {hasOppositeMove && (
          <p className="menu-muted">Other news or market swings moved prices the opposite way today.</p>
        )}
        <button className="arcade-key" onClick={() => setSelectedNews(null)}>Back to news</button>
      </div>
    </GameDialog>
  )
}
