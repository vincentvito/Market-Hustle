import { useEffect, useRef, type CSSProperties } from 'react'
import { useGame } from '@/hooks/useGame'
import { TIER_COLORS, type MilestoneDefinition } from '@/lib/game/milestones'

// Row-major order of the 40px tiles in milestones.png. The last three are particles.
const prizes = ['500k', '1m', '2_5m', '5m', '10m', '25m', '50m', '100m', '250m', '500m', '1b', '10b', '100b']
const dollars = new Intl.NumberFormat('en-US', { notation: 'compact', style: 'currency', currency: 'USD' })
const duration = 2500

function Prize({ id }: { id: string }) {
  const tile = prizes.indexOf(id)
  return <span aria-hidden="true" className="milestone-prize" style={{
    backgroundPosition: `${tile % 4 * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%`,
  }} />
}

export function MilestoneBadge({ milestone }: { milestone: MilestoneDefinition }) {
  return (
    <span className="milestone-badge" style={{ color: TIER_COLORS[milestone.tier] }}>
      <Prize id={milestone.id} />
      <span>
        {milestone.title} <span className="milestone-rank">· {milestone.scarcityMessage}</span>
      </span>
    </span>
  )
}

// Stable trajectories keep the burst intact when the game store updates mid-animation.
const particles = Array.from({ length: 20 }, (_, i) => ({
  '--x': `${(i % 2 ? 1 : -1) * (31 + (i * 11) % 19)}cqw`,
  '--delay': `${140 + i * 58 + i % 3 * 38}ms`,
  '--spin': `${i % 2 ? 1 : -1}turn`,
  '--lift': `${10 + (i * 13) % 31}cqh`,
} as CSSProperties))

export function MilestoneBanner({ milestone, isArcade = true }: { milestone: MilestoneDefinition; isArcade?: boolean }) {
  const { id, title, tier, threshold, scarcityMessage } = milestone
  const blocked = useGame(state => !!(
    state.activeCelebration ||
    state.pendingStartupOffer ||
    state.activePEExitOffer ||
    state.pendingEncounter ||
    state.pendingElection ||
    state.pendingLiquidation ||
    state.showPortfolio
  ))
  const remainingRef = useRef(duration)
  const startedAtRef = useRef<number | null>(null)

  useEffect(() => {
    remainingRef.current = duration
    startedAtRef.current = null
  }, [id])

  useEffect(() => {
    if (blocked) {
      if (startedAtRef.current !== null) {
        remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAtRef.current))
        startedAtRef.current = null
      }
      return
    }
    startedAtRef.current = Date.now()
    const timer = setTimeout(() => {
      useGame.setState({ milestonePhase: 'persist' })
    }, remainingRef.current)
    return () => {
      clearTimeout(timer)
      if (startedAtRef.current !== null) {
        remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAtRef.current))
        startedAtRef.current = null
      }
    }
  }, [id, blocked])

  return (
    <span
      className={isArcade ? 'milestone arcade-frame' : 'milestone'}
      data-tier={tier}
      data-prize={id}
      style={{
        '--line': TIER_COLORS[tier],
        '--duration': `${duration}ms`,
        animationPlayState: blocked ? 'paused' : 'running',
      } as CSSProperties}
      aria-hidden="true"
    >
      <span className="milestone-sky" />
      <span className="milestone-burst">
        {particles.map((style, i) => <span key={i} style={{ ...style, animationPlayState: blocked ? 'paused' : 'running' }} />)}
      </span>
      <span className="milestone-emblem">
        <span className="milestone-wings" />
        <Prize id={id} />
      </span>
      <span className="milestone-title" style={{ '--letters': title.length } as CSSProperties}>{title}</span>
      <span className="milestone-caption">
        <span>{dollars.format(threshold)}</span>
        {scarcityMessage}
      </span>
    </span>
  )
}
