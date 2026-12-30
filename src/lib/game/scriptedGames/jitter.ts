import type { EncounterType } from '../types'
import type { ScriptedDay, ScriptedGameDefinition } from './types'

function randomOffset(): number {
  return Math.floor(Math.random() * 5) - 2 // -2, -1, 0, 1, 2
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

/**
 * Randomly shifts encounter and startupOffer days by ±2 days for single-player
 * random runs so players can't memorize exact meta-beat days across replays.
 * Never mutates the input scenario or touches news/forecast/surprise/flavor.
 */
export function jitterScenarioMetaBeats(
  scenario: ScriptedGameDefinition
): ScriptedGameDefinition {
  const duration = scenario.days.length
  if (duration < 10) return scenario

  const days: ScriptedDay[] = scenario.days.map((day) => ({ ...day }))

  // Extract and clear encounters
  const encounters: { originalDay: number; type: EncounterType }[] = []
  const startups: { originalDay: number; tier: 'angel' | 'vc' }[] = []

  for (const day of days) {
    if (day.encounter) {
      encounters.push({ originalDay: day.day, type: day.encounter })
      delete day.encounter
    }
    if (day.startupOffer) {
      startups.push({ originalDay: day.day, tier: day.startupOffer.tier })
      delete day.startupOffer
    }
  }

  const byDay = new Map<number, ScriptedDay>()
  for (const day of days) {
    byDay.set(day.day, day)
  }

  // Re-place encounters: within [3, duration - 2], at least 4 days apart
  const minEncDay = 3
  const maxEncDay = duration - 2
  const placedEncDays: number[] = []
  encounters.sort((a, b) => a.originalDay - b.originalDay)

  for (const enc of encounters) {
    let target = clamp(enc.originalDay + randomOffset(), minEncDay, maxEncDay)
    const isValid = (candidate: number) =>
      candidate >= minEncDay &&
      candidate <= maxEncDay &&
      byDay.has(candidate) &&
      placedEncDays.every((d) => Math.abs(d - candidate) >= 4)

    if (!isValid(target)) {
      // Fallback to closest valid day near originalDay
      let chosen = enc.originalDay
      for (let delta = 0; delta <= duration; delta++) {
        if (isValid(enc.originalDay + delta)) {
          chosen = enc.originalDay + delta
          break
        }
        if (isValid(enc.originalDay - delta)) {
          chosen = enc.originalDay - delta
          break
        }
      }
      target = chosen
    }

    if (byDay.has(target) && placedEncDays.every((d) => Math.abs(d - target) >= 4)) {
      byDay.get(target)!.encounter = enc.type
      placedEncDays.push(target)
    } else if (byDay.has(enc.originalDay)) {
      byDay.get(enc.originalDay)!.encounter = enc.type
      placedEncDays.push(enc.originalDay)
    }
  }

  // Re-place startup offers: within [2, duration - 4], no two on the same day
  const minStartupDay = 2
  const maxStartupDay = duration - 4
  const placedStartupDays = new Set<number>()
  startups.sort((a, b) => a.originalDay - b.originalDay)

  for (const offer of startups) {
    let target = clamp(offer.originalDay + randomOffset(), minStartupDay, maxStartupDay)
    if (!byDay.has(target) || placedStartupDays.has(target)) {
      for (let delta = 0; delta <= duration; delta++) {
        const up = offer.originalDay + delta
        const down = offer.originalDay - delta
        if (up >= minStartupDay && up <= maxStartupDay && byDay.has(up) && !placedStartupDays.has(up)) {
          target = up
          break
        }
        if (down >= minStartupDay && down <= maxStartupDay && byDay.has(down) && !placedStartupDays.has(down)) {
          target = down
          break
        }
      }
    }
    if (byDay.has(target) && !placedStartupDays.has(target)) {
      byDay.get(target)!.startupOffer = { tier: offer.tier }
      placedStartupDays.add(target)
    }
  }

  return {
    ...scenario,
    days,
  }
}
