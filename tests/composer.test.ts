import assert from 'node:assert/strict'
import test from 'node:test'
import { ALL_MINI_ARCS, composeCandidateScenario, composeVerifiedScenario } from '../src/lib/game/composer'
import { analyzeScenarioPoolDiversity, simulateScenario } from '../src/lib/admin/simulateScenario'
import { validateScriptedDays } from '../src/lib/admin/validateScenario'

test('mini-arc library integrity (50+ arcs, valid odds & resolution punch)', () => {
  assert.ok(ALL_MINI_ARCS.length >= 50, `Expected >= 50 mini-arcs, got ${ALL_MINI_ARCS.length}`)
  const ids = new Set<string>()
  const cooldowns = new Set<string>()

  for (const arc of ALL_MINI_ARCS) {
    assert.ok(!ids.has(arc.id), `Duplicate arc id: ${arc.id}`)
    ids.add(arc.id)
    assert.ok(!cooldowns.has(arc.cooldownKey), `Duplicate cooldownKey across arcs: ${arc.cooldownKey}`)
    cooldowns.add(arc.cooldownKey)

    if (arc.day1Shock) {
      const maxAbs = Math.max(...Object.values(arc.day1Shock.effects).map(Math.abs))
      assert.ok(maxAbs >= 0.15, `${arc.id} day1Shock must have >= 15% breaking move`)
    } else {
      assert.ok(arc.setup && arc.favoriteBranch && arc.upsetBranch, `${arc.id} missing dual-branch fields`)
      assert.equal(
        arc.setup.favoritePercent + arc.setup.underdogPercent,
        100,
        `${arc.id} odds must sum to 100`
      )
      assert.ok(
        arc.setup.favoritePercent >= 56 && arc.setup.favoritePercent <= 68,
        `${arc.id} favoritePercent out of range: ${arc.setup.favoritePercent}`
      )
      const favMax = Math.max(...Object.values(arc.favoriteBranch.resolutionEffects).map(Math.abs))
      const upsMax = Math.max(...Object.values(arc.upsetBranch.resolutionEffects).map(Math.abs))
      assert.ok(favMax >= 0.14, `${arc.id} favoriteBranch resolution too small (${favMax})`)
      assert.ok(upsMax >= 0.14, `${arc.id} upsetBranch resolution too small (${upsMax})`)
    }
  }
})

test('1,000-seed Monte Carlo quality, uniqueness, and speed gate', () => {
  const start = Date.now()
  const fingerprints = new Set<string>()
  let rawFailures = 0
  let totalAttempts = 0
  let gradeS = 0
  let gradeA = 0
  let minScore = 100

  for (let seed = 1; seed <= 1000; seed++) {
    const { scenario, meta } = composeVerifiedScenario(seed)
    totalAttempts += meta.attempts
    if (meta.attempts > 1) rawFailures++

    const validation = validateScriptedDays(scenario.days, 30, { requireExactLength: true })
    assert.equal(
      validation.valid,
      true,
      `Seed ${seed} failed validation: ${validation.errors.join('; ')}`
    )

    const report = simulateScenario(scenario.days)
    assert.equal(
      report.issues.length,
      0,
      `Seed ${seed} (${meta.archetype}) has simulator issues: ${report.issues.join('; ')}`
    )
    assert.ok(
      report.score >= 90,
      `Seed ${seed} (${meta.archetype}) scored ${report.score} (< 90)`
    )
    assert.equal(
      report.predictionMarkets.orphanedDays.length,
      0,
      `Seed ${seed} has orphaned forecast days: ${report.predictionMarkets.orphanedDays.join(',')}`
    )

    if (report.score < minScore) minScore = report.score
    if (report.grade === 'S') gradeS++
    else if (report.grade === 'A') gradeA++

    const fp = `${meta.arcIds.join(',')}|${meta.upsetArcIds.join(',')}|${meta.archetype}`
    fingerprints.add(fp)
  }

  const elapsedMs = Date.now() - start
  const avgMs = elapsedMs / 1000
  console.log(
    `[composer 1000-seed] avgMs=${avgMs.toFixed(2)} avgAttempts=${(totalAttempts / 1000).toFixed(2)} ` +
      `retried=${rawFailures}/1000 minScore=${minScore} gradeS=${gradeS} gradeA=${gradeA} unique=${fingerprints.size}/1000`
  )

  assert.equal(fingerprints.size, 1000, `Expected 1000 unique games, got ${fingerprints.size}`)
  assert.ok(avgMs < 15, `Average generation time too slow: ${avgMs.toFixed(2)}ms`)
})

