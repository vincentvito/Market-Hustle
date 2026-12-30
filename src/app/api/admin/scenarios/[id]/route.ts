export const dynamic = 'force-dynamic'

import { db } from '@/db'
import { scenarios } from '@/db/schema'
import { requireAdmin } from '@/lib/admin/auth'
import { eq } from 'drizzle-orm'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin()
    if (!admin.ok) return admin.response

    const { id } = await params

    const [row] = await db
      .select()
      .from(scenarios)
      .where(eq(scenarios.id, id))
      .limit(1)

    if (!row) {
      return NextResponse.json({ error: 'Scenario not found' }, { status: 404 })
    }

    return NextResponse.json({
      ...row,
      days: JSON.parse(row.days),
      initialPrices: row.initialPrices ? JSON.parse(row.initialPrices) : null,
    })
  } catch (error) {
    console.error('Get scenario error:', error)
    return NextResponse.json({ error: 'Failed to get scenario' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin()
    if (!admin.ok) return admin.response

    const { id } = await params
    const updates = await request.json()

    const updateData: Record<string, unknown> = { updatedAt: new Date() }

    if (updates.title !== undefined) updateData.title = updates.title
    if (updates.description !== undefined) updateData.description = updates.description
    if (updates.days !== undefined) updateData.days = JSON.stringify(updates.days)
    if (updates.initialPrices !== undefined) {
      updateData.initialPrices = updates.initialPrices ? JSON.stringify(updates.initialPrices) : null
    }

    await db
      .update(scenarios)
      .set(updateData)
      .where(eq(scenarios.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Update scenario error:', error)
    return NextResponse.json({ error: 'Failed to update scenario' }, { status: 500 })
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin()
    if (!admin.ok) return admin.response

    const { id } = await params

    await db
      .update(scenarios)
      .set({ status: 'archived', updatedAt: new Date() })
      .where(eq(scenarios.id, id))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete scenario error:', error)
    return NextResponse.json({ error: 'Failed to delete scenario' }, { status: 500 })
  }
}
