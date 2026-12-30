import type Stripe from 'stripe'
import { createServerClient } from '@supabase/ssr'
import { eq, sql } from 'drizzle-orm'
import { db } from '@/db'
import { profiles, subscriptions } from '@/db/schema'
import { createAdminClient } from '@/lib/supabase/server'
import { getEnvVar } from '@/lib/cf-env'
import { MARKET_HUSTLE_PROJECT } from './server'

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isMarketHustleSession(session: Stripe.Checkout.Session): boolean {
  return session.metadata?.project === MARKET_HUSTLE_PROJECT
}

export interface FulfillCheckoutResult {
  status: 'fulfilled' | 'pending' | 'ignored'
  userId?: string
  isNewUser?: boolean
  customerEmail?: string | null
}

async function authUserExists(userId: string): Promise<boolean> {
  const result = await db.execute<{ found: boolean }>(
    sql`SELECT app_internal.auth_user_exists(${userId}::uuid) AS found`
  )
  return Boolean(result.rows[0]?.found)
}

async function findAuthUserIdByEmail(email: string): Promise<string | null> {
  const result = await db.execute<{ id: string | null }>(
    sql`SELECT app_internal.get_auth_user_id_by_email(${email}) AS id`
  )
  return result.rows[0]?.id ?? null
}

export async function fulfillCheckoutSession(
  session: Stripe.Checkout.Session
): Promise<FulfillCheckoutResult> {
  if (!isMarketHustleSession(session) || session.mode !== 'payment') {
    console.log(
      JSON.stringify({
        event: 'stripe_session_ignored',
        sessionId: session.id,
        project: session.metadata?.project ?? null,
        mode: session.mode,
      })
    )
    return { status: 'ignored' }
  }

  if (session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') {
    return { status: 'pending' }
  }

  const rawUserId = (session.client_reference_id || session.metadata?.user_id || '').trim()
  const customerId =
    typeof session.customer === 'string'
      ? session.customer
      : session.customer?.id ?? null
  const paymentIntentId =
    typeof session.payment_intent === 'string'
      ? session.payment_intent
      : session.payment_intent?.id ?? null
  const customerEmail =
    (session.customer_details?.email || session.customer_email || '').trim().toLowerCase() || null

  let finalUserId: string | null = null
  let isNewUser = false

  if (UUID_RE.test(rawUserId)) {
    if (await authUserExists(rawUserId)) {
      finalUserId = rawUserId
    }
  }

  if (!finalUserId) {
    if (!customerEmail) {
      throw new Error('No customer email in checkout session')
    }

    const existingId = await findAuthUserIdByEmail(customerEmail)

    if (existingId) {
      finalUserId = existingId
    } else {
      const baseUrl = getEnvVar('NEXT_PUBLIC_APP_URL') || 'https://markethustle.game'
      const hasServiceRole = Boolean(getEnvVar('SUPABASE_SERVICE_ROLE_KEY'))

      if (hasServiceRole) {
        const supabase = createAdminClient()
        const { data: inviteData, error: inviteError } =
          await supabase.auth.admin.inviteUserByEmail(customerEmail, {
            redirectTo: `${baseUrl}/auth/callback?next=${encodeURIComponent('/?autostart=pro')}`,
          })

        if (inviteError || !inviteData.user) {
          const errMsg = inviteError?.message || ''
          if (errMsg.toLowerCase().includes('already been registered')) {
            const raceUserId = await findAuthUserIdByEmail(customerEmail)
            if (raceUserId) {
              finalUserId = raceUserId
            } else {
              throw new Error(`Failed to resolve already-registered user for ${customerEmail}`)
            }
          } else {
            throw new Error(`Failed to invite user: ${errMsg || 'Unknown error'}`)
          }
        } else {
          isNewUser = true
          finalUserId = inviteData.user.id
        }
      } else {
        const url = getEnvVar('NEXT_PUBLIC_SUPABASE_URL')
        const anonKey = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY')
        if (!url || !anonKey) {
          throw new Error('NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are required')
        }
        const anonClient = createServerClient(url, anonKey, {
          cookies: { getAll: () => [], setAll: () => {} },
        })
        const { error: otpErr } = await anonClient.auth.signInWithOtp({
          email: customerEmail,
          options: {
            shouldCreateUser: true,
            emailRedirectTo: `${baseUrl}/auth/callback?next=${encodeURIComponent('/?autostart=pro')}`,
          },
        })
        if (otpErr) {
          throw new Error(`Failed to provision user via OTP: ${otpErr.message}`)
        }
        const createdUserId = await findAuthUserIdByEmail(customerEmail)
        if (!createdUserId) {
          throw new Error(`User row not found after OTP provisioning for ${customerEmail}`)
        }
        isNewUser = true
        finalUserId = createdUserId
      }
    }
  }

  // Upsert profile FIRST to satisfy subscriptions.user_id FK constraint.
  await db
    .insert(profiles)
    .values({ id: finalUserId, tier: 'pro' })
    .onConflictDoUpdate({
      target: profiles.id,
      set: { tier: 'pro' },
    })

  // Guard against unique constraint conflict on stripe_payment_intent_id across different users.
  let safePaymentIntentId: string | null = paymentIntentId
  if (paymentIntentId) {
    const [existingPi] = await db
      .select({ userId: subscriptions.userId })
      .from(subscriptions)
      .where(eq(subscriptions.stripePaymentIntentId, paymentIntentId))
      .limit(1)
    if (existingPi && existingPi.userId === finalUserId) {
      safePaymentIntentId = paymentIntentId
    } else if (existingPi && existingPi.userId !== finalUserId) {
      console.log(
        JSON.stringify({
          event: 'stripe_payment_intent_already_claimed',
          paymentIntentId,
          existingUserId: existingPi.userId,
          requestedUserId: finalUserId,
        })
      )
      return { status: 'fulfilled', userId: existingPi.userId, isNewUser: false, customerEmail }
    }
  }

  await db
    .insert(subscriptions)
    .values({
      id: crypto.randomUUID(),
      userId: finalUserId,
      stripeCustomerId: customerId,
      stripePaymentIntentId: safePaymentIntentId,
      status: 'active',
      plan: 'lifetime',
    })
    .onConflictDoUpdate({
      target: subscriptions.userId,
      set: {
        stripeCustomerId: customerId ?? sql`${subscriptions.stripeCustomerId}`,
        stripePaymentIntentId: safePaymentIntentId ?? sql`${subscriptions.stripePaymentIntentId}`,
        status: 'active',
        plan: 'lifetime',
      },
    })

  console.log(
    JSON.stringify({
      event: 'stripe_checkout_fulfilled',
      userId: finalUserId,
      isNewUser,
      plan: 'lifetime',
      sessionId: session.id,
    })
  )

  return { status: 'fulfilled', userId: finalUserId, isNewUser, customerEmail }
}

