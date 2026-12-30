'use client'

import { useState, useEffect, useRef } from 'react'
import { GameDialog } from './ArcadePanel'
import { useGame } from '@/hooks/useGame'
import { ENCOUNTERS, getDivorceDescription, resolveSEC, resolveDivorce, resolveShitcoin, resolveKidney, resolveRoulette, resolveTax } from '@/lib/game/encounters'
import type { EncounterResult } from '@/lib/game/encounters'
import type { RouletteColor, EncounterType } from '@/lib/game/types'

function encounterArt(type: EncounterType) {
  if (type === 'roulette') return 'casino'
  if (type === 'sec' || type === 'tax') return 'investigation'
  if (type === 'divorce') return 'realty'
  return 'encounter'
}

function ResultScreen({ result, encounterType, isWin, onConfirm }: {
  result: EncounterResult
  encounterType: EncounterType
  isWin: boolean
  onConfirm: () => void
}) {
  const spin = encounterType === 'roulette' && result.spinResult !== undefined
  const change = result.cashChange ?? 0
  let title = isWin ? (change ? 'Success' : 'Lucky') : 'Ouch'
  if (spin) title = isWin ? 'Winner!' : 'House wins'
  if (result.gameOver) title = result.gameOverReason === 'DECEASED' ? 'Deceased' : 'Imprisoned'

  return (
    <GameDialog art={encounterArt(encounterType)} title={title} className={isWin ? '' : 'play-loss'}>
      <div className="menu-stack text-center">
        {spin && <p className="play-headline">{result.spinResult} · {result.spinColor?.toUpperCase()}</p>}
        {!result.gameOver && change !== 0 && (
          <p className={change > 0 ? 'play-balance' : 'play-balance play-danger'}>
            {change > 0 ? '+' : '−'}${Math.abs(change).toLocaleString('en-US')}
          </p>
        )}
        <p className="menu-lead">{result.headline}</p>
        {result.gameOver && <p className="play-danger">Your career has ended.</p>}
        <button className="arcade-key" onClick={onConfirm}>{result.gameOver ? 'Accept fate' : 'Continue'}</button>
      </div>
    </GameDialog>
  )
}

const RED_NUMBERS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]

function getNumberColor(n: number): 'red' | 'black' | 'green' {
  if (n === 0) return 'green'
  return RED_NUMBERS.includes(n) ? 'red' : 'black'
}

