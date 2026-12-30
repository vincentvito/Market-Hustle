export type RNG = () => number

/**
 * Deterministic 32-bit PRNG (Mulberry32). Pure JS, identical across
 * Node, browser, and Cloudflare Workers (workerd).
 */
export function mulberry32(seed: number): RNG {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function randInt(rng: RNG, min: number, max: number): number {
  if (max <= min) return min
  return min + Math.floor(rng() * (max - min + 1))
}

export function pick<T>(rng: RNG, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)]
}

export function weightedPick<T>(
  rng: RNG,
  items: readonly { item: T; weight: number }[]
): T {
  let total = 0
  for (const entry of items) {
    if (entry.weight > 0) total += entry.weight
  }
  if (total <= 0) return items[0].item
  let roll = rng() * total
  for (const entry of items) {
    if (entry.weight <= 0) continue
    roll -= entry.weight
    if (roll <= 0) return entry.item
  }
  return items[items.length - 1].item
}

export function shuffle<T>(rng: RNG, arr: readonly T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

/**
 * Scales non-zero asset effects slightly (±maxPct) for replay variety while
 * preserving sign, minimum meaningful magnitude, and safe single-day bounds.
 * If any original effect had |v| >= 0.12, guarantees at least one jittered
 * effect stays |v| >= 0.12 so resolution detection always triggers cleanly.
 */
export function jitterEffects(
  rng: RNG,
  effects: Record<string, number>,
  maxPct = 0.12
): Record<string, number> {
  const out: Record<string, number> = {}
  let origMaxKey = ''
  let origMaxAbs = 0

  for (const [assetId, raw] of Object.entries(effects)) {
    const absRaw = Math.abs(raw)
    if (absRaw > origMaxAbs) {
      origMaxAbs = absRaw
      origMaxKey = assetId
    }
    if (raw === 0) {
      out[assetId] = 0
      continue
    }
    const factor = 1 + (rng() * 2 - 1) * maxPct
    let val = round2(raw * factor)
    if (val > 0.30) val = 0.30
    if (val < -0.28) val = -0.28
    if (absRaw >= 0.02 && Math.abs(val) < 0.02) {
      val = raw > 0 ? 0.02 : -0.02
    }
    out[assetId] = val
  }

  if (origMaxAbs >= 0.12 && origMaxKey && Math.abs(out[origMaxKey]) < 0.12) {
    out[origMaxKey] = effects[origMaxKey] > 0 ? 0.12 : -0.12
  }

  return out
}
