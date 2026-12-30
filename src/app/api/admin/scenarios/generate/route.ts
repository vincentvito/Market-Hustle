export const dynamic = 'force-dynamic'

import { requireAdmin } from '@/lib/admin/auth'
import { generateScenarioWithEngine } from '@/lib/admin/scenarioEngine'
import { getEnvVar } from '@/lib/cf-env'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const admin = await requireAdmin()
    if (!admin.ok) return admin.response

    const body = await request.json()
    const { prompt, duration, dayRange, existingDays } = body

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const parsedDuration = Number(duration)
    if (!Number.isInteger(parsedDuration) || parsedDuration < 1 || parsedDuration > 90) {
      return NextResponse.json({ error: 'Invalid duration' }, { status: 400 })
    }

    const apiKey = getEnvVar('ANTHROPIC_API_KEY')
    if (!apiKey) {
      return NextResponse.json({ error: 'ANTHROPIC_API_KEY not configured' }, { status: 500 })
    }

    const result = await generateScenarioWithEngine({
      apiKey,
      prompt: prompt.trim(),
      duration: parsedDuration,
      dayRange,
      existingDays,
    })

    return NextResponse.json({
      days: result.days,
      valid: result.valid,
      errors: result.errors.length > 0 ? result.errors : undefined,
      simulation: result.simulation,
      repaired: result.repaired,
    })
  } catch (error) {
    console.error('Generate scenario error:', error)
    const message = error instanceof Error ? error.message : 'Failed to generate scenario'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
