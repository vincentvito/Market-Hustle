import type Stripe from 'stripe'
import { and, eq, gt, isNull, sql } from 'drizzle-orm'
import { db } from '@/db'
import { profiles, subscriptions, users, verifications } from '@/db/schema'
import { getAuth } from '@/lib/auth'
import { MARKET_HUSTLE_PROJECT } from './server'

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function stripeProvisionedIdentifier(sessionId: string): string {
  return `stripe-provisioned:${sessionId}`
}

export function isMarketHustleSession(session: Stripe.Checkout.Session): boolean {
  return session.metadata?.project === MARKET_HUSTLE_PROJECT
}

export interface FulfillCheckoutResult {
  status: 'fulfilled' | 'pending' | 'ignored'
  userId?: string
  isNewUser?: boolean
  provisionedForSession?: boolean
  customerEmail?: string | null
  customerName?: string | null
}

async function authUserExists(userId: string): Promise<boolean> {
  const [row] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1)
  return Boolean(row)
}

async function findAuthUserIdByEmail(email: string): Promise<string | null> {
  const [row] = await db
    .select({ id: users.id })
    .from(users)
    .where(sql`lower(${users.email}) = ${email.toLowerCase()}`)
    .limit(1)
  return row?.id ?? null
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
  const customerName = (session.customer_details?.name || '').trim() || null

  let finalUserId: string | null = null
  let isNewUser = false
  let provisionedForSession = false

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
      const [marker] = await db
        .select({ id: verifications.id })
        .from(verifications)
        .where(
          and(
            eq(verifications.identifier, stripeProvisionedIdentifier(session.id)),
            eq(verifications.value, existingId),
            gt(verifications.expiresAt, new Date())
          )
        )
        .limit(1)
      if (marker) {
        provisionedForSession = true
      }
    } else {
      const now = new Date()
      const newUserId = crypto.randomUUID()
      await db
        .insert(users)
        .values({
          id: newUserId,
          name: customerName || customerEmail.split('@')[0] || 'trader',
          email: customerEmail,
          emailVerified: false,
          createdAt: now,
          updatedAt: now,
        })
        .onConflictDoNothing()

      const resolvedId = await findAuthUserIdByEmail(customerEmail)
      if (!resolvedId) {
        throw new Error(`Failed to provision user for ${customerEmail}`)
      }
      isNewUser = resolvedId === newUserId
      finalUserId = resolvedId
      if (isNewUser) {
        provisionedForSession = true
        await db.insert(verifications).values({
          id: crypto.randomUUID(),
          identifier: stripeProvisionedIdentifier(session.id),
          value: finalUserId,
          expiresAt: new Date(now.getTime() + 60 * 60 * 1000),
          createdAt: now,
          updatedAt: now,
        })
      }
    }
  }

  await db
    .insert(profiles)
    .values({ id: finalUserId, tier: 'pro' })
    .onConflictDoUpdate({
      target: profiles.id,
      set: { tier: 'pro' },
    })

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
      return {
        status: 'fulfilled',
        userId: existingPi.userId,
        isNewUser: false,
        provisionedForSession: false,
        customerEmail,
        customerName,
      }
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

  if (isNewUser && customerEmail) {
    await getAuth()
      .api.signInMagicLink({
        body: { email: customerEmail, callbackURL: '/?autostart=pro' },
        headers: new Headers(),
      })
      .catch((err) => {
        console.error(
          JSON.stringify({
            event: 'stripe_pro_welcome_email_failed',
            error: err instanceof Error ? err.message : String(err),
          })
        )
      })
  }

  console.log(
    JSON.stringify({
      event: 'stripe_checkout_fulfilled',
      userId: finalUserId,
      isNewUser,
      plan: 'lifetime',
      sessionId: session.id,
    })
  )

  return {
    status: 'fulfilled',
    userId: finalUserId,
    isNewUser,
    provisionedForSession,
    customerEmail,
    customerName,
  }
}

export async function consumeStripeProvisionedMarker(
  sessionId: string,
  userId: string
): Promise<boolean> {
  const identifier = stripeProvisionedIdentifier(sessionId)
  const [userRow] = await db
    .select({ emailVerified: users.emailVerified })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1)
  const [markerRow] = await db
    .select({ id: verifications.id })
    .from(verifications)
    .where(
      and(
        eq(verifications.identifier, identifier),
        eq(verifications.value, userId),
        gt(verifications.expiresAt, new Date())
      )
    )
    .limit(1)
  await db
    .delete(verifications)
    .where(and(eq(verifications.identifier, identifier), eq(verifications.value, userId)))
  return Boolean(userRow && !userRow.emailVerified && markerRow)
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
    if (byPi) matchedUserId = byPi.userId
  }

  if (!matchedUserId && customerId) {
    const [byCustomer] = await db
      .select({ userId: subscriptions.userId })
      .from(subscriptions)
      .where(and(eq(subscriptions.stripeCustomerId, customerId), isNull(subscriptions.stripePaymentIntentId)))
      .limit(1)
    if (byCustomer) matchedUserId = byCustomer.userId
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
