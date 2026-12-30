import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/contexts/AuthContext'
import { activeRunKey, changedMarket, readRun, saveRun } from '@/lib/game/activeRun'
import { useGame, type GameStore } from './useGame'
import { useRoom } from './useRoom'

export function useSoloRun() {
  const { user, loading } = useAuth()
  const roomId = useRoom(state => state.roomId)
  const key = loading || roomId ? null : activeRunKey(user?.id)
  const [slot, setSlot] = useState<{ key: string; day?: number } | null>(null)
  const previousKey = useRef<string | null>(null)

  useEffect(() => {
    if (!key) return
    const refresh = () => setSlot({ key, day: readRun(key)?.market.day })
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
      } catch {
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

  return { ready: slot?.key === key, savedDay: slot?.key === key ? slot.day : undefined, resume }
}
