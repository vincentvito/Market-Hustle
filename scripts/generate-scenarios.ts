/**
 * Batch CLI Scenario Generator using the v2 Scenario Engine.
 *
 * Usage:
 *   ANTHROPIC_API_KEY=sk-ant-... npx tsx scripts/generate-scenarios.ts "AI bubble melts up then pops" --duration 30 --out ./generated-scenario.json
 */
import fs from 'node:fs'
import path from 'node:path'
import { generateScenarioWithEngine } from '../src/lib/admin/scenarioEngine'

async function main() {
  const args = process.argv.slice(2)
  const promptParts: string[] = []
  let duration = 30
  let outFile = ''

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--duration' && args[i + 1]) {
      duration = Number(args[++i])
    } else if (args[i] === '--out' && args[i + 1]) {
      outFile = args[++i]
    } else {
      promptParts.push(args[i])
    }
  }

  const prompt = promptParts.join(' ').trim()
  if (!prompt) {
    console.error('Usage: ANTHROPIC_API_KEY=... npx tsx scripts/generate-scenarios.ts "<theme prompt>" [--duration 30] [--out file.json]')
    process.exit(1)
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    console.error('Error: ANTHROPIC_API_KEY environment variable is required.')
    process.exit(1)
  }

  console.log(`Generating ${duration}-day scenario for theme: "${prompt}"...`)
  const result = await generateScenarioWithEngine({
    apiKey,
    prompt,
    duration,
  })

  console.log(`\nResult: valid=${result.valid}, repaired=${result.repaired}`)
  console.log(
    `Simulation: Grade ${result.simulation.grade} (${result.simulation.score}/100) | Forecasts: ${result.simulation.predictionMarkets.totalForecasts} (${result.simulation.predictionMarkets.surpriseCount} upsets) | Canon Beats: ${result.simulation.familiarity.matchedCanonIds.length} | Active Sectors: ${result.simulation.pacing.activeAssetCount}/12`
  )

  if (result.errors.length > 0) {
    console.log('Validation errors:', result.errors)
  }
  if (result.simulation.issues.length > 0) {
    console.log('Simulation issues:', result.simulation.issues)
  }
  if (result.simulation.warnings.length > 0) {
    console.log('Simulation warnings:', result.simulation.warnings)
  }

  const payload = {
    title: result.blueprint?.title || prompt.slice(0, 60),
    description: result.blueprint?.logline || prompt,
    duration,
    days: result.days,
    simulation: {
      score: result.simulation.score,
      grade: result.simulation.grade,
    },
  }

  const target = outFile || path.resolve(process.cwd(), `generated-${Date.now()}.json`)
  fs.writeFileSync(target, JSON.stringify(payload, null, 2), 'utf8')
  console.log(`\nSaved scenario JSON to ${target}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