function RouletteSpinner({
  betAmount,
  selectedColor,
  onSpinComplete,
  isRetro2,
}: {
  betAmount: number
  selectedColor: RouletteColor
  onSpinComplete: (result: EncounterResult) => void
  isRetro2: boolean
}) {
  const [displayNumber, setDisplayNumber] = useState(0)
  const [phase, setPhase] = useState<'fast' | 'slowing' | 'done'>('fast')
  const resultRef = useRef<EncounterResult | null>(null)

  useEffect(() => {
    // Pre-compute the result so we know where to land
    const result = resolveRoulette('play', selectedColor, betAmount)
    resultRef.current = result
    const targetNumber = result.spinResult ?? 0

    const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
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
    let tickCount = 0

    const tick = () => {
      if (phase === 'fast' || tickCount < 30) {
        setDisplayNumber(Math.floor(Math.random() * 37))
      }
      tickCount++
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
    <GameDialog art="casino" title="Roulette">
      <div className="flex flex-col items-center">
        <div className="text-mh-text-dim text-sm mb-6">
          ${betAmount.toLocaleString('en-US')} on {selectedColor.toUpperCase()}
        </div>

        <div
          className={`
            w-32 h-32 rounded-full flex items-center justify-center
            border-4 ${isRetro2 ? 'border-mh-accent-blue shadow-lg shadow-green-500/30' : 'border-yellow-500 shadow-lg shadow-yellow-500/30'}
            ${bgColorClass}
            transition-colors duration-75
          `}
        >
          <span
            className={`
              text-6xl font-bold font-mono tabular-nums
              text-white
              ${phase === 'done' ? 'animate-pulse' : ''}
            `}
          >
            {displayNumber}
          </span>
        </div>

        <div className={`mt-6 ${isRetro2 ? 'text-mh-accent-blue' : 'text-yellow-500'} text-lg font-bold`}>
          {phase === 'done' ? 'LANDED!' : 'SPINNING...'}
        </div>
      </div>
    </GameDialog>
  )
}

export function EncounterPopup() {
  const { pendingEncounter, cash, encounterState, confirmEncounterResult, getNetWorth, selectedTheme, trustFundBalance } = useGame()
  const isRetro2 = selectedTheme === 'retro2'
  const [rouletteStep, setRouletteStep] = useState<'choose' | 'bet' | 'color' | 'spinning'>('choose')
  const [rouletteBet, setRouletteBet] = useState<number>(0)
  const [rouletteColor, setRouletteColor] = useState<RouletteColor | null>(null)
  const [encounterResult, setEncounterResult] = useState<EncounterResult | null>(null)
  const [pendingShitcoinData, setPendingShitcoinData] = useState<{ outcome: 'moon' | 'rug'; profit: number } | null>(null)

  useEffect(() => {
    if (!pendingEncounter) {
      setRouletteStep('choose')
      setRouletteBet(0)
      setRouletteColor(null)
      setEncounterResult(null)
      setPendingShitcoinData(null)
    }
  }, [pendingEncounter])

  if (!pendingEncounter) return null

  const encounter = ENCOUNTERS[pendingEncounter.type]
  const netWorth = getNetWorth()

  const description = pendingEncounter.type === 'divorce'
    ? getDivorceDescription(encounterState.divorceCount)
    : encounter.description

  const activeResult = encounterResult ?? pendingEncounter?.resolvedResult ?? null
  const activeShitcoin = pendingShitcoinData ?? pendingEncounter?.resolvedShitcoin ?? null

  const persistResult = (result: EncounterResult, shitcoin?: { outcome: 'moon' | 'rug'; profit: number } | null) => {
    setEncounterResult(result)
    if (shitcoin !== undefined) setPendingShitcoinData(shitcoin)
    if (pendingEncounter) {
      useGame.setState({
        pendingEncounter: {
          ...pendingEncounter,
          resolvedResult: result,
          ...(shitcoin !== undefined ? { resolvedShitcoin: shitcoin } : {}),
        },
      })
    }
  }

  const handleChoice = (choiceIndex: 0 | 1) => {
    if (pendingEncounter.type === 'roulette' && choiceIndex === 0) {
      setRouletteStep('bet')
      return
    }

    let result: EncounterResult

    switch (pendingEncounter.type) {
      case 'sec':
        result = resolveSEC(choiceIndex === 0 ? 'pay' : 'fight', netWorth, trustFundBalance)
        break
      case 'divorce':
        result = resolveDivorce(choiceIndex === 0 ? 'settle' : 'contest', netWorth, trustFundBalance)
        break
      case 'shitcoin': {
        const shitcoinResult = choiceIndex === 0 ? resolveShitcoin('mint', cash) : resolveShitcoin('pass', cash)
        if (choiceIndex === 0 && shitcoinResult.pending) {
          confirmEncounterResult(shitcoinResult.immediate, 'shitcoin', shitcoinResult.pending)
          return
        }
        result = shitcoinResult.immediate
        break
      }
      case 'kidney':
        result = choiceIndex === 0 ? resolveKidney('sell') : resolveKidney('keep')
        break
      case 'roulette':
        result = resolveRoulette('decline', null, 0)
        break
      case 'tax':
        result = choiceIndex === 0 ? resolveTax('pay', netWorth, trustFundBalance) : resolveTax('offshore', netWorth, trustFundBalance)
        break
      default:
        result = { headline: 'Encounter resolved' }
    }

    persistResult(result)
  }

  const handleRouletteBet = (amount: number) => {
    setRouletteBet(amount)
    setStepRoulette('color')
  }

  const setStepRoulette = setRouletteStep

  const handleRouletteColor = (color: RouletteColor) => {
    setRouletteColor(color)
    setRouletteStep('spinning')
  }

  const handleRouletteDecline = () => {
    const result = resolveRoulette('decline', null, 0)
    persistResult(result)
  }

  const handleSpinComplete = (result: EncounterResult) => {
    persistResult(result)
  }

  const handleConfirm = () => {
    if (activeResult) {
      confirmEncounterResult(activeResult, pendingEncounter.type, activeShitcoin)
      setEncounterResult(null)
      setPendingShitcoinData(null)
      setRouletteStep('choose')
      setRouletteBet(0)
      setRouletteColor(null)
    }
  }

  const isWin = activeResult ? (activeResult.cashChange ?? 0) >= 0 && !activeResult.gameOver && !activeResult.liquidationRequired : false

  if (activeResult) {
    return (
      <ResultScreen
        result={activeResult}
        encounterType={pendingEncounter.type}
        isWin={isWin}
        onConfirm={handleConfirm}
      />
    )
  }

  if (pendingEncounter.type === 'roulette' && rouletteStep === 'spinning' && rouletteColor) {
    return (
      <RouletteSpinner
        betAmount={rouletteBet}
        selectedColor={rouletteColor}
        onSpinComplete={handleSpinComplete}
        isRetro2={isRetro2}
      />
    )
  }

  if (pendingEncounter.type === 'roulette' && rouletteStep === 'bet') {
    const betOptions = [
      { label: '$10K', value: 10000 },
      { label: '$50K', value: 50000 },
      { label: '$100K', value: 100000 },
      { label: 'ALL IN', value: Math.floor(cash) },
    ]

    return (
      <GameDialog title="Place your bet" art="casino">
        <div className="menu-stack">
          <p className="menu-lead">Available cash <strong>${cash.toLocaleString('en-US')}</strong></p>
          {betOptions.map(option => (
            <button key={option.label} className="arcade-frame menu-secondary" disabled={!option.value || option.value > cash} onClick={() => handleRouletteBet(option.value)}>
              {option.label === 'ALL IN' ? `All in · $${option.value.toLocaleString('en-US')}` : option.label}
            </button>
          ))}
          <button className="menu-link" onClick={handleRouletteDecline}>Leave the table</button>
        </div>
      </GameDialog>
    )
  }

  if (pendingEncounter.type === 'roulette' && rouletteStep === 'color') {
    return (
      <GameDialog title="Pick your color" art="casino">
        <div className="menu-stack">
          <p className="menu-lead">Betting <strong>${rouletteBet.toLocaleString('en-US')}</strong></p>
          {(['red', 'black', 'zero'] as const).map(color => (
            <button className="arcade-frame play-choice" key={color} data-bet={color} onClick={() => handleRouletteColor(color)}>
              <strong>{color}</strong>
              {color === 'zero' ? '2.7% · 35:1 payout' : '48.6% · 2× payout'}
            </button>
          ))}
          <button className="menu-link" onClick={() => setRouletteStep('bet')}>Change bet</button>
        </div>
      </GameDialog>
    )
  }

  return (
    <GameDialog title={encounter.title} art={encounterArt(pendingEncounter.type)}>
      <div className="menu-stack">
        <p className="menu-lead">{description}</p>
        {encounter.flavor && <p className="menu-muted">{encounter.flavor}</p>}
        {['sec', 'divorce', 'tax'].includes(pendingEncounter.type) && (
          <div className="play-inset play-projection">
            <p className="play-split">Net worth<strong>${netWorth.toLocaleString('en-US')}</strong></p>
            {trustFundBalance > 0 && (
              <>
                <p className="play-split">Exposed<strong>${Math.max(0, netWorth - trustFundBalance).toLocaleString('en-US')}</strong></p>
                <p className="play-split">Sheltered<strong>${trustFundBalance.toLocaleString('en-US')}</strong></p>
              </>
            )}
          </div>
        )}
        {encounter.choices.map((choice, index) => {
          const locked = pendingEncounter.type === 'shitcoin' && index === 0 && cash < 5000
          return (
            <button className="arcade-frame play-choice" key={choice.label} disabled={locked} onClick={() => handleChoice(index as 0 | 1)}>
              <strong>{choice.label}{locked && ' · Need $5K'}</strong>
              {choice.description}
            </button>
          )
        })}
      </div>
    </GameDialog>
  )
}
