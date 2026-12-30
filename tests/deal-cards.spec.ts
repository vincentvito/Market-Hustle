import { expect, test, type Page } from '@playwright/test'
import { ANGEL_STARTUPS, VC_STARTUPS } from '@/lib/game/startups'
import type { GameState } from '@/lib/game/types'

const url = process.env.MARKET_HUSTLE_URL
test.skip(!url, 'Requires a running game server')

async function resumeCard(page: Page, state: Partial<GameState>) {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.addInitScript(() => {
    localStorage.setItem('mh-intro-seen', 'pixel-arcade-v1')
    localStorage.setItem('mh-tutorial-seen', '1')
  })
  await page.route('**/ingest/**', route => route.fulfill({ status: 204 }))
  await page.route('**/api/**', route => route.fulfill({
    json: route.request().url().endsWith('get-session') ? null : { allowed: true, remaining: 2, entries: [] },
  }))
  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  await page.locator('.arcade-menu button').first().click()
  await page.locator('#tutorial-next-day').waitFor()
  await page.evaluate(overrides => {
    const key = 'mh-active-run-v1:guest'
    const run = JSON.parse(localStorage.getItem(key)!)
    Object.assign(run.market, overrides)
    localStorage.setItem(key, JSON.stringify(run))
  }, state)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 1').click()
  const card = page.getByRole('dialog')
  await expect(card).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  return card
}

test('angel offers show the risk, all investment choices and Pass on small screens', async ({ page }) => {
  const card = await resumeCard(page, { pendingStartupOffer: ANGEL_STARTUPS[0], cash: 15000 })
  await expect(card).toHaveAccessibleName(/Angel deal.*Quantum Tacos/i)
  await expect(card.locator('dd')).toHaveText(['60%', '100×', '3–5'])
  const buttons = card.getByRole('button')
  await expect(buttons).toHaveText(['$10K', '$20K', '$50K', 'Pass'])
  await expect(buttons.nth(1)).toBeDisabled()
  await expect(buttons.nth(2)).toBeDisabled()
  for (const button of await buttons.all()) await expect(button).toBeInViewport({ ratio: 1 })
  await page.setViewportSize({ width: 568, height: 320 })
  for (const button of await buttons.all()) await expect(button).toBeInViewport({ ratio: 1 })
  await buttons.first().click()
  await expect(card).toHaveCount(0)
  await page.getByRole('button', { name: /^PORTFOLIO/i }).click()
  await expect(card).toContainText('QUANTUM TACOS')
  await expect(card.locator('dd').first()).toHaveText('$5,000')
})

test('VC offers keep the shortfall accurate and discard cancelled sale selections', async ({ page }) => {
  const card = await resumeCard(page, { pendingStartupOffer: VC_STARTUPS[3], cash: 187500, holdings: { btc: 14 } })
  const sell = card.getByRole('button', { name: /200K.*sell/i })
  for (const commit of [false, true]) {
    await sell.click()
    await expect(card).toContainText('$12,500')
    await card.getByRole('button', { name: /Choose assets to sell/i }).click()
    await expect(card.locator('dd')).toHaveText(['$187,500', '$12,500', '$0'])
    const btc = card.getByRole('button', { name: /BTC/ })
    await expect(btc).toHaveAttribute('aria-pressed', 'false')
    await btc.click()
    await expect(btc).toHaveAttribute('aria-pressed', 'true')
    const confirm = card.getByRole('button', { name: /Confirm & invest/i })
    await expect(confirm).toBeInViewport({ ratio: 1 })
    if (commit) await confirm.click()
    else await card.getByRole('button', { name: /Cancel/i }).click()
  }
  await expect(card).toHaveCount(0)
  const run = await page.evaluate(() => JSON.parse(localStorage.getItem('mh-active-run-v1:guest')!))
  expect(run.market.activeInvestments).toMatchObject([{ startupId: VC_STARTUPS[3].id, amount: 200000 }])
  expect(run.market.holdings.btc).toBeLessThan(14)
  expect(run.market.holdings.btc).toBeGreaterThan(13)
})

test('accepting an IPO removes the holding and credits the displayed proceeds', async ({ page }) => {
  const assetId = 'pe_blackstone_services'
  const card = await resumeCard(page, {
    ownedLifestyle: [{ assetId, purchasePrice: 3_000_000_000, purchaseDay: 1 }],
    activePEExitOffer: { type: 'ipo', assetId, multiplier: 2.5, offerAmount: 7_500_000_000, expiresDay: 2 },
  })
  await expect(card).toHaveAccessibleName(/IPO opportunity.*\$7.5B/i)
  await expect(card).toContainText('Blackstone Strategic Services')
  await expect(card.locator('dd')).toHaveText(['2.5×', 'Tomorrow'])
  await card.getByRole('button', { name: /Accept.*\$7.5B/i }).click()
  await expect(card).toHaveCount(0)
  const run = await page.evaluate(() => JSON.parse(localStorage.getItem('mh-active-run-v1:guest')!))
  expect(run.market.ownedLifestyle).toHaveLength(0)
  expect(run.market.cash).toBe(7_500_050_000)
})

test('investment results show the net change separately from the payout', async ({ page }) => {
  const card = await resumeCard(page, {
    activeCelebration: {
      type: 'investment_result', startupName: 'QUANTUM TACOS', investedAmount: 10000,
      returnAmount: 1000000, multiplier: 100, profitLoss: 990000, profitLossPct: 9900,
      isProfit: true, headline: 'UBER ACQUIRES QUANTUM TACOS FOR $5B',
    },
  })
  await expect(card).toHaveAccessibleName(/legendary win.*\+\$990,000/i)
  await expect(card.locator('dd')).toHaveText(['$10K', '$1.0M', '100.0×'])
  await card.getByRole('button', { name: /collect winnings/i }).click()
  await expect(card).toHaveCount(0)
})
