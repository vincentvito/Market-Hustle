import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { eq } from 'drizzle-orm'
import {
  getStripeServer,
  getStripeWebhookSecret,
  stripeCryptoProvider,
} from '@/lib/stripe/server'
import { fulfillCheckoutSession, reverseProAccess } from '@/lib/stripe/fulfill'
import { db } from '@/db'
import { webhookEvents } from '@/db/schema'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    const webhookSecret = getStripeWebhookSecret()
    event = await Stripe.webhooks.constructEventAsync(
      body,
      signature,
      webhookSecret,
      undefined,
      stripeCryptoProvider
    )
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'stripe_webhook_signature_failed',
        error: err instanceof Error ? err.message : String(err),
      })
    )
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const [existing] = await db
    .select({ status: webhookEvents.status })
    .from(webhookEvents)
    .where(eq(webhookEvents.id, event.id))
    .limit(1)

  if (existing?.status === 'processed') {
    return NextResponse.json({ received: true, deduplicated: true })
  }

  await db
    .insert(webhookEvents)
    .values({
      id: event.id,
      eventType: event.type,
      status: 'received',
      payload: body,
    })
    .onConflictDoNothing()

  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded': {
        const session = event.data.object as Stripe.Checkout.Session
        await fulfillCheckoutSession(session)
        break
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge
        if (!charge.refunded) {
          console.log(
            JSON.stringify({
              event: 'stripe_partial_refund_ignored',
              chargeId: charge.id,
            })
          )
          break
        }
        const paymentIntentId =
          typeof charge.payment_intent === 'string'
            ? charge.payment_intent
            : charge.payment_intent?.id ?? null
        const customerId =
          typeof charge.customer === 'string'
            ? charge.customer
            : charge.customer?.id ?? null
        await reverseProAccess({ paymentIntentId, customerId, reason: 'refund' })
        break
      }

      case 'charge.dispute.created': {
        const dispute = event.data.object as Stripe.Dispute
        let paymentIntentId: string | null =
          typeof dispute.payment_intent === 'string'
            ? dispute.payment_intent
            : dispute.payment_intent?.id ?? null
        let customerId: string | null = null

        const charge = dispute.charge
        if (typeof charge === 'string') {
          const stripe = getStripeServer()
          const chargeData = await stripe.charges.retrieve(charge)
          if (!paymentIntentId) {
            paymentIntentId =
              typeof chargeData.payment_intent === 'string'
                ? chargeData.payment_intent
                : chargeData.payment_intent?.id ?? null
          }
          customerId =
            typeof chargeData.customer === 'string'
              ? chargeData.customer
              : chargeData.customer?.id ?? null
        } else if (charge && typeof charge === 'object') {
          if (!paymentIntentId) {
            paymentIntentId =
              typeof charge.payment_intent === 'string'
                ? charge.payment_intent
                : charge.payment_intent?.id ?? null
          }
          customerId =
            typeof charge.customer === 'string'
              ? charge.customer
              : charge.customer?.id ?? null
        }

        await reverseProAccess({ paymentIntentId, customerId, reason: 'dispute' })
        break
      }

      default:
        console.log(
          JSON.stringify({
            event: 'stripe_webhook_unhandled',
            eventType: event.type,
          })
        )
    }

    await db
      .update(webhookEvents)
      .set({ status: 'processed', processedAt: new Date(), error: null })
      .where(eq(webhookEvents.id, event.id))

    return NextResponse.json({ received: true })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.error(
      JSON.stringify({
        event: 'stripe_webhook_error',
        eventId: event.id,
        eventType: event.type,
        error: message,
      })
    )

    await db
      .update(webhookEvents)
      .set({ status: 'failed', error: message })
      .where(eq(webhookEvents.id, event.id))

    const isTransient =
      message.includes('ECONNREFUSED') ||
      message.includes('timeout') ||
      message.includes('ENOTFOUND') ||
      message.includes('database') ||
      message.includes('connection')

    if (isTransient) {
      return NextResponse.json(
        { error: `Webhook handler failed: ${message}` },
        { status: 500 }
      )
    }

    return NextResponse.json({ received: true, error: message })
  }
}
