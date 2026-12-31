'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useGame } from '@/hooks/useGame'
import { useRoom } from '@/hooks/useRoom'
import { useSoloRun } from '@/hooks/useSoloRun'
import { toast } from 'sonner'
import { Scanlines } from './ui/Scanlines'
import { TitleScreen } from './screens/TitleScreen'
import { AddToHomeScreenPrompt } from '@/components/AddToHomeScreenPrompt'
import type { LeaderboardEntry } from '@/lib/game/leaderboard'
import type { GameDuration } from '@/lib/game/types'

// Lazy-load heavy screens not needed on initial page load
const IntroScreen = dynamic(
  () => import('./screens/IntroScreen').then(m => ({ default: m.IntroScreen })),
  { loading: () => <div className="arcade-intro h-full w-full bg-[#030d21]" aria-hidden="true" /> }
)
const GameScreen = dynamic(
  () => import('./screens/GameScreen').then(m => ({ default: m.GameScreen })),
  { loading: () => <div className="arcade-game h-full w-full bg-[#030d21]" aria-hidden="true" /> }
)
const EndGameCoordinator = dynamic(
  () => import('./screens/EndGameCoordinator').then(m => ({ default: m.EndGameCoordinator })),
  { loading: () => <div className="game-result arcade-ending h-full w-full bg-[#030d21]" aria-hidden="true" /> }
)
const SettingsPanel = dynamic(() => import('./ui/SettingsPanel').then(m => ({ default: m.SettingsPanel })))
const AchievementToast = dynamic(() => import('./ui/AchievementToast').then(m => ({ default: m.AchievementToast })))
const DailyLimitModal = dynamic(() => import('./ui/DailyLimitModal').then(m => ({ default: m.DailyLimitModal })))
const AnonymousLimitModal = dynamic(() => import('./ui/AnonymousLimitModal').then(m => ({ default: m.AnonymousLimitModal })))
const RoomLobby = dynamic(
  () => import('./rooms/RoomLobby').then(m => ({ default: m.RoomLobby })),
  { loading: () => <div className="menu-page h-full w-full bg-[#030d21]" aria-hidden="true" /> }
)

interface MarketHustleProps {
  initialLeaderboards?: {
    daily: LeaderboardEntry[]
    allTime: LeaderboardEntry[]
    worst: LeaderboardEntry[]
  }
}

export function MarketHustle({ initialLeaderboards }: MarketHustleProps) {
  const screen = useGame(state => state.screen)
  const setScreen = useGame(state => state.setScreen)
  const [introDuration, setIntroDuration] = useState<GameDuration>()
  const setPreloadedScenario = useGame(state => state.setPreloadedScenario)
  const startGame = useGame(state => state.startGame)
  const scenarioLoaded = useRef(false)
  const showRoomHub = useRoom(state => state.showRoomHub)
  const { ready, savedDay, savedDuration, resume, save, saveFailed } = useSoloRun()
  const showScanlines = useGame(state => state.showScanlines)
  const reduceMotion = useGame(state => state.reduceMotion)
  const showSettings = useGame(state => state.showSettings)
  const startError = useGame(state => state.startError)

  function showIntro(duration?: GameDuration) {
    setIntroDuration(duration ?? savedDuration)
    setScreen('intro')
  }

  useEffect(() => {
    if (startError) toast.error(startError)
  }, [startError])

  useEffect(() => {
    if (!ready || scenarioLoaded.current) return
    const params = new URLSearchParams(window.location.search)
    const scenarioId = params.get('scenario')
    if (!scenarioId) return
    scenarioLoaded.current = true
    if (savedDay) return

    fetch(`/api/scenarios/${scenarioId}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data) {
          setPreloadedScenario(data)
          startGame()
        }
      })
      .catch(() => { /* scenario load failed, fall through to normal game */ })
  }, [ready, savedDay, setPreloadedScenario, startGame])

  return (
    <div className="h-full w-full flex flex-col" data-reduce-motion={reduceMotion || undefined} onClickCapture={event => {
      // WebKit doesn't focus clicked buttons. Give native dialogs a return target.
      if (event.target instanceof Element) {
        event.target.closest<HTMLButtonElement>('button[aria-haspopup="dialog"]')?.focus({ preventScroll: true })
      }
    }}>
      {showScanlines && <Scanlines />}
      {showRoomHub && <RoomLobby />}
      {!showRoomHub && screen === 'title' && (
        <TitleScreen initialLeaderboards={initialLeaderboards} ready={ready} savedDay={savedDay} onResume={resume} onIntro={showIntro} />
      )}
      {!showRoomHub && screen === 'intro' && <IntroScreen duration={introDuration} onResume={savedDay ? resume : undefined} />}
      {!showRoomHub && screen === 'game' && <GameScreen />}
      {!showRoomHub && (screen === 'gameover' || screen === 'win') && <EndGameCoordinator />}

      {showSettings && <SettingsPanel inGame={screen === 'game'} onSave={save} saveFailed={saveFailed} />}
      <AddToHomeScreenPrompt active={!showRoomHub && screen === 'title' && ready && !showSettings} />
      <AchievementToast />
      <DailyLimitModal />
      <AnonymousLimitModal />
    </div>
  )
}
