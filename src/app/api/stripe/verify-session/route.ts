import { NextRequest, NextResponse } from 'next/server'
import { getStripeServer } from '@/lib/stripe/server'
import { fulfillCheckoutSession, isMarketHustleSession } from '@/lib/stripe/fulfill'
import { createServerSupabaseClient } from '@/lib/supabase/server'

const SESSION_ID_RE = /^cs_(test|live)_[A-Za-z0-9_]+$/
const CHECKOUT_NONCE_COOKIE = 'mh_checkout_nonce'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({})) as { sessionId?: unknown }
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''

    if (!SESSION_ID_RE.test(sessionId)) {
      return NextResponse.json({ error: 'Invalid session ID' }, { status: 400 })
    }

    const stripe = getStripeServer()
    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (!isMarketHustleSession(session)) {
      return NextResponse.json({ error: 'Invalid checkout session' }, { status: 400 })
    }

    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()

    const ownerId = (session.client_reference_id || session.metadata?.user_id || '').trim()
    if (ownerId) {
      if (!user) {
        return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
      }
      if (user.id !== ownerId) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    } else {
      const cookieNonce = request.cookies.get(CHECKOUT_NONCE_COOKIE)?.value
      const sessionNonce = session.metadata?.checkout_nonce
      const sessionEmail = (session.customer_details?.email || session.customer_email || '')
        .trim()
        .toLowerCase()
      const userEmail = (user?.email || '').trim().toLowerCase()
      const nonceOk = Boolean(cookieNonce && sessionNonce && cookieNonce === sessionNonce)
      const emailOk = Boolean(userEmail && sessionEmail && userEmail === sessionEmail)
      if (!nonceOk && !emailOk) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    const result = await fulfillCheckoutSession(session)

    const response = NextResponse.json({
      ok: true,
      status: result.status,
      unlocked: result.status === 'fulfilled',
      requiresEmailSignIn: !user,
      email: result.customerEmail ?? null,
    })

    if (result.status === 'fulfilled') {
      response.cookies.set(CHECKOUT_NONCE_COOKIE, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: request.nextUrl.protocol === 'https:',
        path: '/',
        maxAge: 0,
      })
    }

    return response
  } catch (error) {
    console.error(
      JSON.stringify({
        event: 'stripe_verify_session_error',
        error: error instanceof Error ? error.message : String(error),
      })
    )
    return NextResponse.json({ error: 'Failed to verify payment session' }, { status: 500 })
  }
}
