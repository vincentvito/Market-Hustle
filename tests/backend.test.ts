import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Stripe from 'stripe'
import { isMarketHustleSession } from '../src/lib/stripe/fulfill'
import { stripeCryptoProvider } from '../src/lib/stripe/server'
import { rateLimit } from '../src/lib/rate-limit'

function sanitizeReturnPath(rawNext: string | null | undefined): string {
  const value = rawNext || '/'
  return value.startsWith('/') && !value.startsWith('//') ? value : '/'
}

describe('Stripe Web Crypto webhook verification', () => {
  it('verifies a valid signature and rejects tampered payloads or wrong secrets', async () => {
    const stripe = new Stripe('sk_test_dummy_key', {
      apiVersion: '2025-12-15.clover',
      httpClient: Stripe.createFetchHttpClient(),
    })
    const secret = 'whsec_test_market_hustle_secret'
    const payload = JSON.stringify({
      id: 'evt_test_123',
      object: 'event',
      type: 'checkout.session.completed',
      data: { object: { id: 'cs_test_123', metadata: { project: 'market-hustle' } } },
    })

    const header = await stripe.webhooks.generateTestHeaderStringAsync({
      payload,
      secret,
      cryptoProvider: stripeCryptoProvider,
    })

    const verified = await stripe.webhooks.constructEventAsync(
      payload,
      header,
      secret,
      undefined,
      stripeCryptoProvider
    )
    assert.equal(verified.id, 'evt_test_123')

    await assert.rejects(() =>
      stripe.webhooks.constructEventAsync(
        payload.replace('evt_test_123', 'evt_tampered'),
        header,
        secret,
        undefined,
        stripeCryptoProvider
      )
    )

    await assert.rejects(() =>
      stripe.webhooks.constructEventAsync(
        payload,
        header,
        'whsec_wrong_secret',
        undefined,
        stripeCryptoProvider
      )
    )
  })
})

describe('isMarketHustleSession', () => {
  it('accepts only sessions tagged with project=market-hustle', () => {
    assert.equal(
      isMarketHustleSession({
        id: 'cs_live_1',
        metadata: { project: 'market-hustle' },
      } as unknown as Stripe.Checkout.Session),
      true
    )

    for (const foreignMetadata of [
      {},
      { app: 'cheeserush', product_id: 'cheeserush_full_unlock' },
      { product: 'dope-wars-pro' },
      { packId: 'single_keepsake', userId: 'abc' },
      { campaign: 'little_gift_games_dec26' },
      null,
    ]) {
      assert.equal(
        isMarketHustleSession({
          id: 'cs_live_foreign',
          metadata: foreignMetadata,
        } as unknown as Stripe.Checkout.Session),
        false
      )
    }
  })
})

describe('open-redirect sanitization', () => {
  it('rejects external and protocol-relative redirect targets', () => {
    assert.equal(sanitizeReturnPath('https://evil.com'), '/')
    assert.equal(sanitizeReturnPath('http://evil.com/phish'), '/')
    assert.equal(sanitizeReturnPath('//evil.com'), '/')
    assert.equal(sanitizeReturnPath('///evil.com'), '/')
    assert.equal(sanitizeReturnPath('/?autostart=pro'), '/?autostart=pro')
    assert.equal(sanitizeReturnPath('/onboarding?next=/'), '/onboarding?next=/')
    assert.equal(sanitizeReturnPath(null), '/')
  })
})

describe('rateLimit', () => {
  it('enforces sliding window limits and resets after expiry', async () => {
    const key = `test-user-${Date.now()}`
    const first = rateLimit(key, { limit: 2, windowMs: 120, tier: 'unit' })
    const second = rateLimit(key, { limit: 2, windowMs: 120, tier: 'unit' })
    const third = rateLimit(key, { limit: 2, windowMs: 120, tier: 'unit' })

    assert.equal(first.allowed, true)
    assert.equal(second.allowed, true)
    assert.equal(third.allowed, false)
    assert.equal(third.remaining, 0)

    await new Promise((r) => setTimeout(r, 150))
    const afterExpiry = rateLimit(key, { limit: 2, windowMs: 120, tier: 'unit' })
    assert.equal(afterExpiry.allowed, true)
  })
})
