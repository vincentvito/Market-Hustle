export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { profiles } from '@/db/schema'
import { eq } from 'drizzle-orm'

const VALID_THEMES = new Set(['arcade', 'modern3', 'modern3list', 'bloomberg'])
const VALID_DURATIONS = new Set([30, 45, 60])

export async function PATCH(request: NextRequest) {
  try {
    const user = await getSessionUser(request)

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json().catch(() => ({}))
    const { theme, duration } = body as { theme?: unknown; duration?: unknown }

    const updates: Partial<{ selectedTheme: string; selectedDuration: number }> = {}
    if (theme !== undefined) {
      if (typeof theme !== 'string' || !VALID_THEMES.has(theme)) {
        return NextResponse.json({ error: 'Invalid theme' }, { status: 400 })
      }
      updates.selectedTheme = theme
    }
    if (duration !== undefined) {
      if (typeof duration !== 'number' || !VALID_DURATIONS.has(duration)) {
        return NextResponse.json({ error: 'Invalid duration' }, { status: 400 })
      }
      if (duration > 30) {
        const [profile] = await db
          .select({ tier: profiles.tier })
          .from(profiles)
          .where(eq(profiles.id, user.id))
          .limit(1)
        if (profile?.tier !== 'pro') {
          return NextResponse.json({ error: 'Pro required for 45 and 60-day modes' }, { status: 403 })
        }
      }
      updates.selectedDuration = duration
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ success: true })
    }

    await db
      .update(profiles)
      .set(updates)
      .where(eq(profiles.id, user.id))

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error updating settings:', message, error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