export async function reverseProAccess({
  paymentIntentId,
  customerId,
  reason,
}: {
  paymentIntentId: string | null
  customerId: string | null
  reason: 'refund' | 'dispute'
}): Promise<{ applied: boolean; ignored?: boolean; userId?: string }> {
  let matchedUserId: string | null = null

  if (paymentIntentId) {
    const [byPi] = await db
      .select({ userId: subscriptions.userId })
      .from(subscriptions)
      .where(eq(subscriptions.stripePaymentIntentId, paymentIntentId))
      .limit(1)
    if (byPi) {
      matchedUserId = byPi.userId
    }
  }

  if (!matchedUserId && customerId) {
    const [byCustomer] = await db
      .select({ userId: subscriptions.userId })
      .from(subscriptions)
      .where(eq(subscriptions.stripeCustomerId, customerId))
      .limit(1)
    if (byCustomer) {
      matchedUserId = byCustomer.userId
    }
  }

  if (!matchedUserId) {
    console.log(
      JSON.stringify({
        event: 'stripe_reversal_ignored',
        reason,
        paymentIntentId,
        customerId,
      })
    )
    return { applied: false, ignored: true }
  }

  await db
    .update(subscriptions)
    .set({ status: 'canceled' })
    .where(eq(subscriptions.userId, matchedUserId))

  await db
    .update(profiles)
    .set({ tier: 'free' })
    .where(eq(profiles.id, matchedUserId))

  console.log(
    JSON.stringify({
      event: 'stripe_pro_revoked',
      reason,
      userId: matchedUserId,
      paymentIntentId,
      customerId,
    })
  )

  return { applied: true, userId: matchedUserId }
}
