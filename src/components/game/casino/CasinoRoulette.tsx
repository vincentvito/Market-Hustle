'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { AssetSprite } from '../ui/AssetSprite'
import { useGame } from '@/hooks/useGame'
import { getAvailableCash } from '@/lib/game/portfolio'
import { capture } from '@/lib/posthog'
import { resolveRoulette } from '@/lib/game/encounters'
import type { EncounterResult } from '@/lib/game/encounters'
import type { RouletteColor } from '@/lib/game/types'

// Red numbers on a European roulette wheel
const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]

function getNumberColor(n: number): 'red' | 'black' | 'green' {
  if (n === 0) return 'green'
  return RED_NUMBERS.includes(n) ? 'red' : 'black'
}

// Spinning animation — numbers cycle fast then slow to result
function RouletteSpinner({
  betAmount,
  selectedColor,
  onSpinComplete,
}: {
  betAmount: number
  selectedColor: RouletteColor
  onSpinComplete: (result: EncounterResult) => void
}) {
  const [displayNumber, setDisplayNumber] = useState(0)
  const [phase, setPhase] = useState<'fast' | 'slowing' | 'done'>('fast')
  const resultRef = useRef<EncounterResult | null>(null)

  useEffect(() => {
    const result = resolveRoulette('play', selectedColor, betAmount)
    resultRef.current = result
    const targetNumber = result.spinResult ?? 0

    const reducedMotion = useGame.getState().reduceMotion || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setDisplayNumber(targetNumber)
      setPhase('done')
      const doneTimer = setTimeout(() => {
        if (resultRef.current) onSpinComplete(resultRef.current)
      }, 250)
      return () => clearTimeout(doneTimer)
    }

    let intervalId: ReturnType<typeof setInterval> | undefined
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let stepTimer: ReturnType<typeof setTimeout> | undefined
    let disposed = false
    const currentSpeed = 50

    const tick = () => {
      setDisplayNumber(Math.floor(Math.random() * 37))
    }

    intervalId = setInterval(tick, currentSpeed)

    timeoutId = setTimeout(() => {
      if (disposed) return
      setPhase('slowing')
      if (intervalId) clearInterval(intervalId)

      let slowTicks = 0
      const maxSlowTicks = 12
      const speeds = [80, 100, 130, 170, 220, 280, 350, 430, 520, 620, 730, 850]

      const slowTick = () => {
        if (disposed) return
        if (slowTicks < maxSlowTicks - 1) {
          setDisplayNumber(Math.floor(Math.random() * 37))
          slowTicks++
          stepTimer = setTimeout(slowTick, speeds[slowTicks] || 500)
        } else {
          setDisplayNumber(targetNumber)
          setPhase('done')
          stepTimer = setTimeout(() => {
            if (!disposed && resultRef.current) {
              onSpinComplete(resultRef.current)
            }
          }, 800)
        }
      }

      slowTick()
    }, 1000)

    return () => {
      disposed = true
      if (intervalId) clearInterval(intervalId)
      if (timeoutId) clearTimeout(timeoutId)
      if (stepTimer) clearTimeout(stepTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [betAmount, selectedColor, onSpinComplete])

  const color = getNumberColor(displayNumber)
  const bgColorClass =
    color === 'red' ? 'bg-red-600' :
    color === 'green' ? 'bg-green-600' :
    'bg-gray-800'

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="flex flex-col items-center">
        <div className="text-mh-text-dim text-sm mb-6">
          ${betAmount.toLocaleString('en-US')} on {selectedColor.toUpperCase()}
        </div>
        <div
          className={`
            w-32 h-32 rounded-full flex items-center justify-center
            border-4 border-yellow-500 shadow-lg shadow-yellow-500/30
            ${bgColorClass}
            transition-colors duration-75
          `}
        >
          <span className={`text-6xl font-bold font-mono tabular-nums text-white ${phase === 'done' ? 'animate-pulse' : ''}`}>
            {displayNumber}
          </span>
        </div>
        <div className="mt-6 text-mh-news text-lg font-bold">
          {phase === 'done' ? 'LANDED!' : 'SPINNING...'}
        </div>
      </div>
    </div>
  )
}

interface CasinoRouletteProps {
  onBack: () => void
}

export function CasinoRoulette({ onBack }: CasinoRouletteProps) {
  const { cash, shortPositions, applyCasinoResult } = useGame()
  const availableCash = getAvailableCash({ cash, shortPositions })

  const [step, setStep] = useState<'bet' | 'color' | 'spinning' | 'result'>('bet')
  const [bet, setBet] = useState(0)
  const [color, setColor] = useState<RouletteColor | null>(null)
  const [result, setResult] = useState<EncounterResult | null>(null)
  const committedBetRef = useRef(0)

  useEffect(() => {
    return () => {
      if (committedBetRef.current > 0) {
        const lostBet = committedBetRef.current
        committedBetRef.current = 0
        // Already deducted upfront; nothing to refund when leaving mid-spin.
        void lostBet
      }
    }
  }, [])

  const handleBet = (amount: number) => {
    if (amount <= 0 || amount > availableCash) return
    setBet(amount)
    setStep('color')
  }

  const handleColor = (c: RouletteColor) => {
    if (bet <= 0 || bet > availableCash) return
    applyCasinoResult(-bet)
    committedBetRef.current = bet
    setColor(c)
    setStep('spinning')
  }

  const handleSpinComplete = useCallback((r: EncounterResult) => {
    const wager = committedBetRef.current || bet
    committedBetRef.current = 0
    setResult(r)
    applyCasinoResult((r.cashChange ?? 0) + wager)
    capture('casino_game_played', { game: 'roulette', bet: wager, cash_delta: r.cashChange ?? 0 })
    setStep('result')
  }, [applyCasinoResult, bet])

  const handlePlayAgain = () => {
    committedBetRef.current = 0
    setStep('bet')
    setBet(0)
    setColor(null)
    setResult(null)
  }

  const betOptions = [
    { label: '$10K', value: 10000 },
    { label: '$50K', value: 50000 },
    { label: '$100K', value: 100000 },
    { label: '$500K', value: 500000 },
    { label: '$1M', value: 1000000 },
    { label: 'ALL IN', value: Math.floor(availableCash) },
  ]

  if (step === 'spinning' && color) {
    return (
      <RouletteSpinner
        betAmount={bet}
        selectedColor={color}
        onSpinComplete={handleSpinComplete}
      />
    )
  }

  if (step === 'result' && result) {
    const won = (result.cashChange ?? 0) >= 0
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[340px] text-center">
          {result.spinResult !== undefined && (
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-yellow-500 ${
                getNumberColor(result.spinResult) === 'red' ? 'bg-red-600' :
                getNumberColor(result.spinResult) === 'green' ? 'bg-green-600' :
                'bg-gray-800'
              }`}
            >
              <span className="text-4xl font-bold font-mono text-white">{result.spinResult}</span>
            </div>
          )}

          <div className={`text-2xl font-bold mb-2 ${won ? 'text-mh-profit-green' : 'text-mh-loss-red'}`}>
            {won ? 'YOU WIN!' : 'YOU LOSE'}
          </div>
          <div className="text-mh-text-dim text-sm mb-6">{result.headline}</div>

          <div className="space-y-2">
            <button
              onClick={handlePlayAgain}
              disabled={cash < 10000}
              className="arcade-key"
            >
              SPIN AGAIN
            </button>
            <button onClick={onBack} className="menu-link">
              BACK TO LOBBY
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (step === 'color') {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-[340px]">
          <div className="play-inset mb-4">
            <div className="flex items-center gap-3">
              <AssetSprite id="pe_vegas_casino" />
              <div>
                <div className="text-mh-news text-lg font-bold">PICK YOUR COLOR</div>
                <div className="text-mh-text-dim text-xs">Betting ${bet.toLocaleString('en-US')}</div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => handleColor('red')}
              className="arcade-frame play-choice"
              data-bet="red"
            >
              <strong>RED</strong>
              48.6% · 2× payout
            </button>
            <button
              onClick={() => handleColor('black')}
              className="arcade-frame play-choice"
              data-bet="black"
            >
              <strong>BLACK</strong>
              48.6% · 2× payout
            </button>
            <button
              onClick={() => handleColor('zero')}
              className="arcade-frame play-choice"
              data-bet="zero"
            >
              <strong>ZERO</strong>
              2.7% · 35:1 payout
            </button>
          </div>

          <div className="mt-4 text-center">
            <button onClick={() => setStep('bet')} className="menu-link">
              CHANGE BET
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="w-full max-w-[340px]">
        <div className="play-inset mb-4">
          <div className="flex items-center gap-3">
            <AssetSprite id="pe_vegas_casino" />
            <div>
              <div className="text-mh-news text-lg font-bold">PLACE YOUR BET</div>
              <div className="text-mh-text-dim text-xs">How much are you risking?</div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {betOptions.map((option) => {
            const canAfford = option.value > 0 && option.value <= cash
            const displayValue = option.label === 'ALL IN'
              ? `ALL IN ($${Math.floor(cash).toLocaleString('en-US')})`
              : option.label
            return (
              <button
                key={option.label}
                onClick={() => canAfford && handleBet(option.value)}
                disabled={!canAfford}
                className="arcade-frame menu-secondary"
              >
                {displayValue}
              </button>
            )
          })}
        </div>

        <div className="mt-2 text-center">
          <div className="text-mh-text-dim text-xs">Available: ${Math.floor(cash).toLocaleString('en-US')}</div>
        </div>

        <div className="mt-4 text-center">
          <button onClick={onBack} className="menu-link">
            BACK TO LOBBY
          </button>
        </div>
      </div>
    </div>
  )
}
