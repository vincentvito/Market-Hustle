export const dynamic = 'force-dynamic'

import { db } from '@/db'
import { scenarios } from '@/db/schema'
import { desc, eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const rows = await db
      .select({
        id: scenarios.id,
        title: scenarios.title,
        description: scenarios.description,
        duration: scenarios.duration,
      })
      .from(scenarios)
      .where(eq(scenarios.status, 'published'))
      .orderBy(desc(scenarios.updatedAt))

    return NextResponse.json(
      { scenarios: rows },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    )
  } catch (error) {
    console.error('List published scenarios error:', error)
    return NextResponse.json({ error: 'Failed to load scenarios' }, { status: 500 })
  }
}
