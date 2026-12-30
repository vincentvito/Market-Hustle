'use client'

import { useEffect, useState } from 'react'
import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import type { NewsItem, NewsLabelType } from '@/lib/game/types'
import { TIER_COLORS, type MilestoneTier } from '@/lib/game/milestones'

const LABEL_PRIORITY: Record<NewsLabelType | 'undefined', number> = {
  breaking: 0,
  scheduled: 1, // Calendar events (Fed, jobs, GDP) shown prominently
  news: 2,
  developing: 3,
  rumor: 4,
  gossip: 5,   // Wall St Gossip (trading messages) appear below main news
  flavor: 5,   // Flavor events (meme/celebrity) same tier as gossip
  study: 5,    // Study headlines (promoted from flavor)
  report: 5,   // Report headlines (promoted from flavor)
  none: 6,
  undefined: 6, // Treat undefined same as none
}

function getNewsPriority(labelType?: NewsLabelType): number {
  if (labelType === undefined) return LABEL_PRIORITY.undefined
  return LABEL_PRIORITY[labelType]
}

const NEWS_LABELS: Record<NewsLabelType, string> = {
  breaking: '⚡ BREAKING',
  developing: 'DEVELOPING',
  rumor: 'RUMOR',
  scheduled: 'SCHEDULED',
  gossip: 'WALL ST GOSSIP',
  flavor: 'JUST IN',
  study: 'STUDY',
  report: 'REPORT',
  none: '',
  news: 'NEWS',
}

function cleanHeadline(headline: string, hasLabel: boolean): string {
  if (!hasLabel) return headline
  let cleaned = headline.replace(/^(?:🎯|⚠️|📰|🕵️)\s*/, '')
  cleaned = cleaned.replace(/^(BREAKING|DEVELOPING|JUST IN|NEWS|STUDY|REPORT):\s*/, '')
  return cleaned
}

function newsScene(headline = '') {
  if (/\b(oil|opec|crude|shipping|tanker|barrels?|energy)\b/i.test(headline)) return 'oil'
  if (/\b(btc|bitcoin|eth|crypto|altcoins?|ethereum)\b/i.test(headline)) return 'crypto'
  if (/\b(fed|senate|congress|president|rates?|treasury|bank|gdp)\b/i.test(headline)) return 'bank'
  return 'city'
}

function NewsReader({ day, items, onClose }: { day: number; items: NewsItem[]; onClose: () => void }) {
  const setSelectedNews = useGame(state => state.setSelectedNews)

  return (
    <GameDialog art="news" title={`News · Day ${day}`} className="play-news" onClose={onClose}>
      <div className="menu-stack">
        <ul className="play-news-list">
          {items.map((item, index) => {
            const label = NEWS_LABELS[item.labelType ?? 'news']
            return (
              <li key={index}>
                <button type="button" aria-haspopup="dialog" onClick={() => setSelectedNews(item)}>
                  <span>
                    {label && <span className="menu-label">{label}</span>}
                    {cleanHeadline(item.headline, !!label)}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 8 12" fill="currentColor">
                    <path d="M0 0h3v2h2v2h2v4H5v2H3v2H0V9h2V7h2V5H2V3H0z" />
                  </svg>
                </button>
              </li>
            )
          })}
        </ul>
        <button className="arcade-key" onClick={onClose}>Back to market</button>
      </div>
    </GameDialog>
  )
}

