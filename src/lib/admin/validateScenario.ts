const VALID_ASSET_IDS = [
  'nasdaq', 'biotech', 'defense', 'emerging', 'oil', 'uranium',
  'lithium', 'gold', 'coffee', 'btc', 'altcoins', 'tesla',
]

const VALID_LABEL_TYPES = ['news', 'rumor', 'gossip', 'breaking', 'developing', 'scheduled', 'none']

const VALID_ENCOUNTERS = ['sec', 'divorce', 'shitcoin', 'kidney', 'roulette', 'tax']

const VALID_STARTUP_TIERS = ['angel', 'vc']

export function validateScriptedDays(
  days: unknown[],
  expectedDuration: number,
  options?: { requireExactLength?: boolean }
): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!Array.isArray(days)) {
    return { valid: false, errors: ['days must be an array'] }
  }

  if (days.length > expectedDuration) {
    errors.push(`Too many days: got ${days.length}, expected max ${expectedDuration}`)
  }

  if (options?.requireExactLength && days.length !== expectedDuration) {
    errors.push(`Expected exactly ${expectedDuration} days, got ${days.length}`)
  }

  const seenDays = new Set<number>()

  for (let i = 0; i < days.length; i++) {
    const day = days[i] as Record<string, unknown>
    const label = `Day ${(day?.day as number) ?? i + 1}`

    if (!day || typeof day !== 'object') {
      errors.push(`${label}: must be an object`)
      continue
    }

    if (typeof day.day !== 'number' || !Number.isInteger(day.day) || day.day < 1 || day.day > expectedDuration) {
      errors.push(`${label}: day number must be integer 1-${expectedDuration}`)
    } else if (seenDays.has(day.day)) {
      errors.push(`${label}: duplicate day number ${day.day}`)
    } else {
      seenDays.add(day.day)
    }

    if (!Array.isArray(day.news) || day.news.length === 0) {
      errors.push(`${label}: must have at least 1 news item`)
      continue
    }

    const dayTotals: Record<string, number> = {}

    for (let j = 0; j < (day.news as unknown[]).length; j++) {
      const item = (day.news as Record<string, unknown>[])[j]
      const itemLabel = `${label}, News ${j + 1}`

      if (!item || typeof item !== 'object') {
        errors.push(`${itemLabel}: must be an object`)
        continue
      }

      if (!item.headline || typeof item.headline !== 'string') {
        errors.push(`${itemLabel}: headline is required`)
      }

      if (!item.effects || typeof item.effects !== 'object' || Array.isArray(item.effects)) {
        errors.push(`${itemLabel}: effects must be an object`)
      } else {
        for (const [assetId, value] of Object.entries(item.effects as Record<string, unknown>)) {
          if (!VALID_ASSET_IDS.includes(assetId)) {
            errors.push(`${itemLabel}: invalid asset ID "${assetId}"`)
          }
          if (typeof value !== 'number' || !Number.isFinite(value)) {
            errors.push(`${itemLabel}: effect for "${assetId}" must be a finite number`)
          } else {
            dayTotals[assetId] = (dayTotals[assetId] || 0) + value
          }
        }
      }

      if (!item.labelType || !VALID_LABEL_TYPES.includes(item.labelType as string)) {
        errors.push(`${itemLabel}: labelType must be one of ${VALID_LABEL_TYPES.join(', ')}`)
      }

      if (item.watch !== undefined && (typeof item.watch !== 'string' || item.watch.trim().length === 0)) {
        errors.push(`${itemLabel}: watch must be a non-empty string`)
      }

      if (item.forecast !== undefined) {
        if (!Array.isArray(item.forecast) || item.forecast.length < 2) {
          errors.push(`${itemLabel}: forecast must have at least 2 outcomes`)
        } else {
          let sum = 0
          for (const q of item.forecast as Array<Record<string, unknown>>) {
            if (!q || typeof q.label !== 'string' || !q.label.trim() || typeof q.percent !== 'number' || q.percent <= 0 || q.percent >= 100) {
              errors.push(`${itemLabel}: invalid forecast quote`)
            } else {
              sum += q.percent
            }
          }
          if (Math.abs(sum - 100) > 1.5) {
            errors.push(`${itemLabel}: forecast percentages must sum to ~100 (got ${sum})`)
          }
        }
      }

      if (item.surprise !== undefined) {
        const s = item.surprise as Record<string, unknown>
        const fav = s?.favorite as Record<string, unknown> | undefined
        const act = s?.actual as Record<string, unknown> | undefined
        if (
          !s ||
          typeof s !== 'object' ||
          typeof fav?.label !== 'string' ||
          typeof fav?.percent !== 'number' ||
          typeof act?.label !== 'string' ||
          typeof act?.percent !== 'number'
        ) {
          errors.push(`${itemLabel}: invalid surprise object`)
        }
      }
    }

    if (day.encounter && !VALID_ENCOUNTERS.includes(day.encounter as string)) {
      errors.push(`${label}: invalid encounter type "${day.encounter}"`)
    }

    if (day.startupOffer) {
      const offer = day.startupOffer as Record<string, unknown>
      if (!offer.tier || !VALID_STARTUP_TIERS.includes(offer.tier as string)) {
        errors.push(`${label}: startupOffer.tier must be "angel" or "vc"`)
      }
    }

    if (day.priceNudges && Array.isArray(day.priceNudges)) {
      for (const nudge of day.priceNudges as Record<string, unknown>[]) {
        if (!VALID_ASSET_IDS.includes(nudge.assetId as string)) {
          errors.push(`${label}: invalid priceNudge asset "${nudge.assetId}"`)
        }
        if (typeof nudge.nudge !== 'number' || !Number.isFinite(nudge.nudge)) {
          errors.push(`${label}: priceNudge for "${nudge.assetId}" must be a finite number`)
        } else {
          const id = nudge.assetId as string
          dayTotals[id] = (dayTotals[id] || 0) + nudge.nudge
        }
      }
    }

    for (const [assetId, total] of Object.entries(dayTotals)) {
      if (total < -0.75) {
        errors.push(`${label}: combined daily drop for "${assetId}" (${Math.round(total * 100)}%) exceeds -75% safety bound`)
      }
      if (total > 1.5) {
        errors.push(`${label}: combined daily gain for "${assetId}" (+${Math.round(total * 100)}%) exceeds +150% safety bound`)
      }
    }
  }

  return { valid: errors.length === 0, errors }
}

export function parseClaudeJSON(raw: string): unknown {
  let cleaned = raw.trim()
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '')
  }
  return JSON.parse(cleaned)
}

export { VALID_ASSET_IDS, VALID_LABEL_TYPES, VALID_ENCOUNTERS, VALID_STARTUP_TIERS }
