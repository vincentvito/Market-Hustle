// Ambient typings for OpenNext generated worker entrypoint and minimal Cloudflare Worker runtime types.
// Allows `tsc --noEmit` to pass without loading global @cloudflare/workers-types over browser DOM globals.

interface CfD1PreparedStatement {
  bind(...values: unknown[]): CfD1PreparedStatement
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>
  run(): Promise<{ success: boolean; meta: Record<string, unknown> }>
  raw<T = unknown[]>(): Promise<T[]>
}

interface CfD1Database {
  prepare(query: string): CfD1PreparedStatement
  batch<T = unknown>(statements: CfD1PreparedStatement[]): Promise<T[]>
  exec(query: string): Promise<unknown>
}

interface CfDurableObjectStub {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>
}

interface CfDurableObjectNamespace {
  getByName(name: string): CfDurableObjectStub
  idFromName(name: string): unknown
  get(id: unknown): CfDurableObjectStub
}

interface CfEmailMessage {
  from: { name?: string; email: string } | string
  to: string | string[]
  subject: string
  text?: string
  html?: string
  replyTo?: { name?: string; email: string } | string
}

interface CfEmailBinding {
  send(message: CfEmailMessage): Promise<unknown>
}

interface CfWebSocket extends WebSocket {
  serializeAttachment(value: unknown): void
  deserializeAttachment(): unknown
}

interface CfDurableObjectState {
  acceptWebSocket(ws: WebSocket, tags?: string[]): void
  getWebSockets(tag?: string): CfWebSocket[]
  setWebSocketAutoResponse(pair: unknown): void
}

interface CfExecutionContext {
  waitUntil(promise: Promise<unknown>): void
  passThroughOnException(): void
}

declare module 'cloudflare:workers' {
  export class DurableObject<Env = unknown> {
    protected ctx: CfDurableObjectState
    protected env: Env
    constructor(ctx: CfDurableObjectState, env: Env)
  }
}

declare var WebSocketPair: {
  new (): { 0: WebSocket; 1: WebSocket }
}

declare var WebSocketRequestResponsePair: {
  new (request: string, response: string): unknown
}

declare module '*/.open-next/worker.js' {
  const worker: {
    fetch(request: Request, env: unknown, ctx: CfExecutionContext): Promise<Response>
  }
  export default worker
}

declare module './.open-next/worker.js' {
  const worker: {
    fetch(request: Request, env: unknown, ctx: CfExecutionContext): Promise<Response>
  }
  export default worker
}
