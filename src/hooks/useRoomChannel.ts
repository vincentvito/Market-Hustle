import { useEffect, useRef, useCallback } from 'react'

export interface RoomPresenceState {
  userId: string
  username: string
  currentDay: number
  currentNetWorth: number
  status: 'joined' | 'playing' | 'finished' | 'left'
}

interface UseRoomChannelOptions {
  roomId: string | null
  userId: string | null
  username: string | null
  isHost?: boolean
  onPlayerFinished?: (data: { userId: string; username: string; finalNetWorth: number }) => void
  onPlayerLeft?: (data: { userId: string }) => void
  onPresenceSync?: (players: Record<string, RoomPresenceState>) => void
}

export function useRoomChannel({
  roomId,
  userId,
  username,
  onPlayerFinished,
  onPlayerLeft,
  onPresenceSync,
}: UseRoomChannelOptions) {
  const wsRef = useRef<WebSocket | null>(null)
  const presenceRef = useRef<RoomPresenceState | null>(null)

  const onPlayerFinishedRef = useRef(onPlayerFinished)
  const onPlayerLeftRef = useRef(onPlayerLeft)
  const onPresenceSyncRef = useRef(onPresenceSync)

  onPlayerFinishedRef.current = onPlayerFinished
  onPlayerLeftRef.current = onPlayerLeft
  onPresenceSyncRef.current = onPresenceSync

  const sendJson = useCallback((msg: unknown) => {
    const ws = wsRef.current
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(msg))
    }
  }, [])

  const track = useCallback((state: Partial<RoomPresenceState>) => {
    if (!userId || !username) return
    presenceRef.current = {
      userId,
      username,
      currentDay: 0,
      currentNetWorth: 50_000,
      status: 'joined',
      ...presenceRef.current,
      ...state,
    }
    sendJson({ type: 'track', state: presenceRef.current })
  }, [userId, username, sendJson])

  const broadcastPlayerFinished = useCallback((data: { userId: string; username: string; finalNetWorth: number }) => {
    sendJson({ type: 'player_finished', payload: data })
  }, [sendJson])

  const broadcastPlayerLeft = useCallback(() => {
    if (!userId) return
    sendJson({ type: 'player_left', payload: { userId } })
  }, [userId, sendJson])

  useEffect(() => {
    if (!roomId || !userId || !username || typeof window === 'undefined') return

    let disposed = false
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined
    let pingTimer: ReturnType<typeof setInterval> | undefined

    const connect = () => {
      if (disposed) return
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
      const ws = new WebSocket(`${protocol}//${window.location.host}/ws/rooms/${encodeURIComponent(roomId)}`)
      wsRef.current = ws

      ws.onopen = () => {
        if (disposed) {
          ws.close()
          return
        }
        const initialState: RoomPresenceState = presenceRef.current || {
          userId,
          username,
          currentDay: 0,
          currentNetWorth: 50_000,
          status: 'joined',
        }
        presenceRef.current = initialState
        ws.send(JSON.stringify({ type: 'track', state: initialState }))

        if (pingTimer) clearInterval(pingTimer)
        pingTimer = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send('ping')
        }, 25_000)
      }

      ws.onmessage = (event) => {
        if (typeof event.data !== 'string' || event.data === 'pong') return
        let msg: { type?: string; players?: Record<string, RoomPresenceState>; payload?: Record<string, unknown> }
        try {
          msg = JSON.parse(event.data)
        } catch {
          return
        }
        if (msg.type === 'presence_sync' && msg.players) {
          onPresenceSyncRef.current?.(msg.players)
        } else if (msg.type === 'player_finished' && msg.payload) {
          onPlayerFinishedRef.current?.(
            msg.payload as unknown as { userId: string; username: string; finalNetWorth: number }
          )
        } else if (msg.type === 'player_left' && msg.payload) {
          onPlayerLeftRef.current?.(msg.payload as unknown as { userId: string })
        }
      }

      ws.onclose = () => {
        if (pingTimer) {
          clearInterval(pingTimer)
          pingTimer = undefined
        }
        if (wsRef.current === ws) wsRef.current = null
        if (!disposed) {
          reconnectTimer = setTimeout(connect, 2_000)
        }
      }
    }

    connect()

    return () => {
      disposed = true
      if (reconnectTimer) clearTimeout(reconnectTimer)
      if (pingTimer) clearInterval(pingTimer)
      wsRef.current?.close()
      wsRef.current = null
      presenceRef.current = null
    }
  }, [roomId, userId, username])

  return {
    track,
    broadcastPlayerFinished,
    broadcastPlayerLeft,
  }
}
