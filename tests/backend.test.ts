import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { isMarketHustleSession } from '../src/lib/stripe/fulfill'
import { stripeCryptoProvider } from '../src/lib/stripe/server'
import { rateLimit } from '../src/lib/rate-limit'
import { suggestUsernameCandidate, validateUsername } from '../src/lib/usernames'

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

  it('caps tracked keys at 5,000 via eviction without breaking fresh keys', () => {
    const prefix = `evict-${Date.now()}`
    for (let i = 0; i < 5_200; i++) {
      const res = rateLimit(`${prefix}-${i}`, { limit: 5, windowMs: 60_000, tier: 'evict' })
      assert.equal(res.allowed, true)
    }
    // Oldest key should have been evicted and start a fresh window
    const oldest = rateLimit(`${prefix}-0`, { limit: 5, windowMs: 60_000, tier: 'evict' })
    assert.equal(oldest.allowed, true)
    assert.equal(oldest.remaining, 4)
  })
})

describe('validateUsername', () => {
  it('accepts valid usernames and normalizes case/whitespace', () => {
    assert.deepEqual(validateUsername('  Trader_42  '), { valid: true, normalized: 'trader_42' })
    assert.deepEqual(validateUsername('abc'), { valid: true, normalized: 'abc' })
    assert.deepEqual(validateUsername('a12345678901234'), { valid: true, normalized: 'a12345678901234' })
  })

  it('rejects reserved names, invalid characters, and out-of-range lengths', () => {
    assert.equal(validateUsername('admin').valid, false)
    assert.equal(validateUsername('Official').valid, false)
    assert.equal(validateUsername('ab').valid, false)
    assert.equal(validateUsername('this_username_is_way_too_long').valid, false)
    assert.equal(validateUsername('bad-name').valid, false)
    assert.equal(validateUsername('bad name').valid, false)
    assert.equal(validateUsername('').valid, false)
    assert.equal(validateUsername(null).valid, false)
  })
})

describe('suggestUsernameCandidate', () => {
  it('prefers saved guest username over Stripe name and email', () => {
    assert.equal(
      suggestUsernameCandidate('guest_pro', 'Jane Doe', 'jane.doe@example.com'),
      'guest_pro'
    )
  })

  it('normalizes Stripe customer names and strips email plus tags', () => {
    assert.equal(suggestUsernameCandidate(null, 'Jane Doe', 'other@example.com'), 'jane_doe')
    assert.equal(
      suggestUsernameCandidate(undefined, null, 'matteo.vitali+pro@gmail.com'),
      'matteo_vitali'
    )
  })

  it('skips reserved or too-short candidates and truncates long handles cleanly', () => {
    assert.equal(suggestUsernameCandidate('admin', 'ab', 'good_handle@example.com'), 'good_handle')
    assert.equal(suggestUsernameCandidate('admin', 'ab'), '')
    assert.equal(suggestUsernameCandidate('abcdefghijklmno_extra'), 'abcdefghijklmno')
    assert.equal(suggestUsernameCandidate('abcdef_ghijklmn_op'), 'abcdef_ghijklmn')
    assert.equal(suggestUsernameCandidate('abc_def_ghijkl_mn'), 'abc_def_ghijkl')
  })
})

describe('verify-session cookie ordering', () => {
  it('preserves both cleared checkout nonce and appended session cookies', () => {
    const response = NextResponse.json({ ok: true })
    response.cookies.set('mh_checkout_nonce', '', {
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      path: '/',
      maxAge: 0,
    })
    response.headers.append('set-cookie', '__Secure-mh.session_token=tok.sig; Path=/; HttpOnly; SameSite=Lax; Secure')

    const cookies = response.headers.getSetCookie()
    assert.equal(cookies.length, 2)
    assert.ok(cookies.some((c) => c.startsWith('mh_checkout_nonce=;') && c.includes('Max-Age=0')))
    assert.ok(cookies.some((c) => c.startsWith('__Secure-mh.session_token=tok.sig;')))
  })
})
