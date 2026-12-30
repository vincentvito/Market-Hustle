import { getCloudflareContext } from '@opennextjs/cloudflare'

export interface RuntimeEnv {
  HYPERDRIVE?: { connectionString: string }
  DATABASE_URL?: string
  NEXT_PUBLIC_SUPABASE_URL?: string
  NEXT_PUBLIC_SUPABASE_ANON_KEY?: string
  SUPABASE_SERVICE_ROLE_KEY?: string
  STRIPE_SECRET_KEY?: string
  STRIPE_WEBHOOK_SECRET?: string
  STRIPE_PRICE_LIFETIME?: string
  NEXT_PUBLIC_APP_URL?: string
  NEXT_PUBLIC_POSTHOG_KEY?: string
  ANTHROPIC_API_KEY?: string
}

interface CfExecutionContext {
  waitUntil(promise: Promise<unknown>): void
}

export function getWorkerContext(): { ctx?: CfExecutionContext; env: RuntimeEnv } {
  try {
    const cf = getCloudflareContext()
    return {
      ctx: cf.ctx,
      env: { ...(process.env as unknown as RuntimeEnv), ...(cf.env as unknown as RuntimeEnv) },
    }
  } catch {
    return { env: process.env as unknown as RuntimeEnv }
  }
}

export function getEnvVar(key: keyof Omit<RuntimeEnv, 'HYPERDRIVE'>): string | undefined {
  const { env } = getWorkerContext()
  const val = env[key] ?? process.env[key]
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : undefined
}
