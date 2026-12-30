/**
 * Validates, simulates, and upserts curated THEMED_SCENARIOS into public.scenarios.
 *
 * Usage:
 *   DATABASE_URL="postgres://..." npx tsx scripts/upload-scenarios.ts
 *   npx tsx scripts/upload-scenarios.ts --dry-run
 */
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'
import { eq } from 'drizzle-orm'
import { scenarios } from '../src/db/schema'
import { validateScriptedDays } from '../src/lib/admin/validateScenario'
import { simulateScenario } from '../src/lib/admin/simulateScenario'
import { THEMED_SCENARIOS } from '../src/lib/game/scriptedGames/themedScenarios'

async function main() {
  const dryRun = process.argv.includes('--dry-run')

  // Gate: every scenario must pass validation and score >= 80 with 0 hard issues
  for (const s of THEMED_SCENARIOS) {
    const validation = validateScriptedDays(s.days, s.duration, { requireExactLength: true })
    const sim = simulateScenario(s.days, s.initialPrices)
    console.log(
      `[${s.id}] "${s.title}" -> valid=${validation.valid}, Grade ${sim.grade} (${sim.score}/100), forecasts=${sim.predictionMarkets.totalForecasts} (${sim.predictionMarkets.surpriseCount} upsets), canon=${sim.familiarity.matchedCanonIds.length}, sectors=${sim.pacing.activeAssetCount}/12`
    )
    if (!validation.valid) {
      console.error('  Validation errors:', validation.errors)
      process.exit(1)
    }
    if (sim.issues.length > 0 || sim.score < 80) {
      console.error('  Simulation gate failed:', { issues: sim.issues, warnings: sim.warnings, score: sim.score })
      process.exit(1)
    }
  }

  if (dryRun) {
    console.log('\nDry run passed! All scenarios meet quality gate.')
    return
  }

  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    console.error('Error: DATABASE_URL is required (or pass --dry-run).')
    process.exit(1)
  }

  const client = postgres(databaseUrl, { prepare: false })
  const db = drizzle(client)

  try {
    for (const s of THEMED_SCENARIOS) {
      const existing = await db
        .select({ id: scenarios.id })
        .from(scenarios)
        .where(eq(scenarios.title, s.title))
        .limit(1)

      if (existing.length > 0) {
        await db
          .update(scenarios)
          .set({
            description: s.description,
            duration: s.duration,
            status: 'published',
            days: JSON.stringify(s.days),
            initialPrices: s.initialPrices ? JSON.stringify(s.initialPrices) : null,
            updatedAt: new Date(),
          })
          .where(eq(scenarios.id, existing[0].id))
        console.log(`Updated "${s.title}" (${existing[0].id})`)
      } else {
        const [inserted] = await db
          .insert(scenarios)
          .values({
            title: s.title,
            description: s.description,
            duration: s.duration,
            status: 'published',
            days: JSON.stringify(s.days),
            initialPrices: s.initialPrices ? JSON.stringify(s.initialPrices) : null,
          })
          .returning({ id: scenarios.id })
        console.log(`Inserted "${s.title}" (${inserted.id})`)
      }
    }
  } finally {
    await client.end()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
