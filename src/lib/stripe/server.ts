import Stripe from 'stripe'
import { getEnvVar } from '@/lib/cf-env'

export const MARKET_HUSTLE_PROJECT = 'market-hustle'

export const stripeCryptoProvider = Stripe.createSubtleCryptoProvider()

export function getStripeServer(): Stripe {
  const secretKey = getEnvVar('STRIPE_SECRET_KEY')
  if (!secretKey) {
    throw new Error('STRIPE_SECRET_KEY is required')
  }
  return new Stripe(secretKey, {
    apiVersion: '2025-12-15.clover',
    typescript: true,
    httpClient: Stripe.createFetchHttpClient(),
  })
}

export function getStripePriceLifetime(): string {
  const priceId = getEnvVar('STRIPE_PRICE_LIFETIME')
  if (!priceId) {
    throw new Error('STRIPE_PRICE_LIFETIME is required')
  }
  return priceId
}

export function getStripeWebhookSecret(): string {
  const secret = getEnvVar('STRIPE_WEBHOOK_SECRET')
  if (!secret) {
    throw new Error('STRIPE_WEBHOOK_SECRET is required')
  }
  return secret
}
