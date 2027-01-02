'use client'

import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react'
import { useGame } from '@/hooks/useGame'
import { BASE_DAILY_MARKET_LIMIT } from '@/lib/game/portfolio'
import { formatBalance } from '@/lib/utils/formatMoney'
import { ArcadeDialog } from './ArcadePanel'
import { AssetSprite } from './AssetSprite'
import { capture } from '@/lib/posthog'

const TUTORIAL_KEY = 'mh-tutorial-seen'

export function markTutorialSeen() {
  try { localStorage.setItem(TUTORIAL_KEY, '1') } catch {}
}

export function isTutorialSeen(): boolean {
  try { return localStorage.getItem(TUTORIAL_KEY) === '1' } catch { return true }
}

const GUIDE = {
  Basics: [
    ['cash', '$50K cash, $50K debt', 'Debt grows by 1.75% a day. Tap Debt to pay some back.'],
    ['nasdaq', 'Read the news and trade', 'Watch for clues in the headlines. Tap an asset to buy or sell. Rumors can go either way.'],
    ['gold', 'Advance the day', 'Next Day changes prices, triggers events and collects rent.'],
    ['btc', 'Finish above $0', 'Your net worth is cash plus assets minus debt. At zero you break even.'],
  ],
  Strategies: [
    ['tesla', 'Trading on margin', 'At 10×, a 5% price drop costs half your down payment. Close settles the loan. Any shortfall comes from cash, then your card.'],
    ['btc', 'Daily market limit', `Buys and shorts share ${formatBalance(BASE_DAILY_MARKET_LIMIT)} a day plus your positive net worth. The full trade counts, including borrowed money. Closing a position doesn’t refill the limit.`],
    ['miami_condo', 'Collect rent', 'Buy property for recurring income. You earn rent each day you own it.'],
    ['biotech', 'Back a startup', 'A startup can return ten times your investment. It can also go to zero.'],
    ['pe_capitol_consulting', 'Buy private equity', 'Unlock lobbying and other ways to move the market. Each scheme has a 20% chance to backfire.'],
  ],
}

export function HowToPlayModal({ onClose }: { onClose: () => void }) {
  const [chapter, setChapter] = useState<keyof typeof GUIDE>('Basics')
  return (
    <ArcadeDialog art="guide" title="How to play" className="settings-guide" onClose={onClose}>
      <div className="menu-options menu-tabs" role="group" aria-label="Guide chapter">
        {(['Basics', 'Strategies'] as const).map(name => (
          <button key={name} aria-pressed={chapter === name} onClick={() => setChapter(name)}>{name}</button>
        ))}
      </div>
      <div className="menu-stack">
        <ol key={chapter} className="menu-rows" tabIndex={0} aria-label={chapter}>
          {GUIDE[chapter].map(([sprite, title, text]) => (
            <li key={sprite}>
              <AssetSprite id={sprite} />
              <div><strong>{title}</strong><p>{text}</p></div>
            </li>
          ))}
        </ol>
        <button className="arcade-key" onClick={onClose}>Got it</button>
      </div>
    </ArcadeDialog>
  )
}

interface TutorialStep {
  targetId: string
  title: string
  description: string
  position: 'top' | 'bottom' | 'left' | 'right'
  interactive?: boolean
  waitForAction?: 'trade'
}

const TUTORIAL_STEPS: TutorialStep[] = [
  {
    targetId: 'tutorial-day-counter',
    title: 'Day Counter',
    description: 'Finish above $0 after debt to win. Each turn moves the market one day.',
    position: 'bottom',
  },
  {
    targetId: 'tutorial-cash',
    title: 'Your Cash',
    description: 'Spending power. You start with $50,000 to invest.',
    position: 'bottom',
  },
  {
    targetId: 'tutorial-debt',
    title: 'Your Debt',
    description: 'You owe $50K at 1.75% daily interest. Tap to repay. Ignore it and it snowballs fast.',
    position: 'bottom',
  },
  {
    targetId: 'tutorial-net-worth',
    title: 'Net Worth',
    description: 'Net Worth = cash + assets - debt.',
    position: 'bottom',
  },
  {
    targetId: 'tutorial-news',
    title: 'News Feed',
    description: 'Scroll for more headlines. Tap the panel to expand it, then pick a story. Rumors hint at what might move next.',
    position: 'bottom',
  },
  {
    targetId: 'tutorial-price-section',
    title: 'Price Movement',
    description: 'Green means up. Red means down. Scroll for more assets. Tap one for its chart and trade options.',
    position: 'bottom',
  },
  {
    targetId: 'tutorial-next-day',
    title: 'Next Day',
    description: 'Ready? This advances the game. No going back. Good luck.',
    position: 'top',
  },
]