export function NewsPanel() {
  const [reading, setReading] = useState(false)
  const {
    day,
    todayNews,
    rumors,
    activeMilestone,
    milestonePhase,
    selectedTheme,
  } = useGame()
  const isArcade = selectedTheme === 'arcade'
  const isModern3 = selectedTheme === 'modern3' || selectedTheme === 'modern3list'
  const isRetro2 = selectedTheme === 'retro2'
  const isBloomberg = selectedTheme === 'bloomberg'

  const newsGlowStyle: React.CSSProperties = isModern3
    ? { textShadow: '0 0 8px rgba(0,212,170,0.4)' }    // #00d4aa
    : isRetro2
      ? { textShadow: '0 0 8px rgba(0,255,136,0.4)' }   // #00ff88
      : isBloomberg
        ? { textShadow: '0 0 8px rgba(255,204,0,0.4)' }  // #ffcc00
        : { textShadow: '0 0 8px rgba(255,170,0,0.4)' }  // #ffaa00
  const scheduledGlowStyle: React.CSSProperties = { textShadow: '0 0 8px rgba(100,180,255,0.4)' }

  useEffect(() => {
    if (milestonePhase === 'takeover') {
      const timer = setTimeout(() => {
        useGame.setState({ milestonePhase: 'persist' })
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [milestonePhase])

  const chainRumors: NewsItem[] = rumors.map(r => ({
    headline: r.rumor,
    effects: {},
    labelType: 'rumor',
    forecast: r.forecast,
    watch: r.watch,
  }))
  const allNews = [...todayNews, ...chainRumors]
    .sort((a, b) => getNewsPriority(a.labelType) - getNewsPriority(b.labelType))
  const main = allNews.find(n => n.labelType === 'breaking' || n.labelType === 'news')
  const clue = allNews.find(n => n.labelType === 'scheduled' || n.labelType === 'rumor')
    ?? allNews.find(n => n.labelType === 'developing')
  const top = [main, clue].filter((n): n is NewsItem => !!n)
  const rest = allNews.filter(n => !top.includes(n))
  const ordered = [...top, ...rest]

  function renderNews(news: NewsItem, idx: number) {
    const label = NEWS_LABELS[news.labelType ?? 'news']
    return (
      <span
        key={idx}
        className="news-preview block text-mh-news font-bold"
        style={isArcade ? undefined : news.labelType === 'scheduled' ? scheduledGlowStyle : newsGlowStyle}
      >
        {label && <span>{label}: </span>}
        {cleanHeadline(news.headline, !!label)}
      </span>
    )
  }

  const milestoneColor = activeMilestone
    ? TIER_COLORS[activeMilestone.tier as MilestoneTier]
    : '#22c55e'

  if (milestonePhase === 'takeover' && activeMilestone) {
    const isImpossible = activeMilestone.tier === 'impossible'
    const isMythic = activeMilestone.tier === 'mythic'
    const isLegendary = activeMilestone.tier === 'legendary'

    return (
      <div
        className={`border-b border-mh-border bg-[#0a0d10] p-3 h-[var(--news-height,clamp(137px,17dvh,158px))] shrink-0 overflow-hidden relative ${
          isImpossible ? 'milestone-flash' : isMythic ? 'milestone-glitch' : ''
        }`}
      >
        <div
          className="absolute inset-0 milestone-pulse-bg"
          style={{ background: milestoneColor }}
        />

        <div className="relative h-full flex flex-col items-center justify-center text-center">
          <div
            className="text-xs tracking-[0.3em] mb-1"
            style={{ color: milestoneColor, opacity: 0.8 }}
          >
            ★ MILESTONE REACHED ★
          </div>
          <div
            className={`text-lg font-bold tracking-wider ${
              isLegendary ? 'milestone-rainbow' :
              isMythic ? 'milestone-glitch-text' :
              'milestone-glow-pulse'
            }`}
            style={{
              color: milestoneColor,
              textShadow: `0 0 20px ${milestoneColor}, 0 0 40px ${milestoneColor}`,
            }}
          >
            {activeMilestone.title}
          </div>
          <div
            className="text-xs mt-2 opacity-70"
            style={{ color: milestoneColor }}
          >
            {activeMilestone.scarcityMessage}
          </div>
        </div>
      </div>
    )
  }

  const panelTheme = isArcade ? 'arcade-news arcade-frame' : `text-[13px] md:text-[15px] leading-snug px-3 py-2 md:px-4 relative h-[clamp(137px,17dvh,158px)] ${
    isBloomberg
      ? 'bg-black border-b md:border-b-0 border-[#333333] border-l-[3px] border-l-[#ff8c00]'
      : isModern3
        ? 'border-l-[3px] border-l-[#00d4aa] bg-gradient-to-r from-[rgba(0,212,170,0.08)] to-[#0a0d10] rounded-r mx-2 md:mx-0 md:rounded-none md:border-l-0'
        : 'border-b md:border-b-0 border-mh-border border-l-[3px] border-l-mh-accent-blue bg-[#0a0d10]'
  }`

  return (
    <>
      <button
        type="button"
        id="tutorial-news"
        aria-haspopup="dialog"
        disabled={!ordered.length}
        onClick={() => setReading(true)}
        data-scene={isArcade ? newsScene(ordered[0]?.headline) : undefined}
        className={`flex flex-col justify-center gap-1 shrink-0 text-left ${panelTheme}`}
        style={isModern3 ? { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)' } : undefined}
      >
        <span
          key={day}
          className="news-feed min-h-0 w-full space-y-1 overflow-y-auto overflow-x-hidden overscroll-y-contain touch-pan-y break-words"
        >
          {milestonePhase === 'persist' && activeMilestone && (
            <span
              className="block font-bold pb-1.5 mb-1.5 border-b border-mh-border"
              style={{
                color: milestoneColor,
                textShadow: `0 0 8px ${milestoneColor}40`,
              }}
            >
              ★ {activeMilestone.title} — {activeMilestone.scarcityMessage}
            </span>
          )}

          {ordered.map(renderNews)}
          {ordered.length === 0 && milestonePhase === 'idle' && (
            <span className="block text-mh-text-dim italic">
              No news or rumors today
            </span>
          )}
        </span>
        {ordered.length > 0 && (
          <span className="news-expand flex shrink-0 items-center gap-1.5 text-mh-accent-blue">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M0 0h6v2H2v4H0zm8 0h6v6h-2V2H8zM0 8h2v4h4v2H0zm12 0h2v6H8v-2h4z" />
            </svg>
            ALL NEWS ({ordered.length})
          </span>
        )}
      </button>
      {reading && <NewsReader day={day} items={ordered} onClose={() => setReading(false)} />}
    </>
  )
}
