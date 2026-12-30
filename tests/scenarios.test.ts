import test from 'node:test'
import assert from 'node:assert/strict'
import { validateScriptedDays } from '../src/lib/admin/validateScenario'
import {
  analyzeScenarioPoolDiversity,
  simulateScenario,
} from '../src/lib/admin/simulateScenario'
import { THEMED_SCENARIOS } from '../src/lib/game/scriptedGames/themedScenarios'
import { jitterScenarioMetaBeats } from '../src/lib/game/scriptedGames/jitter'
import { SCRIPTED_GAME_1 } from '../src/lib/game/scriptedGames/script1_yellowstone'
import { SCRIPTED_GAME_2 } from '../src/lib/game/scriptedGames/script2_worldWar'
import { SCRIPTED_GAME_3 } from '../src/lib/game/scriptedGames/script3_rollercoaster'

test('all 12 curated themed 30-day scenarios pass validation and simulation quality gate (>= 90)', () => {
  assert.equal(THEMED_SCENARIOS.length, 12)

  for (const scenario of THEMED_SCENARIOS) {
    const validation = validateScriptedDays(scenario.days, scenario.duration, {
      requireExactLength: true,
    })
    assert.equal(
      validation.valid,
      true,
      `${scenario.id} failed validation: ${validation.errors.join('; ')}`
    )

    const sim = simulateScenario(scenario.days, scenario.initialPrices)
    assert.equal(
      sim.issues.length,
      0,
      `${scenario.id} has simulation hard issues: ${sim.issues.join('; ')}`
    )
    assert.ok(
      sim.score >= 90,
      `${scenario.id} scored ${sim.score}/100 (< 90). Warnings: ${sim.warnings.join('; ')}`
    )
    assert.ok(
      sim.predictionMarkets.totalForecasts >= 6,
      `${scenario.id} only has ${sim.predictionMarkets.totalForecasts} forecast setups`
    )
    assert.ok(
      sim.predictionMarkets.surpriseCount >= 2,
      `${scenario.id} only has ${sim.predictionMarkets.surpriseCount} underdog surprises`
    )
    assert.ok(
      sim.familiarity.matchedCanonIds.length >= 6,
      `${scenario.id} only matched ${sim.familiarity.matchedCanonIds.length} canon beats`
    )
  }
})

test('pool pacing diversity (anti-metronome) across all 12 themed scenarios', () => {
  const diversity = analyzeScenarioPoolDiversity(THEMED_SCENARIOS)

  assert.equal(diversity.totalScenarios, 12)
  assert.ok(
    diversity.maxSameFirstRumorDay <= 5,
    `Too many scenarios open with a rumor on the same day: ${JSON.stringify(diversity.firstRumorDayDistribution)}`
  )
  assert.ok(
    diversity.firstStartupDayDistinctCount >= 6,
    `First startup offer days are too predictable (${diversity.firstStartupDayDistinctCount} distinct): ${diversity.firstStartupDays.join(', ')}`
  )
  assert.ok(
    diversity.day1ShockCount >= 4,
    `Expected >= 4 Day-1 surprise shock openers, got ${diversity.day1ShockCount}`
  )
  assert.ok(
    diversity.lateCrashScenarioCount >= 5,
    `Expected >= 5 late-game crash scenarios (Days 26-30), got ${diversity.lateCrashScenarioCount}`
  )
  assert.ok(
    diversity.buzzerBeaterCount >= 3,
    `Expected >= 3 buzzer-beater finales (forecast resolving Day 29-30), got ${diversity.buzzerBeaterCount}`
  )
  assert.ok(
    diversity.quietDayScenarioCount >= 4,
    `Expected >= 4 scenarios with calm/quiet days, got ${diversity.quietDayScenarioCount}`
  )
})

test('jitterScenarioMetaBeats shifts meta-beats safely without mutating source', () => {
  const source = THEMED_SCENARIOS[0]
  const snapshot = JSON.stringify(source.days)

  for (let i = 0; i < 20; i++) {
    const jittered = jitterScenarioMetaBeats(source)
    assert.equal(jittered.days.length, 30)
    assert.equal(JSON.stringify(source.days), snapshot, 'source scenario must not be mutated')

    const encDays = jittered.days.filter((d) => d.encounter).map((d) => d.day).sort((a, b) => a - b)
    const origEncCount = source.days.filter((d) => d.encounter).length
    assert.equal(encDays.length, origEncCount)
    for (let j = 0; j < encDays.length; j++) {
      assert.ok(encDays[j] >= 3 && encDays[j] <= 28, `encounter day ${encDays[j]} out of bounds`)
      if (j > 0) {
        assert.ok(encDays[j] - encDays[j - 1] >= 4, `encounters too close: ${encDays.join(', ')}`)
      }
    }

    const startupDays = jittered.days.filter((d) => d.startupOffer).map((d) => d.day)
    const origStartupCount = source.days.filter((d) => d.startupOffer).length
    assert.equal(startupDays.length, origStartupCount)
    assert.equal(new Set(startupDays).size, startupDays.length, 'startup days must not collide')

    // All news & forecasts preserved verbatim
    for (let d = 0; d < 30; d++) {
      assert.deepEqual(jittered.days[d].news, source.days[d].news)
    }
  }
})

test('built-in scripted games 1-3 validate and simulate cleanly', () => {
  for (const game of [SCRIPTED_GAME_1, SCRIPTED_GAME_2, SCRIPTED_GAME_3]) {
    const validation = validateScriptedDays(game.days, 30, { requireExactLength: true })
    assert.equal(
      validation.valid,
      true,
      `${game.id} failed validation: ${validation.errors.join('; ')}`
    )
    const sim = simulateScenario(game.days, game.initialPrices)
    assert.equal(sim.daysCount, 30)
    assert.ok(sim.score >= 60, `${game.id} simulation score unexpectedly low: ${sim.score}`)
  }
})
