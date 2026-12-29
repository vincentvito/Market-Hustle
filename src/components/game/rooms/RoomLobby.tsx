'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useRoom, type RoomPlayer, type RoomResult } from '@/hooks/useRoom'
import { useRoomChannel, type RoomPresenceState } from '@/hooks/useRoomChannel'
import { useGame } from '@/hooks/useGame'
import { ArcadePage } from '../ui/ArcadePanel'
import { useAuth } from '@/contexts/AuthContext'

const DURATION_OPTIONS = [30, 45, 60] as const
const CASH_OPTIONS = [25_000, 50_000, 100_000, 200_000] as const
const DEBT_OPTIONS = [0, 25_000, 50_000, 100_000] as const

function formatCurrency(value: number): string {
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value}`
}

function formatMoney(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`
  return `$${value.toLocaleString()}`
}

export function RoomLobby() {
  const { user } = useAuth()
  const roomId = useRoom(state => state.roomId)
  const roomCode = useRoom(state => state.roomCode)
  const isHost = useRoom(state => state.isHost)
  const showRoomHub = useRoom(state => state.showRoomHub)
  const players = useRoom(state => state.players)
  const results = useRoom(state => state.results)
  const roomSettings = useRoom(state => state.roomSettings)
  const setPlayers = useRoom(state => state.setPlayers)
  const startRun = useRoom(state => state.startRun)
  const leaveRoom = useRoom(state => state.leaveRoom)
  const updateSettings = useRoom(state => state.updateSettings)
  const fetchResults = useRoom(state => state.fetchResults)

  const username = useGame(state => state.username)

  const [selectedDuration, setSelectedDuration] = useState<number>(roomSettings?.duration ?? 30)
  const [selectedCash, setSelectedCash] = useState<number>(roomSettings?.startingCash ?? 50_000)
  const [selectedDebt, setSelectedDebt] = useState<number>(roomSettings?.startingDebt ?? 50_000)
  const [starting, setStarting] = useState(false)
  const [copied, setCopied] = useState<'code' | 'link' | null>(null)
  const [copyManually, setCopyManually] = useState('')

  useEffect(() => {
    if (roomSettings) {
      setSelectedDuration(roomSettings.duration)
      setSelectedCash(roomSettings.startingCash)
      setSelectedDebt(roomSettings.startingDebt)
    }
  }, [roomSettings])

  const settingsLocked = players.some(p => p.status === 'playing' || p.status === 'finished')

  const onPresenceSyncRef = useRef<(p: Record<string, RoomPresenceState>) => void>()
  onPresenceSyncRef.current = (presencePlayers: Record<string, RoomPresenceState>) => {
    const presenceList = Object.values(presencePlayers)
    // Merge: start from current players (API-sourced), overlay live presence data
    const existing = useRoom.getState().players
    const merged = new Map<string, RoomPlayer>()
    // Add all existing players from API
    for (const p of existing) {
      merged.set(p.userId, p)
    }
    // Overlay presence data (more up-to-date for live fields)
    for (const p of presenceList) {
      const prev = merged.get(p.userId)
      merged.set(p.userId, {
        userId: p.userId,
        username: p.username,
        isHost: prev?.isHost ?? false,
        isReady: false,
        currentDay: p.currentDay,
        currentNetWorth: p.currentNetWorth,
        status: p.status,
      })
    }
    setPlayers(Array.from(merged.values()))
  }

  const handlePresenceSync = useCallback((p: Record<string, RoomPresenceState>) => {
    onPresenceSyncRef.current?.(p)
  }, [])

  const { track } = useRoomChannel({
    roomId,
    userId: user?.id ?? null,
    username,
    isHost,
    onPresenceSync: handlePresenceSync,
  })

  const settingsDebounceRef = useRef<ReturnType<typeof setTimeout>>()
  const handleSettingChange = useCallback((updates: { duration?: number; startingCash?: number; startingDebt?: number }) => {
    if (!isHost || settingsLocked) return
    if (updates.duration !== undefined) setSelectedDuration(updates.duration)
    if (updates.startingCash !== undefined) setSelectedCash(updates.startingCash)
    if (updates.startingDebt !== undefined) setSelectedDebt(updates.startingDebt)

    clearTimeout(settingsDebounceRef.current)
    settingsDebounceRef.current = setTimeout(() => {
      updateSettings(updates)
    }, 300)
  }, [isHost, settingsLocked, updateSettings])

  const handleStartRun = async () => {
    setStarting(true)
    await startRun()
    setStarting(false)
  }

  const copyInvite = async (type: 'code' | 'link') => {
    if (!roomCode) return
    const text = type === 'code' ? roomCode : `${window.location.origin}/room/join?code=${encodeURIComponent(roomCode)}`
    try {
      await navigator.clipboard.writeText(text)
      setCopyManually('')
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      // A phone visiting the local preview over HTTP may lack clipboard access.
      setCopyManually(text)
    }
  }

  useEffect(() => {
    if (user?.id && username) {
      track({ userId: user.id, username, status: 'joined' })
    }
  }, [user?.id, username, track])

  useEffect(() => {
    if (!roomId || !showRoomHub) return
    // Fetch immediately and again after a short delay (auth may not be ready on first try)
    fetchResults()
    const quickRetry = setTimeout(fetchResults, 1_500)
    const interval = setInterval(fetchResults, 8_000)
    return () => { clearTimeout(quickRetry); clearInterval(interval) }
  }, [roomId, showRoomHub, fetchResults])

  if (!showRoomHub) return null

  const getPlayerResult = (userId: string): RoomResult | undefined =>
    results.find(r => r.userId === userId)

  const renderPlayerStatus = (player: RoomPlayer) => {
    if (player.status === 'playing') {
      return (
        <span className="text-emerald-300 text-xs font-mono">
          PLAYING — Day {player.currentDay} — {formatMoney(player.currentNetWorth)}
        </span>
      )
    }
    if (player.status === 'finished') {
      const result = getPlayerResult(player.userId)
      if (result?.rank != null) {
        return (
          <span className="text-mh-accent-blue text-xs font-mono">
            #{result.rank} — {formatMoney(result.finalNetWorth)}
          </span>
        )
      }
      return <span className="text-mh-accent-blue text-xs font-mono">FINISHED</span>
    }
    return <span className="text-slate-300 text-xs font-mono">IN LOBBY</span>
  }

  const sortedResults = [...results].sort((a, b) => {
    if (a.rank != null && b.rank != null) return a.rank - b.rank
    return b.finalNetWorth - a.finalNetWorth
  })

  const activePlayers = players.filter(p => p.status !== 'left')
  const settings = [
    { key: 'duration', label: 'Duration', options: DURATION_OPTIONS, selected: selectedDuration },
    { key: 'startingCash', label: 'Starting cash', options: CASH_OPTIONS, selected: selectedCash },
    { key: 'startingDebt', label: 'Starting debt', options: DEBT_OPTIONS, selected: selectedDebt },
  ] as const

  return (
    <ArcadePage art="rooms" title={`Room · ${roomCode}`}>
      <div className="menu-stack">
        <div className="menu-options">
          <button onClick={() => copyInvite('link')}>{copied === 'link' ? 'Copied!' : 'Copy link'}</button>
          <button onClick={() => copyInvite('code')}>{copied === 'code' ? 'Copied!' : 'Copy code'}</button>
        </div>
        {copyManually && (
          <label>
            <span className="menu-label">Select and copy to share</span>
            <input readOnly className="menu-input" value={copyManually} onFocus={e => e.currentTarget.select()} />
          </label>
        )}

        <section>
          <h3 className="menu-label">Players ({activePlayers.length}/8)</h3>
          {!activePlayers.length && <p className="menu-muted">Waiting for players…</p>}
          <ul className="menu-rows">
            {activePlayers.map(player => (
              <li key={player.userId}>
                <strong className="truncate flex-1">{player.username}{player.userId === user?.id && ' (you)'}</strong>
                {renderPlayerStatus(player)}
              </li>
            ))}
          </ul>
        </section>

        {settingsLocked && <p className="menu-muted">Game settings are locked for this run.</p>}
        {settings.map(({ key, label, options, selected }) => (
          <fieldset key={key} disabled={!isHost || settingsLocked}>
            <legend className="menu-label">{label}</legend>
            <div className="menu-options">
              {options.map(value => (
                <button key={value} aria-pressed={selected === value} onClick={() => handleSettingChange({ [key]: value })}>
                  {key === 'duration' ? `${value} days` : formatCurrency(value)}
                </button>
              ))}
            </div>
          </fieldset>
        ))}

        {sortedResults.length > 0 && (
          <section>
            <h3 className="menu-label">Results</h3>
            <ol className="menu-rows menu-scores">
              {sortedResults.map(result => (
                <li key={result.userId}>
                  <span>#{result.rank ?? '-'}</span>
                  <strong className="truncate">{result.username}{result.userId === user?.id && ' (you)'}</strong>
                  <output data-loss={result.finalNetWorth < 50_000 || undefined}>{formatMoney(result.finalNetWorth)}</output>
                </li>
              ))}
            </ol>
          </section>
        )}

        <button className="arcade-key" onClick={handleStartRun} disabled={starting}>
          {starting ? 'Starting…' : 'Play'}
        </button>
        <button className="menu-link" onClick={leaveRoom}>{isHost ? 'Close room' : 'Leave room'}</button>
      </div>
    </ArcadePage>
  )
}
