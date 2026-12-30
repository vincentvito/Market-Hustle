'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { useGame } from '@/hooks/useGame'
import { useAuth } from '@/contexts/AuthContext'
import { useStripeCheckout } from '@/hooks/useStripeCheckout'
import { getEndGameMessage } from '@/lib/game/endGameMessages'
import { ASSETS } from '@/lib/game/assets'
import { AuthModal } from '@/components/auth/AuthModal'
import { ProUpgradeDialog } from '@/components/game/ui/ProUpgradeDialog'
import { GameLengthDialog } from '../ui/GameLengthDialog'
import { ArcadeResults } from './endGameViews/ArcadeResults'
import { RoomLeaderboard } from '../rooms/RoomLeaderboard'
import { RoomLiveStandings } from '../rooms/RoomLiveStandings'
import { useRoom } from '@/hooks/useRoom'
import type { EndGameProps, LossBreakdown, LeaderboardRank } from './endGameViews/types'

const STARTING_CAPITAL = 50_000

export function EndGameCoordinator() {
  const screen = useGame((state) => state.screen)
  const day = useGame((state) => state.day)
  const gameDuration = useGame((state) => state.gameDuration)
  const gameOverReason = useGame((state) => state.gameOverReason)
  const getNetWorth = useGame((state) => state.getNetWorth)
  const startGame = useGame((state) => state.startGame)
  const setScreen = useGame((state) => state.setScreen)
  const gamesRemaining = useGame((state) => state.gamesRemaining)

  const isLoggedIn = useGame((state) => state.isLoggedIn)
  // Use profile.tier from AuthContext as authoritative source for view routing
  // (game store's userTier can be stale from localStorage cache)
  const { profile } = useAuth()
  const actualTier = profile?.tier ?? 'free'

  const username = useGame((state) => state.username)
  const savedScoreName = useGame((state) => state.savedScoreName)
  const leveragedPositions = useGame((state) => state.leveragedPositions)
  const shortPositions = useGame((state) => state.shortPositions)
  const prices = useGame((state) => state.prices)
  const cash = useGame((state) => state.cash)

  const roomId = useRoom(state => state.roomId)
  const roomStartingCash = useRoom(state => state.roomSettings?.startingCash)
  const roomStartingDebt = useRoom(state => state.roomSettings?.startingDebt)
  const roomCode = useRoom(state => state.roomCode)
  const roomStatus = useRoom(state => state.roomStatus)
  const submitRoomResult = useRoom(state => state.submitResult)
  const returnToHub = useRoom(state => state.returnToHub)
  const roomSubmittedRef = useRef(false)
  const baseCapital = roomId && roomStartingCash !== undefined
    ? (roomStartingCash - (roomStartingDebt ?? 0)) || STARTING_CAPITAL
    : STARTING_CAPITAL

  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showProDialog, setShowProDialog] = useState(false)
  const [showGameLength, setShowGameLength] = useState(false)
  const [leaderboardRank, setLeaderboardRank] = useState<LeaderboardRank | undefined>()
  const [leaderboardLoading, setLeaderboardLoading] = useState(false)

  const { checkout, loading: checkoutLoading, error: checkoutError } = useStripeCheckout()

  useEffect(() => {
    if (!savedScoreName || roomId) return
    const controller = new AbortController()
    const params = new URLSearchParams({
      username: savedScoreName,
      score: String(Math.round(getNetWorth())),
      duration: String(gameDuration),
    })
    setLeaderboardLoading(true)
    fetch(`/api/leaderboard/rank?${params}`, { signal: controller.signal, cache: 'no-store' })
      .then(res => res.ok ? res.json() : null)
      .then((rank: LeaderboardRank | null) => {
        if (!controller.signal.aborted && rank && rank.dailyTotal >= rank.dailyRank && rank.allTimeTotal >= rank.allTimeRank) {
          setLeaderboardRank(rank)
        }
      })
      .catch(() => { /* The score was saved even if the ranking is unavailable. */ })
      .finally(() => { if (!controller.signal.aborted) setLeaderboardLoading(false) })
    return () => controller.abort()
  }, [savedScoreName, gameDuration, getNetWorth, roomId])

  useEffect(() => {
    if (!roomId || roomSubmittedRef.current) return
    roomSubmittedRef.current = true

    const nw = getNetWorth()
    submitRoomResult({
      finalNetWorth: Math.round(nw),
      profitPercent: (nw / baseCapital * 100) || 0,
      daysSurvived: screen === 'win' ? gameDuration : day,
      outcome: screen === 'win' ? 'win' : gameOverReason,
      username: username || 'unknown',
    })
  }, [roomId, submitRoomResult, getNetWorth, screen, gameDuration, day, gameOverReason, username, baseCapital])

  const outcome = screen === 'win' ? 'win' : gameOverReason === 'BREAK_EVEN' ? 'draw' : 'loss'
  const netWorth = getNetWorth()
  const profitPercent = (netWorth / baseCapital * 100) || 0
  const daysSurvived = outcome === 'win' ? gameDuration : day
  const reason = outcome === 'win' ? 'WIN' : gameOverReason
  const canPlayAgain = gamesRemaining > 0

  const lossBreakdown = useMemo((): LossBreakdown | undefined => {
    if (actualTier !== 'pro' || outcome !== 'loss') return undefined

    const showBreakdown =
      gameOverReason === 'MARGIN_CALLED' ||
      gameOverReason === 'SHORT_SQUEEZED' ||
      gameOverReason === 'BANKRUPT' ||
      gameOverReason === 'ECONOMIC_CATASTROPHE'

    if (!showBreakdown) return undefined

    const leveragedLosses = leveragedPositions
      .map((pos) => {
        const currentValue = pos.qty * (prices[pos.assetId] || pos.entryPrice)
        const equity = currentValue - pos.debtAmount
        const originalEquity = (pos.qty * pos.entryPrice) / pos.leverage
        const pl = equity - originalEquity
        const asset = ASSETS.find((a) => a.id === pos.assetId)
        return {
          name: asset?.name || pos.assetId,
          pl,
          leverage: pos.leverage,
          isUnderwater: equity < 0,
        }
      })
      .filter((p) => p.pl < 0)

    const shortLosses = shortPositions
      .map((pos) => {
        const currentLiability = pos.qty * (prices[pos.assetId] || pos.entryPrice)
        const pl = pos.cashReceived - currentLiability
        const asset = ASSETS.find((a) => a.id === pos.assetId)
        return { name: asset?.name || pos.assetId, pl }
      })
      .filter((p) => p.pl < 0)

    if (leveragedLosses.length === 0 && shortLosses.length === 0) return undefined

    return {
      leveragedLosses,
      shortLosses,
      cashRemaining: cash,
    }
  }, [actualTier, outcome, gameOverReason, leveragedPositions, shortPositions, prices, cash])

  const worstPosition = lossBreakdown && [
    ...lossBreakdown.leveragedLosses, ...lossBreakdown.shortLosses,
  ].sort((a, b) => a.pl - b.pl)[0]
  const message = getEndGameMessage(reason, netWorth, worstPosition)

  const handlePlayAgain = () => {
    if (roomId) {
      returnToHub()
    } else if (actualTier === 'pro') {
      setShowGameLength(true)
    } else {
      startGame()
    }
  }

  const handleMenu = () => {
    if (roomId) useRoom.getState().cleanup()
    setScreen('title')
  }

  const handleBackToRoom = roomId ? returnToHub : undefined

  const handleCheckout = () => {
    if (!checkoutLoading) {
      checkout()
    }
  }

  const handleOpenAuth = () => {
    setShowAuthModal(true)
  }

  const roomStandings = roomId ? (
    roomStatus === 'finished' ? <RoomLeaderboard /> : <RoomLiveStandings />
  ) : undefined

  const props: EndGameProps = {
    outcome,
    message,
    startingCash: roomId ? roomStartingCash ?? STARTING_CAPITAL : STARTING_CAPITAL,
    netWorth,
    profitPercent,
    daysSurvived,
    gameDuration,
    gamesRemaining,
    canPlayAgain,
    onPlayAgain: handlePlayAgain,
    onMenu: handleMenu,
    onUpgrade: () => setShowProDialog(true),
    onOpenAuth: handleOpenAuth,
    lossBreakdown,
    leaderboardRank,
    leaderboardLoading,
    roomStandings,
    onBackToRoom: handleBackToRoom,
    roomCode: roomCode ?? undefined,
  }

  return (
    <>
      <ArcadeResults {...props} tier={isLoggedIn ? actualTier : 'guest'} />

      {showGameLength && (
        <GameLengthDialog
          onClose={() => setShowGameLength(false)}
          onStart={days => {
            setShowGameLength(false)
            startGame(days)
          }}
        />
      )}

      <ProUpgradeDialog
        isOpen={showProDialog}
        onClose={() => setShowProDialog(false)}
        onCheckout={handleCheckout}
        isWin={outcome === 'win'}
        loading={checkoutLoading}
        error={checkoutError}
      />

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  )
}
