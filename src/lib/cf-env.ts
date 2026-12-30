import { getCloudflareContext } from '@opennextjs/cloudflare'

export interface RuntimeEnv {
  DB?: CfD1Database
  EMAIL?: CfEmailBinding
  ROOM_HUB?: CfDurableObjectNamespace
  BETTER_AUTH_SECRET?: string
  BETTER_AUTH_URL?: string
  STRIPE_SECRET_KEY?: string
  STRIPE_WEBHOOK_SECRET?: string
  STRIPE_PRICE_LIFETIME?: string
  NEXT_PUBLIC_APP_URL?: string
  NEXT_PUBLIC_POSTHOG_KEY?: string
  ANTHROPIC_API_KEY?: string
}

export function getWorkerContext(): { ctx?: CfExecutionContext; env: RuntimeEnv } {
  try {
    const cf = getCloudflareContext()
    return {
      ctx: cf.ctx as CfExecutionContext | undefined,
      env: { ...(process.env as unknown as RuntimeEnv), ...(cf.env as unknown as RuntimeEnv) },
    }
  } catch {
    return { env: process.env as unknown as RuntimeEnv }
  }
}

export function getD1(): CfD1Database {
  const { env } = getWorkerContext()
  if (!env.DB) {
    throw new Error('Cloudflare D1 binding DB is required')
  }
  return env.DB
}

export function getEnvVar(
  key: keyof Omit<RuntimeEnv, 'DB' | 'EMAIL' | 'ROOM_HUB'>
): string | undefined {
  const { env } = getWorkerContext()
  const val = env[key] ?? process.env[key]
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : undefined
}
