import { NextRequest, NextResponse } from 'next/server'
import { getStripeServer } from '@/lib/stripe/server'
import {
  consumeStripeProvisionedMarker,
  fulfillCheckoutSession,
  isMarketHustleSession,
} from '@/lib/stripe/fulfill'
import { getSessionUser, issueGuestCheckoutSessionCookies } from '@/lib/auth'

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

    const user = await getSessionUser(request)

    const ownerId = (session.client_reference_id || session.metadata?.user_id || '').trim()
    let nonceOk = false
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
      nonceOk = Boolean(cookieNonce && sessionNonce && cookieNonce === sessionNonce)
      const emailOk = Boolean(userEmail && sessionEmail && userEmail === sessionEmail)
      if (!nonceOk && !emailOk) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    const result = await fulfillCheckoutSession(session)

    let sessionCookies: string[] = []
    let autoSignedIn = false
    if (
      result.status === 'fulfilled' &&
      !user &&
      !ownerId &&
      nonceOk &&
      result.provisionedForSession &&
      result.userId
    ) {
      const canAutoSignIn = await consumeStripeProvisionedMarker(session.id, result.userId)
      if (canAutoSignIn) {
        sessionCookies = await issueGuestCheckoutSessionCookies(result.userId, request.headers)
        autoSignedIn = sessionCookies.length > 0
      }
    }

    const requiresEmailSignIn = !user && !autoSignedIn
    const existingAccount = Boolean(
      !user && !ownerId && result.status === 'fulfilled' && !result.provisionedForSession
    )

    const response = NextResponse.json({
      ok: true,
      status: result.status,
      unlocked: result.status === 'fulfilled',
      autoSignedIn,
      existingAccount,
      requiresEmailSignIn,
      userId: autoSignedIn ? (result.userId ?? null) : (user?.id ?? null),
      email: result.customerEmail ?? null,
      customerName: autoSignedIn ? (result.customerName ?? null) : null,
    })

    // Clear checkout nonce cookie BEFORE appending Better Auth Set-Cookie headers,
    // because NextResponse.cookies.set() overwrites previously appended set-cookie headers.
    if (result.status === 'fulfilled') {
      response.cookies.set(CHECKOUT_NONCE_COOKIE, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: request.nextUrl.protocol === 'https:',
        path: '/',
        maxAge: 0,
      })
    }

    for (const cookie of sessionCookies) {
      response.headers.append('set-cookie', cookie)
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
