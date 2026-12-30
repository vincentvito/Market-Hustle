import { expect, test } from '@playwright/test'

// Run against a local build with MARKET_HUSTLE_URL=http://127.0.0.1:3000.
const url = process.env.MARKET_HUSTLE_URL
test.skip(!url, 'Requires a running game server')

test('returning guests with legacy or poisoned theme storage always get Pixel Arcade and keep stats', async ({ page }) => {
  test.setTimeout(90000)
  await page.addInitScript(() => {
    if (localStorage.getItem('market-hustle-user')) return
    localStorage.setItem('mh-intro-seen', '1')
    localStorage.setItem('mh-tutorial-seen', '1')
    localStorage.setItem('market-hustle-user', JSON.stringify({
      layoutVersion: 1, selectedTheme: 'modern3', selectedDuration: 45, totalGamesPlayed: 7, bestNetWorth: 72000,
    }))
  })
  await page.route('**/api/game/guest-start', route => route.fulfill({ json: { allowed: true, remaining: 2 } }))
  await page.route('**/api/game-plays', route => route.fulfill({ json: {} }))
  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  const play = page.locator('.arcade-menu').getByRole('button', { name: 'PLAY', exact: true })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')
  await play.click()
  await expect(page.locator('.story-caption')).toContainText('You were somebody once.')
  for (let i = 1; i < 6; i++) await page.locator('.story .arcade-key').click()
  await expect(page.locator('.story-caption')).toContainText('45 days')
  await page.locator('.story .arcade-key').click()
  await expect(page.locator('.arcade-game')).toBeVisible()
  await expect(page.locator('.arcade-hud')).toBeVisible()
  await expect(page.locator('#tutorial-news.arcade-news')).toBeVisible()
  await expect(page.locator('.arcade-tile')).toHaveCount(12)
  await expect(page.locator('.arcade-actions')).toBeVisible()
  await expect(page.locator('.arcade-order')).toHaveCount(0)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')
  await page.getByRole('button', { name: /RESUME · DAY 1$/ }).click()
  await expect(page.locator('.arcade-tile')).toHaveCount(12)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('SETTINGS', { exact: true }).click()
  await expect(page.getByRole('dialog', { name: /Settings/i })).toBeVisible()
  await expect(page.locator('.menu-themes')).toHaveCount(0)
  await expect(page.getByText('Game layout')).toHaveCount(0)
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('market-hustle-user')!))
  expect(saved).toMatchObject({ bestNetWorth: 72000, selectedDuration: 45, selectedTheme: 'arcade' })
  expect(saved.totalGamesPlayed).toBeGreaterThanOrEqual(7)
})

for (const tier of ['free', 'pro'] as const) {
  test(`signed-in ${tier} user with legacy selected_theme in profile always gets Pixel Arcade`, async ({ page }) => {
    test.setTimeout(90000)
    let signedIn = false
    const user = { id: `legacy-${tier}`, email: `${tier}@example.invalid`, name: tier, emailVerified: true }
    const profile = {
      id: user.id,
      username: `legacy_${tier}`,
      tier,
      total_games_played: 5,
      total_earnings: 12000,
      best_net_worth: 85000,
      win_count: 2,
      win_streak: 1,
      current_streak: 1,
      games_played_today: 0,
      last_played_date: null,
      selected_theme: 'modern3',
      selected_duration: 30,
    }

    await page.addInitScript(() => {
      localStorage.setItem('mh-intro-seen', 'pixel-arcade-v1')
      localStorage.setItem('mh-tutorial-seen', '1')
    })
    await page.route('**/ingest/**', route => route.fulfill({ status: 204 }))
    await page.route('**/api/**', async route => {
      const path = new URL(route.request().url()).pathname
      const reply = (json: unknown, status = 200) => route.fulfill({ json, status })
      switch (path) {
        case '/api/auth/get-session': return reply(signedIn ? { user, session: { userId: user.id } } : null)
        case '/api/auth/email-otp/send-verification-otp': return reply({ success: true })
        case '/api/auth/sign-in/email-otp':
          signedIn = true
          return reply({ user, token: 'test' })
        case '/api/profile': return reply({ profile })
        case '/api/profile/increment-played': return reply({ success: true })
        case '/api/game-plays': return reply({ success: true })
        default: return reply({ entries: [] })
      }
    })

    await page.goto(url!, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')

    // Sign in via OTP flow with a profile returning selected_theme: 'modern3'
    await page.getByText('SIGN IN', { exact: true }).click()
    await page.locator('input[type=email]').fill(user.email)
    await page.getByText('Send verification code').click()
    await page.locator('.menu-code').fill('123456')
    await page.getByText('Verify code').click()
    await expect(page.locator('.arcade-account')).toContainText(profile.username)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')

    const savedAfterLogin = await page.evaluate(() => JSON.parse(localStorage.getItem('market-hustle-user') || '{}'))
    expect(savedAfterLogin.selectedTheme).toBe('arcade')

    // Reload with active session returning legacy theme
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(page.locator('.arcade-account')).toContainText(profile.username)
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')

    // Start game and verify full Pixel Arcade board renders
    await page.locator('.arcade-menu').getByRole('button', { name: 'PLAY', exact: true }).click()
    if (tier === 'pro') await page.getByRole('button', { name: 'Start game' }).click()
    await expect(page.locator('.arcade-game')).toBeVisible()
    await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 1/30')
    await expect(page.locator('.arcade-hud')).toBeVisible()
    await expect(page.locator('#tutorial-news.arcade-news')).toBeVisible()
    await expect(page.locator('.arcade-tile')).toHaveCount(12)
    await expect(page.locator('.arcade-actions')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')

    const savedAfterPlay = await page.evaluate(() => JSON.parse(localStorage.getItem('market-hustle-user') || '{}'))
    expect(savedAfterPlay.selectedTheme).toBe('arcade')
  })
}
