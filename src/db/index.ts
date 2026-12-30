import { drizzle, type DrizzleD1Database } from 'drizzle-orm/d1'
import { getD1 } from '@/lib/cf-env'
import * as schema from './schema'

type DbInstance = DrizzleD1Database<typeof schema>

const d1Cache = new WeakMap<object, DbInstance>()

export function getDb(): DbInstance {
  const d1 = getD1()
  const existing = d1Cache.get(d1)
  if (existing) return existing
  const instance = drizzle(d1 as unknown as Parameters<typeof drizzle>[0], { schema })
  d1Cache.set(d1, instance)
  return instance
}

export const db: DbInstance = new Proxy({} as DbInstance, {
  get(_target, prop, receiver) {
    const instance = getDb()
    const value = Reflect.get(instance, prop, receiver)
    return typeof value === 'function' ? value.bind(instance) : value
  },
})