interface TooltipPosition {
  top: number
  left: number
  arrowPosition: 'top' | 'bottom' | 'left' | 'right'
}

function calculateTooltipPosition(
  targetRect: DOMRect,
  position: 'top' | 'bottom' | 'left' | 'right',
  tooltipWidth: number,
  tooltipHeight: number,
  containerWidth: number,
  containerHeight: number,
  insets = { top: 16, right: 16, bottom: 16, left: 16 }
): TooltipPosition {
  const padding = 12
  const arrowSize = 8

  let top = 0
  let left = 0

  switch (position) {
    case 'top':
      top = targetRect.top - tooltipHeight - arrowSize - padding
      left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2
      break
    case 'bottom':
      top = targetRect.bottom + arrowSize + padding
      left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2
      break
    case 'left':
      top = targetRect.top + targetRect.height / 2 - tooltipHeight / 2
      left = targetRect.left - tooltipWidth - arrowSize - padding
      break
    case 'right':
      top = targetRect.top + targetRect.height / 2 - tooltipHeight / 2
      left = targetRect.right + arrowSize + padding
      break
  }

  // Clamp to container safe area (fixed positioning is relative to .phone-container due to its transform)
  left = Math.max(insets.left, Math.min(left, containerWidth - tooltipWidth - insets.right))
  top = Math.max(insets.top, Math.min(top, containerHeight - tooltipHeight - insets.bottom))

  return { top, left, arrowPosition: position }
}

