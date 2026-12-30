import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getStripeServer, getStripePriceLifetime, MARKET_HUSTLE_PROJECT } from '@/lib/stripe/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { getEnvVar } from '@/lib/cf-env'
import { db } from '@/db'
import { profiles, subscriptions } from '@/db/schema'
import { eq } from 'drizzle-orm'

const CHECKOUT_NONCE_COOKIE = 'mh_checkout_nonce'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({})) as { returnUrl?: unknown }
    const returnUrl = typeof body.returnUrl === 'string' ? body.returnUrl : undefined

    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    let customerId: string | undefined
    if (user) {
      const profileResult = await db
        .select({ tier: profiles.tier })
        .from(profiles)
        .where(eq(profiles.id, user.id))
        .limit(1)

      if (profileResult[0]?.tier === 'pro') {
        return NextResponse.json(
          { error: 'You already have Pro access' },
          { status: 400 }
        )
      }

      const subResult = await db
        .select({
          stripeCustomerId: subscriptions.stripeCustomerId,
          status: subscriptions.status,
        })
        .from(subscriptions)
        .where(eq(subscriptions.userId, user.id))
        .limit(1)

      if (subResult[0]) {
        if (subResult[0].status === 'active') {
          return NextResponse.json(
            { error: 'You already have Pro access' },
            { status: 400 }
          )
        }
        if (subResult[0].stripeCustomerId) {
          customerId = subResult[0].stripeCustomerId
        }
      }
    }

    const baseUrl = getEnvVar('NEXT_PUBLIC_APP_URL') || request.nextUrl.origin
    const safeReturnUrl =
      returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : '/'
    const separator = safeReturnUrl.includes('?') ? '&' : '?'
    const successUrl = `${baseUrl}${safeReturnUrl}${separator}payment=success&session_id={CHECKOUT_SESSION_ID}`
    const cancelUrl = `${baseUrl}${safeReturnUrl}${separator}payment=cancelled`

    const checkoutNonce = !user ? crypto.randomUUID() : null
    const baseMetadata: Record<string, string> = {
      user_id: user?.id || '',
      plan: 'lifetime',
      project: MARKET_HUSTLE_PROJECT,
    }
    const sessionMetadata: Record<string, string> = checkoutNonce
      ? { ...baseMetadata, guest_checkout: '1', checkout_nonce: checkoutNonce }
      : baseMetadata

    const stripe = getStripeServer()
    const priceId = getStripePriceLifetime()

    const createSession = (cid?: string) =>
      stripe.checkout.sessions.create({
        mode: 'payment',
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        customer: cid,
        customer_creation: !cid ? 'always' : undefined,
        customer_email: !cid ? (user?.email || undefined) : undefined,
        client_reference_id: user?.id || undefined,
        payment_intent_data: {
          metadata: baseMetadata,
        },
        metadata: sessionMetadata,
        allow_promotion_codes: true,
      })

    let session: Stripe.Checkout.Session
    try {
      session = await createSession(customerId)
    } catch (err) {
      if (
        customerId &&
        err instanceof Stripe.errors.StripeInvalidRequestError &&
        err.code === 'resource_missing'
      ) {
        session = await createSession(undefined)
      } else {
        throw err
      }
    }

    const response = NextResponse.json({ sessionId: session.id, url: session.url })

    if (checkoutNonce) {
      response.cookies.set(CHECKOUT_NONCE_COOKIE, checkoutNonce, {
        httpOnly: true,
        sameSite: 'lax',
        secure: request.nextUrl.protocol === 'https:',
        path: '/',
        maxAge: 3600,
      })
    }

    return response
  } catch (error) {
    console.error(
      JSON.stringify({
        event: 'stripe_create_checkout_error',
        error: error instanceof Error ? error.message : String(error),
      })
    )
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
