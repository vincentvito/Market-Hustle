import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/contexts/AuthContext'
import { activeRunKey, changedMarket, readRun, saveRun } from '@/lib/game/activeRun'
import type { GameDuration } from '@/lib/game/types'
import { useGame, type GameStore } from './useGame'
import { useRoom } from './useRoom'

export function useSoloRun() {
  const { user, loading } = useAuth()
  const roomId = useRoom(state => state.roomId)
  const key = loading || roomId ? null : activeRunKey(user?.id)
  const [slot, setSlot] = useState<{ key: string; day?: number; duration?: GameDuration } | null>(null)
  const [saveFailed, setSaveFailed] = useState(false)
  const previousKey = useRef<string | null>(null)

  useEffect(() => {
    if (!key) return
    const refresh = () => {
      const market = readRun(key)?.market
      setSlot({ key, day: market?.day, duration: market?.gameDuration })
    }
    const sync = (event: StorageEvent) => {
      if (event.key === key && useGame.getState().screen === 'title') refresh()
    }
    refresh()
    window.addEventListener('storage', sync)

    const write = (state: GameStore) => {
      try {
        saveRun(key, state)
        // If a guest signs in mid-run, move that run to their account.
        if (previousKey.current === activeRunKey() && previousKey.current !== key &&
            readRun(previousKey.current)?.runId === state.runId) {
          localStorage.removeItem(previousKey.current)
        }
        previousKey.current = key
        setSaveFailed(false)
      } catch {
        setSaveFailed(true)
        toast.error('Can’t save on this device. Keep this tab open to finish.', { id: 'run-storage' })
      }
    }

    const current = useGame.getState()
    if (current.screen === 'game') write(current)
    const unsubscribe = useGame.subscribe((state, previous) => {
      if (useRoom.getState().roomId) return
      if (state.screen === 'game') {
        if (previous.screen !== 'game' || changedMarket(state, previous)) write(state)
      } else if (previous.screen === 'game' && (state.screen === 'win' || state.screen === 'gameover')) {
        if (readRun(key)?.runId === previous.runId) {
          try { localStorage.removeItem(key) } catch { /* Storage may be disabled. */ }
        }
        refresh()
      }
    })
    return () => {
      unsubscribe()
      window.removeEventListener('storage', sync)
    }
  }, [key])

  // Verify a manual save through the same reader Resume uses before leaving the board.
  function save() {
    const state = useGame.getState()
    if (!key || useRoom.getState().roomId || state.screen !== 'game' || !state.runId) {
      setSaveFailed(true)
      return false
    }
    try {
      saveRun(key, state)
      const run = readRun(key)
      if (run?.runId === state.runId && run.market.day === state.day) {
        setSlot({ key, day: run.market.day, duration: run.market.gameDuration })
        setSaveFailed(false)
        toast.dismiss('run-storage')
        return true
      }
    } catch { /* The browser may block storage or run out of space. */ }
    setSaveFailed(true)
    return false
  }

  function resume() {
    if (!key || useGame.getState().startingGame) return
    const run = readRun(key)
    if (!run) {
      setSlot({ key })
      toast.error('No saved game found on this device.')
      return
    }
    useGame.setState({
      ...run.market,
      runId: run.runId,
      screen: 'game',
      startError: null,
      showDailyLimitModal: false,
      showAnonymousLimitModal: false,
      ...(!user && run.guestPlaysLeft !== null ? { gamesRemaining: run.guestPlaysLeft } : {}),
    })
  }

  const ready = slot?.key === key
  return { ready, savedDay: ready ? slot.day : undefined, savedDuration: ready ? slot.duration : undefined, resume, save, saveFailed }
}
