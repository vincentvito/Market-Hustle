import { DurableObject } from 'cloudflare:workers'
import openNextHandler from './.open-next/worker.js'

interface WorkerEnv {
  DB: CfD1Database
  ROOM_HUB: CfDurableObjectNamespace
  BETTER_AUTH_SECRET?: string
  [key: string]: unknown
}

interface RoomPresenceAttachment {
  userId: string
  username: string
  currentDay: number
  currentNetWorth: number
  status: 'joined' | 'playing' | 'finished' | 'left'
}

export class RoomHub extends DurableObject<WorkerEnv> {
  constructor(ctx: CfDurableObjectState, env: WorkerEnv) {
    super(ctx, env)
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'))
  }

  private collectPresence(): Record<string, RoomPresenceAttachment> {
    const players: Record<string, RoomPresenceAttachment> = {}
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment() as RoomPresenceAttachment | null
      if (att?.userId) {
        players[att.userId] = att
      }
    }
    return players
  }

  private broadcast(payload: unknown, exclude?: WebSocket): void {
    const encoded = JSON.stringify(payload)
    for (const ws of this.ctx.getWebSockets()) {
      if (exclude && ws === exclude) continue
      try {
        ws.send(encoded)
      } catch {
        // Ignore stale sockets closing asynchronously.
      }
    }
  }

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('upgrade')?.toLowerCase() !== 'websocket') {
      return new Response('Expected WebSocket upgrade', { status: 426 })
    }

    const userId = request.headers.get('x-room-user-id')
    const username = request.headers.get('x-room-username')
    if (!userId || !username) {
      return new Response('Unauthorized', { status: 401 })
    }

    const pair = new WebSocketPair()
    const client = pair[0]
    const server = pair[1]

    const initial: RoomPresenceAttachment = {
      userId,
      username,
      currentDay: 0,
      currentNetWorth: 50_000,
      status: 'joined',
    }

    this.ctx.acceptWebSocket(server)
    ;(server as CfWebSocket).serializeAttachment(initial)

    this.broadcast({ type: 'presence_sync', players: this.collectPresence() })

    return new Response(null, { status: 101, webSocket: client } as ResponseInit & { webSocket: WebSocket })
  }

  async webSocketMessage(ws: CfWebSocket, message: string | ArrayBuffer): Promise<void> {
    if (typeof message !== 'string' || message.length > 4096) return
    const att = ws.deserializeAttachment() as RoomPresenceAttachment | null
    if (!att?.userId) return

    let msg: Record<string, unknown>
    try {
      msg = JSON.parse(message) as Record<string, unknown>
    } catch {
      return
    }

    if (msg.type === 'track' && msg.state && typeof msg.state === 'object') {
      const next = msg.state as Partial<RoomPresenceAttachment>
      const validStatus =
        next.status === 'joined' ||
        next.status === 'playing' ||
        next.status === 'finished' ||
        next.status === 'left'
          ? next.status
          : att.status
      const updated: RoomPresenceAttachment = {
        userId: att.userId,
        username: att.username,
        currentDay: typeof next.currentDay === 'number' && Number.isFinite(next.currentDay)
          ? Math.max(0, Math.trunc(next.currentDay))
          : att.currentDay,
        currentNetWorth: typeof next.currentNetWorth === 'number' && Number.isFinite(next.currentNetWorth)
          ? Math.round(next.currentNetWorth)
          : att.currentNetWorth,
        status: validStatus,
      }
      ws.serializeAttachment(updated)
      this.broadcast({ type: 'presence_sync', players: this.collectPresence() })
      return
    }

    if (msg.type === 'player_finished' && msg.payload && typeof msg.payload === 'object') {
      const payload = msg.payload as { finalNetWorth?: unknown }
      this.broadcast({
        type: 'player_finished',
        payload: {
          userId: att.userId,
          username: att.username,
          finalNetWorth:
            typeof payload.finalNetWorth === 'number' && Number.isFinite(payload.finalNetWorth)
              ? Math.round(payload.finalNetWorth)
              : att.currentNetWorth,
        },
      })
      return
    }

    if (msg.type === 'player_left') {
      this.broadcast({
        type: 'player_left',
        payload: { userId: att.userId },
      })
    }
  }

  async webSocketClose(ws: CfWebSocket): Promise<void> {
    this.broadcast({ type: 'presence_sync', players: this.collectPresence() }, ws)
  }

  async webSocketError(ws: CfWebSocket): Promise<void> {
    this.broadcast({ type: 'presence_sync', players: this.collectPresence() }, ws)
  }
}

function parseSessionCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=')
    if (idx === -1) continue
    const name = part.slice(0, idx).trim()
    if (name === '__Secure-mh.session_token' || name === 'mh.session_token') {
      try {
        return decodeURIComponent(part.slice(idx + 1).trim())
      } catch {
        return null
      }
    }
  }
  return null
}

async function verifyBetterAuthCookie(rawValue: string, secret: string): Promise<string | null> {
  const dotIdx = rawValue.lastIndexOf('.')
  if (dotIdx <= 0) return null
  const token = rawValue.slice(0, dotIdx)
  const sigB64 = rawValue.slice(dotIdx + 1)

  let sigBytes: Uint8Array
  try {
    const binary = atob(sigB64)
    sigBytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) sigBytes[i] = binary.charCodeAt(i)
  } catch {
    return null
  }

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['verify']
  )
  const valid = await crypto.subtle.verify(
    'HMAC',
    key,
    sigBytes as unknown as BufferSource,
    new TextEncoder().encode(token)
  )
  return valid ? token : null
}

const worker = {
  async fetch(request: Request, env: WorkerEnv, ctx: CfExecutionContext): Promise<Response> {
    const url = new URL(request.url)

    // Canonicalize www and workers.dev to apex (exempt Stripe webhooks, which don't follow 308s).
    if (
      (url.hostname === 'www.markethustle.game' || url.hostname.endsWith('.workers.dev')) &&
      !url.pathname.startsWith('/api/webhooks/')
    ) {
      return Response.redirect(`https://markethustle.game${url.pathname}${url.search}`, 308)
    }

    // Proxy PostHog directly at the edge, bypassing OpenNext and trailing-slash 308 redirects.
    if (url.pathname === '/ingest' || url.pathname.startsWith('/ingest/')) {
      const targetUrl = url.pathname.startsWith('/ingest/static/')
        ? `https://us-assets.i.posthog.com/static/${url.pathname.slice('/ingest/static/'.length)}${url.search}`
        : `https://us.i.posthog.com/${url.pathname.slice('/ingest/'.length)}${url.search}`
      const headers = new Headers(request.headers)
      headers.delete('cookie')
      headers.delete('host')
      const body = request.method !== 'GET' && request.method !== 'HEAD' ? request.body : undefined
      return fetch(targetUrl, { method: request.method, headers, body, redirect: 'manual' })
    }

    const wsMatch = url.pathname.match(/^\/ws\/rooms\/([^/]+)$/)
    if (wsMatch && request.headers.get('upgrade')?.toLowerCase() === 'websocket') {
      const roomId = decodeURIComponent(wsMatch[1])
      const secret = typeof env.BETTER_AUTH_SECRET === 'string' ? env.BETTER_AUTH_SECRET.trim() : ''
      if (!secret) {
        return new Response('Auth not configured', { status: 500 })
      }

      const rawCookie = parseSessionCookie(request.headers.get('cookie'))
      const token = rawCookie ? await verifyBetterAuthCookie(rawCookie, secret) : null
      if (!token) {
        return new Response('Unauthorized', { status: 401 })
      }

      const row = await env.DB.prepare(
        `SELECT s.user_id, s.expires_at, rp.username
         FROM "session" s
         INNER JOIN "room_players" rp ON rp.user_id = s.user_id AND rp.room_id = ?
         INNER JOIN "rooms" r ON r.id = rp.room_id
         WHERE s.token = ?
           AND rp.status != 'left'
           AND r.status != 'finished'
         LIMIT 1`
      )
        .bind(roomId, token)
        .first<{ user_id: string; expires_at: number; username: string }>()

      if (!row || Number(row.expires_at) <= Date.now()) {
        return new Response('Forbidden', { status: 403 })
      }

      const forwardedHeaders = new Headers(request.headers)
      forwardedHeaders.set('x-room-user-id', row.user_id)
      forwardedHeaders.set('x-room-username', row.username)

      const stub = env.ROOM_HUB.getByName(roomId)
      return stub.fetch(new Request(request.url, { method: request.method, headers: forwardedHeaders }))
    }

    return openNextHandler.fetch(request, env, ctx)
  },
}

export default worker
