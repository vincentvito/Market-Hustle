import { NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { db } from '@/db'
import { profiles } from '@/db/schema'
import { eq, and } from 'drizzle-orm'

export async function requireAdmin(): Promise<
  { ok: true; userId: string; email: string | null } | { ok: false; response: NextResponse }
> {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Not authenticated' }, { status: 401 }),
    }
  }

  const [admin] = await db
    .select({ isAdmin: profiles.isAdmin })
    .from(profiles)
    .where(and(eq(profiles.id, user.id), eq(profiles.isAdmin, true)))
    .limit(1)

  if (!admin) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Access denied' }, { status: 403 }),
    }
  }

  return { ok: true, userId: user.id, email: user.email ?? null }
}
