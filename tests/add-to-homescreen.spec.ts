import { expect, test, type Page } from '@playwright/test'

const url = process.env.MARKET_HUSTLE_URL
test.skip(!url, 'Requires a running game server')

const IOS_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
const ANDROID_UA =
  'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'

async function stubApis(page: Page) {
  await page.route('**/ingest/**', route => route.fulfill({ status: 204 }))
  await page.route('**/api/**', route => {
    const path = new URL(route.request().url()).pathname
    if (path === '/api/auth/get-session') return route.fulfill({ json: null })
    if (path === '/api/game/guest-start') return route.fulfill({ json: { allowed: true, remaining: 2 } })
    return route.fulfill({ json: { entries: [] } })
  })
}

test('serves PWA manifest, icons, service worker, and head metadata', async ({ page, request }) => {
  const manifestRes = await request.get(`${url!}/manifest.webmanifest`)
  expect(manifestRes.ok()).toBe(true)
  const manifest = await manifestRes.json()
  expect(manifest.display).toBe('standalone')
  expect(manifest.icons).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }),
      expect.objectContaining({ src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }),
      expect.objectContaining({ src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }),
    ])
  )

  for (const asset of ['/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/sw.js']) {
    const res = await request.get(`${url!}${asset}`)
    expect(res.ok(), asset).toBe(true)
  }

  await stubApis(page)
  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', /manifest\.webmanifest/)
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', '/apple-touch-icon.png')
  await expect(page.locator('meta[name="apple-mobile-web-app-capable"]')).toHaveAttribute('content', 'yes')
  await expect(page.locator('meta[name="mobile-web-app-capable"]')).toHaveAttribute('content', 'yes')
})

test('shows iOS Add to Home Screen notification above PLAY on mobile viewports', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: IOS_UA,
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await stubApis(page)
  await page.goto(url!, { waitUntil: 'domcontentloaded' })

  const banner = page.getByRole('region', { name: 'Add to Home Screen' })
  await expect(banner).toBeVisible()
  await expect(banner).toContainText('Share')
  await expect(banner).toContainText('Add to Home Screen')

  for (const size of [{ width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(size)
    const playBtn = page.locator('.arcade-menu button').first()
    await expect(playBtn).toBeVisible()
    const bannerBox = await banner.boundingBox()
    const playBox = await playBtn.boundingBox()
    expect(bannerBox).not.toBeNull()
    expect(playBox).not.toBeNull()
    expect(bannerBox!.y + bannerBox!.height).toBeLessThan(playBox!.y)
  }

  await context.close()
})

test('dismisses for session when toggle is off and hides permanently when toggle is on', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: IOS_UA,
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await stubApis(page)
  await page.goto(url!, { waitUntil: 'domcontentloaded' })

  const banner = page.getByRole('region', { name: 'Add to Home Screen' })
  const toggle = banner.getByRole('switch', { name: /Don't show again/i })
  await expect(banner).toBeVisible()
  await expect(toggle).toHaveAttribute('aria-checked', 'false')

  // Dismiss without "Don't show again": stays hidden in same session, returns in a new session
  await banner.getByRole('button', { name: 'Close notification' }).click()
  await expect(banner).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('mh-a2hs-hide'))).toBeNull()

  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(700)
  await expect(banner).toHaveCount(0)

  await page.evaluate(() => sessionStorage.clear())
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(banner).toBeVisible()

  // Toggle ON -> OFF -> ON and close: permanently hidden
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-checked', 'false')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await banner.getByRole('button', { name: 'Close notification' }).click()
  await expect(banner).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('mh-a2hs-hide'))).toBe('1')

  await page.evaluate(() => sessionStorage.clear())
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(700)
  await expect(banner).toHaveCount(0)

  // Reset and verify toggling ON then clicking PLAY persists without pressing Close
  await page.evaluate(() => {
    localStorage.removeItem('mh-a2hs-hide')
    localStorage.setItem('mh-intro-seen', 'pixel-arcade-v1')
    localStorage.setItem('mh-tutorial-seen', '1')
    sessionStorage.clear()
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(banner).toBeVisible()
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-checked', 'true')
  await page.locator('.arcade-menu button').first().click()
  await expect(page.locator('#tutorial-next-day')).toBeVisible()
  await expect(banner).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('mh-a2hs-hide'))).toBe('1')

  await page.evaluate(() => sessionStorage.clear())
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(700)
  await expect(banner).toHaveCount(0)

  await context.close()
})

test('suppresses notification when already running in iOS standalone mode', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: IOS_UA,
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'standalone', { value: true, configurable: true })
  })
  await stubApis(page)
  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(700)
  await expect(page.getByRole('region', { name: 'Add to Home Screen' })).toHaveCount(0)
  await context.close()
})

test('supports Android fallback instructions and native beforeinstallprompt action', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: ANDROID_UA,
    viewport: { width: 412, height: 915 },
  })
  const page = await context.newPage()
  await stubApis(page)
  await page.goto(url!, { waitUntil: 'domcontentloaded' })

  const banner = page.getByRole('region', { name: 'Add to Home Screen' })
  await expect(banner).toBeVisible()
  await expect(banner).toContainText('Menu')
  await expect(banner).toContainText('Add to Home screen')

  await page.evaluate(() => {
    const win = window as Window & { __a2hsPromptCalls?: number }
    win.__a2hsPromptCalls = 0
    const event = new Event('beforeinstallprompt', { cancelable: true }) as Event & {
      prompt: () => Promise<void>
      userChoice: Promise<{ outcome: 'accepted'; platform: string }>
    }
    event.prompt = async () => {
      win.__a2hsPromptCalls = (win.__a2hsPromptCalls ?? 0) + 1
    }
    event.userChoice = Promise.resolve({ outcome: 'accepted', platform: 'web' })
    window.dispatchEvent(event)
  })

  const installBtn = banner.getByRole('button', { name: 'Add to Home Screen' })
  await expect(installBtn).toBeVisible()
  await installBtn.click()
  await expect(banner).toHaveCount(0)
  expect(await page.evaluate(() => (window as Window & { __a2hsPromptCalls?: number }).__a2hsPromptCalls)).toBe(1)
  expect(await page.evaluate(() => localStorage.getItem('mh-a2hs-installed'))).toBe('1')

  await page.evaluate(() => sessionStorage.clear())
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(700)
  await expect(banner).toHaveCount(0)

  await context.close()
})

test('does not show Add to Home Screen notification on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await stubApis(page)
  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(700)
  await expect(page.getByRole('region', { name: 'Add to Home Screen' })).toHaveCount(0)
})