export function InteractiveTutorial({ onClose }: { onClose: () => void }) {
  const [currentStep, setCurrentStep] = useState(0)
  useEffect(() => { capture('tutorial_started') }, [])
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [tooltipPos, setTooltipPos] = useState<TooltipPosition | null>(null)
  const [waitingForTradeClose, setWaitingForTradeClose] = useState(false)

  // Get game state to detect when user makes a trade
  const selectedAsset = useGame(state => state.selectedAsset)
  const holdings = useGame(state => state.holdings)
  const initialHoldingsRef = useRef<Record<string, number>>({})

  const step = TUTORIAL_STEPS[currentStep]
  const isLastStep = currentStep === TUTORIAL_STEPS.length - 1
  const isInteractiveStep = step?.interactive === true
  const isWaitingForTrade = step?.waitForAction === 'trade'

  // Track when user opens the trade sheet during interactive step
  useEffect(() => {
    if (isWaitingForTrade && selectedAsset) {
      // User opened trade sheet, save current holdings
      initialHoldingsRef.current = { ...holdings }
      setWaitingForTradeClose(true)
    }
  }, [isWaitingForTrade, selectedAsset, holdings])

  // Detect when trade sheet closes after user interacted
  useEffect(() => {
    if (waitingForTradeClose && !selectedAsset) {
      // Trade sheet closed - check if they bought something
      const didBuy = Object.keys(holdings).some(
        key => (holdings[key] || 0) > (initialHoldingsRef.current[key] || 0)
      )

      if (didBuy) {
        // They made a purchase! Advance to next step
        setWaitingForTradeClose(false)
        setCurrentStep(prev => prev + 1)
      } else {
        // They closed without buying, keep waiting
        setWaitingForTradeClose(false)
      }
    }
  }, [waitingForTradeClose, selectedAsset, holdings])

  const lastRectRef = useRef<{ left: number; top: number; width: number; height: number } | null>(null)

  const updatePosition = useCallback(() => {
    if (!step) return

    // The .phone-container has transform: translateZ(0) which makes fixed elements
    // position relative to it, not the viewport. We need container-relative coords.
    const container = document.querySelector('.phone-container')
    const containerRect = container?.getBoundingClientRect()
    const offsetLeft = containerRect?.left ?? 0
    const offsetTop = containerRect?.top ?? 0
    const containerWidth = containerRect?.width ?? window.innerWidth
    const containerHeight = containerRect?.height ?? window.innerHeight

    // Find visible element
    let target: HTMLElement | null = null
    const candidates = Array.from(document.querySelectorAll<HTMLElement>(`[id="${step.targetId}"]`))
    for (let i = 0; i < candidates.length; i++) {
      const r = candidates[i].getBoundingClientRect()
      if (r.width > 0 && r.height > 0) {
        target = candidates[i]
        break
      }
    }
    if (!target) target = document.getElementById(step.targetId)
    if (target) {
      const viewportRect = target.getBoundingClientRect()
      const left = viewportRect.left - offsetLeft
      const top = viewportRect.top - offsetTop
      const width = viewportRect.width
      const height = viewportRect.height
      const prev = lastRectRef.current
      if (
        prev &&
        Math.abs(prev.left - left) < 0.5 &&
        Math.abs(prev.top - top) < 0.5 &&
        Math.abs(prev.width - width) < 0.5 &&
        Math.abs(prev.height - height) < 0.5
      ) {
        return
      }
      lastRectRef.current = { left, top, width, height }
      const rect = new DOMRect(left, top, width, height)
      setTargetRect(rect)

      const tooltipWidth = Math.min(280, containerWidth - 32)
      const tooltipHeight = tooltipRef.current?.offsetHeight ?? 160
      const gameEl = document.querySelector('.arcade-game')
      const gameStyle = gameEl ? getComputedStyle(gameEl) : null
      const insets = {
        top: Math.max(16, (parseFloat(gameStyle?.paddingTop ?? '') || 0) + 4),
        right: Math.max(16, (parseFloat(gameStyle?.paddingRight ?? '') || 0) + 4),
        bottom: Math.max(16, (parseFloat(gameStyle?.paddingBottom ?? '') || 0) + 4),
        left: Math.max(16, (parseFloat(gameStyle?.paddingLeft ?? '') || 0) + 4),
      }
      const pos = calculateTooltipPosition(rect, step.position, tooltipWidth, tooltipHeight, containerWidth, containerHeight, insets)
      setTooltipPos(pos)
    }
  }, [step])

  useLayoutEffect(() => {
    lastRectRef.current = null
    // On replay the market may already be scrolled past the first quote.
    if (step.targetId === 'tutorial-price-section') {
      document.getElementById(step.targetId)?.scrollIntoView({ block: 'nearest' })
    }
    let rafId = 0
    const schedule = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updatePosition)
    }
    updatePosition()

    window.addEventListener('resize', schedule)
    window.addEventListener('scroll', schedule, true)

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(schedule)
      const container = document.querySelector('.phone-container')
      if (container) ro.observe(container)
      if (step) {
        const target = document.getElementById(step.targetId)
        if (target) ro.observe(target)
      }
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('scroll', schedule, true)
      ro?.disconnect()
    }
  }, [updatePosition, step])

  const handleNext = () => {
    // Don't allow manual advance during trade step if waiting
    if (isWaitingForTrade && !waitingForTradeClose) {
      return
    }

    if (isLastStep) {
      capture('tutorial_completed', { steps_viewed: currentStep + 1, skipped: false })
      markTutorialSeen()
      onClose()
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handleSkip = () => {
    capture('tutorial_completed', { steps_viewed: currentStep + 1, skipped: true })
    markTutorialSeen()
    onClose()
  }

  // Don't render overlay while trade sheet is open during interactive step
  if (waitingForTradeClose && selectedAsset) {
    return null
  }

  if (!targetRect || !tooltipPos) {
    return null
  }

  const getPointer = () => {
    return { top: '▼', bottom: '▲', left: '▶', right: '◀' }[step.position]
  }

  const pointer = getPointer()

  const highlightPadding = 4
  const highlightLeft = Math.max(0, targetRect.left - highlightPadding)
  const highlightTop = Math.max(0, targetRect.top - highlightPadding)
  const highlightWidth = targetRect.width + highlightPadding * 2 - Math.max(0, highlightPadding - targetRect.left)
  const highlightHeight = targetRect.height + highlightPadding * 2 - Math.max(0, highlightPadding - targetRect.top)

  return (
    <div className="fixed inset-0 z-[9999]" style={{ pointerEvents: isInteractiveStep ? 'none' : 'auto' }}>
      <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
        <defs>
          <mask id="tutorial-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            <rect
              x={highlightLeft}
              y={highlightTop}
              width={highlightWidth}
              height={highlightHeight}
              rx="4"
              fill="black"
            />
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.85)"
          mask="url(#tutorial-mask)"
        />
      </svg>

      <div
        className="absolute rounded"
        style={{
          top: highlightTop,
          left: highlightLeft,
          width: highlightWidth,
          height: highlightHeight,
          border: '2px solid rgba(126, 184, 218, 0.5)',
          boxShadow: '0 0 15px rgba(126, 184, 218, 0.2), 0 0 30px rgba(126, 184, 218, 0.1)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={tooltipRef}
        role="dialog"
        aria-label={step.title}
        aria-modal={!isInteractiveStep}
        onKeyDown={event => {
          if (isInteractiveStep) return
          if (event.key === 'Escape') {
            event.preventDefault()
            handleSkip()
          } else if (event.key === 'Tab') {
            // Only Skip and Next (or the final Start button) are available during a step.
            event.preventDefault()
            const buttons = event.currentTarget.querySelectorAll('button')
            const next = event.target === buttons[0] && buttons.length > 1 ? buttons[1] : buttons[0]
            next.focus()
          }
        }}
        className="game-tutorial absolute bg-[#1a2634] border border-mh-border p-4 rounded-lg max-w-[280px] font-mono"
        style={{
          width: 'min(280px, 100% - 32px)',
          top: tooltipPos.top,
          left: tooltipPos.left,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
          pointerEvents: 'auto',
        }}
      >
        {isLastStep ? (
          <>
            <div className="text-mh-text-main text-sm leading-relaxed mb-4">
              {step.description}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">
                  {pointer}
                </span>
                <span className="text-mh-accent-blue font-bold text-sm glow-text">
                  {step.title}
                </span>
              </div>
              <button
                autoFocus
                onClick={handleNext}
                className="tutorial-continue py-2 px-4 text-xs bg-mh-accent-blue/20 text-mh-accent-blue border border-mh-accent-blue rounded hover:bg-mh-accent-blue/30 transition-colors"
              >
                Start Trading
              </button>
            </div>
          </>
        ) : (
          <>
            {step.title === 'Net Worth' ? (
              <div className="flex items-center justify-between mb-2">
                <span className="text-mh-text-dim text-xs">
                  {currentStep + 1} / {TUTORIAL_STEPS.length}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-mh-accent-blue font-bold text-sm glow-text">
                    {step.title}
                  </span>
                  <span className={`text-xl ${isInteractiveStep ? 'tutorial-finger-tap' : ''}`}>
                    {pointer}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xl ${isInteractiveStep ? 'tutorial-finger-tap' : ''}`}>
                    {pointer}
                  </span>
                  <span className="text-mh-accent-blue font-bold text-sm glow-text">
                    {step.title}
                  </span>
                </div>
                <span className="text-mh-text-dim text-xs">
                  {currentStep + 1} / {TUTORIAL_STEPS.length}
                </span>
              </div>
            )}

            <div className="text-mh-text-main text-sm leading-relaxed mb-4">
              {step.description}
            </div>

            {isInteractiveStep && (
              <div className="text-mh-profit-green text-xs mb-3">
                Click on an asset and buy some shares
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleSkip}
                className="flex-1 py-2 text-xs text-mh-text-dim hover:text-mh-text-main transition-colors"
              >
                Skip Tutorial
              </button>
              {!isInteractiveStep && (
                <button
                  autoFocus
                  onClick={handleNext}
                  className="tutorial-continue flex-1 py-2 text-xs bg-mh-accent-blue/20 text-mh-accent-blue border border-mh-accent-blue rounded hover:bg-mh-accent-blue/30 transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {!isInteractiveStep && (
        <div
          className="absolute inset-0"
          onClick={handleNext}
          style={{ zIndex: -1 }}
        />
      )}
    </div>
  )
}
