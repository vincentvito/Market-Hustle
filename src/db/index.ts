import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import { Pool, types } from 'pg'
import { after } from 'next/server'
import { getWorkerContext } from '@/lib/cf-env'
import * as schema from './schema'

// Keep Postgres DATE (OID 1082) as 'YYYY-MM-DD' strings so existing date handling stays consistent.
types.setTypeParser(1082, (value: string) => value)

type DbInstance = NodePgDatabase<typeof schema>

const globalForDb = globalThis as typeof globalThis & {
  __marketHustlePgPool?: Pool
  __marketHustleDb?: DbInstance
}

const requestDbs = new WeakMap<object, DbInstance>()

function resolveConnectionString(env: { HYPERDRIVE?: { connectionString: string }; DATABASE_URL?: string }): string {
  const url = env.HYPERDRIVE?.connectionString || env.DATABASE_URL || process.env.DATABASE_URL
  if (!url) {
    throw new Error('DATABASE_URL or HYPERDRIVE binding is required')
  }
  return url
}

export function getDb(): DbInstance {
  const { ctx, env } = getWorkerContext()

  if (ctx) {
    const existing = requestDbs.get(ctx)
    if (existing) return existing

    const pool = new Pool({
      connectionString: resolveConnectionString(env),
      max: 3,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 5_000,
    })
    const instance = drizzle(pool, { schema })
    requestDbs.set(ctx, instance)

    const cleanup = () => {
      pool.end().catch(() => {})
    }
    try {
      after(cleanup)
    } catch {
      ctx.waitUntil(pool.end().catch(() => {}))
    }
    return instance
  }

  if (!globalForDb.__marketHustleDb) {
    const pool = new Pool({
      connectionString: resolveConnectionString(env),
      max: 5,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 20_000,
    })
    globalForDb.__marketHustlePgPool = pool
    globalForDb.__marketHustleDb = drizzle(pool, { schema })
  }

  return globalForDb.__marketHustleDb
}

export const db: DbInstance = new Proxy({} as DbInstance, {
  get(_target, prop, receiver) {
    const instance = getDb()
    const value = Reflect.get(instance, prop, receiver)
    return typeof value === 'function' ? value.bind(instance) : value
  },
})
