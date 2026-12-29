'use client'

import { useEffect } from 'react'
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

function getLabelDisplay(labelType?: NewsLabelType): { text: string; colorClass: string } | null {
  switch (labelType) {
    case 'breaking':
      return { text: '⚡ BREAKING', colorClass: 'text-mh-news' }
    case 'developing':
      return { text: 'DEVELOPING', colorClass: 'text-mh-news' }
    case 'rumor':
      return { text: 'RUMOR', colorClass: 'text-mh-news' }
    case 'scheduled':
      return { text: 'SCHEDULED', colorClass: 'text-mh-news' }
    case 'gossip':
      return { text: 'WALL ST GOSSIP', colorClass: 'text-mh-news' }
    case 'flavor':
      return { text: 'JUST IN', colorClass: 'text-mh-news' }
    case 'study':
      return { text: 'STUDY', colorClass: 'text-mh-news' }
    case 'report':
      return { text: 'REPORT', colorClass: 'text-mh-news' }
    case 'none':
      return null
    case 'news':
    default:
      return { text: 'NEWS', colorClass: 'text-mh-news' }
  }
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

export function NewsPanel() {
  const {
    day,
    todayNews,
    rumors,
    setSelectedNews,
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
    const label = getLabelDisplay(news.labelType)
    return (
      <button
        key={idx}
        onClick={() => setSelectedNews(news)}
        className="block w-full text-left text-[13px] md:text-[15px] leading-snug text-mh-news font-bold hover:brightness-125"
        style={isArcade ? undefined : news.labelType === 'scheduled' ? scheduledGlowStyle : newsGlowStyle}
      >
        {label && <span>{label.text}: </span>}
        {cleanHeadline(news.headline, !!label)}
        {isArcade ? <span className="arcade-info" aria-hidden="true">i</span> :
          label && <span className="text-mh-rumor ml-1 opacity-80">ⓘ</span>}
      </button>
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

  return (
    <div
      id="tutorial-news"
      data-scene={isArcade ? newsScene(ordered[0]?.headline) : undefined}
      className={isArcade ? 'arcade-news arcade-frame' : `px-3 py-2 md:px-4 relative shrink-0 h-[clamp(137px,17dvh,158px)] ${
        isBloomberg
          ? 'bg-black border-b md:border-b-0 border-[#333333] border-l-[3px] border-l-[#ff8c00]'
          : isModern3
            ? 'border-l-[3px] border-l-[#00d4aa] bg-gradient-to-r from-[rgba(0,212,170,0.08)] to-[#0a0d10] rounded-r mx-2 md:mx-0 md:rounded-none md:border-l-0'
            : 'border-b md:border-b-0 border-mh-border border-l-[3px] border-l-mh-accent-blue bg-[#0a0d10]'
      }`}
      style={isModern3 ? { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)' } : undefined}
    >
      <div key={day} className="space-y-1 h-full overflow-y-auto overflow-x-hidden">
        {milestonePhase === 'persist' && activeMilestone && (
          <div
            className="text-sm leading-snug font-bold pb-1.5 mb-1.5 border-b border-mh-border"
            style={{
              color: milestoneColor,
              textShadow: `0 0 8px ${milestoneColor}40`,
            }}
          >
            ★ {activeMilestone.title} — {activeMilestone.scarcityMessage}
          </div>
        )}

        {ordered.slice(0, 2).map(renderNews)}
        {ordered.length > 2 && (
          <details className="space-y-1">
            <summary className="cursor-pointer text-xs text-mh-text-main hover:text-mh-text-bright">
              {ordered.length - 2} MORE
            </summary>
            {ordered.slice(2).map(renderNews)}
          </details>
        )}
        {ordered.length === 0 && milestonePhase === 'idle' && (
          <div className="text-base text-mh-text-dim italic">
            No news or rumors today
          </div>
        )}
      </div>

    </div>
  )
}
