import { expect, test } from '@playwright/test'

// Run against a local build with MARKET_HUSTLE_URL=http://127.0.0.1:3000.
const url = process.env.MARKET_HUSTLE_URL
test.skip(!url, 'Requires a running game server')

test('returning players see the arcade story once and can still change their layout', async ({ page }) => {
  test.setTimeout(90000)
  await page.addInitScript(() => {
    if (localStorage.getItem('market-hustle-user')) return
    localStorage.setItem('mh-intro-seen', '1')
    localStorage.setItem('mh-tutorial-seen', '1')
    localStorage.setItem('market-hustle-user', JSON.stringify({
      selectedTheme: 'modern3', selectedDuration: 45, totalGamesPlayed: 7, bestNetWorth: 72000,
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
  await expect(page.locator('.arcade-tile')).toHaveCount(12)
  await expect(page.locator('.arcade-order')).toHaveCount(0)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByRole('button', { name: /RESUME · DAY 1$/ }).click()
  await expect(page.locator('.arcade-tile')).toHaveCount(12)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('STORY', { exact: true }).click()
  await expect(page.locator('.story-caption')).toContainText('You were somebody once.')
  await page.locator('.story').getByText('Menu').click()
  await page.getByText('SETTINGS', { exact: true }).click()
  await page.locator('.menu-themes').getByText('List View').click()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('SETTINGS', { exact: true }).click()
  await expect(page.locator('.menu-themes').getByText('List View')).toHaveAttribute('aria-pressed', 'true')
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('market-hustle-user')!))
  expect(saved).toMatchObject({ bestNetWorth: 72000, selectedDuration: 45, selectedTheme: 'modern3list' })
  expect(saved.totalGamesPlayed).toBeGreaterThanOrEqual(7)
})
