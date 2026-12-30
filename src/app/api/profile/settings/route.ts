export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/db'
import { profiles } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function PATCH(request: NextRequest) {
  try {
    const user = await getSessionUser(request)

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { theme, duration } = await request.json()

    const updates: Partial<{ selectedTheme: string; selectedDuration: number }> = {}
    if (theme !== undefined) updates.selectedTheme = theme
    if (duration !== undefined) updates.selectedDuration = duration

    await db
      .update(profiles)
      .set(updates)
      .where(eq(profiles.id, user.id))

    return NextResponse.json({ success: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error updating settings:', message, error)
    return NextResponse.json({ error: `Failed to update settings: ${message}` }, { status: 500 })
  }
}