test('determinism: same seed produces identical scenario and meta', () => {
  const a = composeVerifiedScenario(42)
  const b = composeVerifiedScenario(42)
  assert.deepEqual(a, b)
})

test('anti-metronome pool diversity across 100 composed runs', () => {
  const pool = []
  for (let seed = 1; seed <= 100; seed++) {
    pool.push(composeVerifiedScenario(seed).scenario)
  }
  const diversity = analyzeScenarioPoolDiversity(pool)
  console.log('[composer diversity 100]', JSON.stringify(diversity))

  assert.ok(
    Object.keys(diversity.firstRumorDayDistribution).length >= 3,
    `Expected >= 3 distinct first rumor days, got ${JSON.stringify(diversity.firstRumorDayDistribution)}`
  )
  assert.ok(
    diversity.firstStartupDayDistinctCount >= 10,
    `Expected >= 10 distinct first startup days, got ${diversity.firstStartupDayDistinctCount}`
  )
  assert.ok(diversity.day1ShockCount >= 20, `Expected >= 20 Day-1 shocks, got ${diversity.day1ShockCount}`)
  assert.ok(diversity.lateCrashScenarioCount >= 20, `Expected >= 20 late crashes, got ${diversity.lateCrashScenarioCount}`)
  assert.ok(diversity.buzzerBeaterCount >= 20, `Expected >= 20 buzzer-beaters, got ${diversity.buzzerBeaterCount}`)
  assert.ok(diversity.quietDayScenarioCount >= 60, `Expected >= 60 quiet-day runs, got ${diversity.quietDayScenarioCount}`)
})

test('honest prediction-market odds calibration across 200 raw seeds', () => {
  let totalForecasts = 0
  let totalSurprises = 0
  for (let seed = 1; seed <= 200; seed++) {
    const { scenario } = composeCandidateScenario(seed)
    const report = simulateScenario(scenario.days)
    totalForecasts += report.predictionMarkets.totalForecasts
    totalSurprises += report.predictionMarkets.surpriseCount
  }
  const upsetRate = totalSurprises / totalForecasts
  console.log(`[composer odds] totalForecasts=${totalForecasts} totalSurprises=${totalSurprises} upsetRate=${(upsetRate * 100).toFixed(1)}%`)
  assert.ok(
    upsetRate >= 0.28 && upsetRate <= 0.48,
    `Upset rate ${(upsetRate * 100).toFixed(1)}% outside honest calibration range [28%, 48%]`
  )
})

test('causal continuity, canon familiarity (>= 5), and zero duplicate cooldownKeys', () => {
  for (let seed = 1; seed <= 100; seed++) {
    const { scenario, meta } = composeVerifiedScenario(seed)
    const report = simulateScenario(scenario.days)
    assert.ok(
      report.familiarity.matchedCanonIds.length >= 5,
      `Seed ${seed} matched only ${report.familiarity.matchedCanonIds.length} canon beats`
    )
    const uniqueCooldowns = new Set(meta.cooldownKeys)
    assert.equal(uniqueCooldowns.size, meta.cooldownKeys.length, `Seed ${seed} had duplicate cooldownKey`)

    // Zero duplicate flavor headlines inside a single 30-day run
    const flavors = scenario.days.map((d) => d.flavorHeadline).filter(Boolean)
    assert.equal(new Set(flavors).size, flavors.length, `Seed ${seed} had duplicate flavor headlines`)
  }
})
