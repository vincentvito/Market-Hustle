import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/db'
import { profiles } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { validateUsername } from '@/lib/usernames'

export async function POST(request: NextRequest) {
  try {
    const { username } = await request.json()
    const check = validateUsername(username)

    if (!check.valid) {
      return NextResponse.json(
        { available: false, reason: check.reason },
        { status: username ? 200 : 400 }
      )
    }

    const existing = await db
      .select({ id: profiles.id })
      .from(profiles)
      .where(eq(profiles.username, check.normalized))
      .limit(1)

    if (existing.length > 0) {
      return NextResponse.json({
        available: false,
        reason: 'This username is already taken',
      })
    }

    return NextResponse.json({ available: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error checking username:', message, error)
    return NextResponse.json(
      { available: false, reason: 'Username check failed' },
      { status: 500 }
    )
  }
}
