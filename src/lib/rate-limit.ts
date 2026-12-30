interface RateLimitEntry {
  timestamps: number[]
}

const store = new Map<string, RateLimitEntry>()

const SWEEP_INTERVAL = 60_000
const MAX_KEYS = 5_000
let lastSweep = 0

function sweep(windowMs: number, force = false) {
  const now = Date.now()
  if (!force && now - lastSweep < SWEEP_INTERVAL) return
  lastSweep = now
  const cutoff = now - windowMs
  store.forEach((entry, key) => {
    if (entry.timestamps.length === 0 || entry.timestamps[entry.timestamps.length - 1] < cutoff) {
      store.delete(key)
    }
  })
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetMs: number // ms until the oldest request in the window expires
}

export function rateLimit(
  key: string,
  { limit, windowMs, tier }: { limit: number; windowMs: number; tier: string }
): RateLimitResult {
  const now = Date.now()
  const cutoff = now - windowMs

  sweep(windowMs)

  const bucketKey = `${tier}:${key}`
  let entry = store.get(bucketKey)
  if (!entry) {
    if (store.size >= MAX_KEYS) {
      sweep(windowMs, true)
      if (store.size >= MAX_KEYS) {
        const oldestKey = store.keys().next().value
        if (oldestKey !== undefined) store.delete(oldestKey)
      }
    }
    entry = { timestamps: [] }
    store.set(bucketKey, entry)
  }

  entry.timestamps = entry.timestamps.filter((t) => t > cutoff)

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0]
    return {
      allowed: false,
      remaining: 0,
      resetMs: oldest + windowMs - now,
    }
  }

  entry.timestamps.push(now)
  return {
    allowed: true,
    remaining: limit - entry.timestamps.length,
    resetMs: windowMs,
  }
}
