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
  await expect(page.locator('meta[name="apple-mobile-web-app-status-bar-style"]')).toHaveAttribute('content', 'default')
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#030d21')
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'dark')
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

test('renders crisp unblurred HUD, visible notifications, and safe-area-aligned UI across all screens in iOS Home Screen mode', async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: IOS_UA,
    viewport: { width: 390, height: 844 },
  })
  const page = await context.newPage()
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'standalone', { value: true, configurable: true })
  })
  await stubApis(page)

  const setInsets = async (insets: { top: number; right: number; bottom: number; left: number }) => {
    await page.evaluate(({ top, right, bottom, left }) => {
      const root = document.documentElement.style
      root.setProperty('--safe-inset-top', `${top}px`)
      root.setProperty('--safe-inset-right', `${right}px`)
      root.setProperty('--safe-inset-bottom', `${bottom}px`)
      root.setProperty('--safe-inset-left', `${left}px`)
    }, insets)
  }

  const checkEdgeBar = async (expectedHeight: number, expectedWidth: number) => {
    await expect(page.locator('html')).toHaveAttribute('data-standalone', 'true')
    const info = await page.evaluate(() => {
      const bar = document.querySelector('.ios-edge-bar')
      if (!bar) return null
      const style = getComputedStyle(bar)
      const rect = bar.getBoundingClientRect()
      let hasTransformedAncestor = false
      let p = bar.parentElement
      while (p) {
        if (getComputedStyle(p).transform !== 'none') hasTransformedAncestor = true
        p = p.parentElement
      }
      return {
        parentTag: bar.parentElement?.tagName,
        position: style.position,
        display: style.display,
        bg: style.backgroundColor,
        pointerEvents: style.pointerEvents,
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        hasTransformedAncestor,
      }
    })
    expect(info).not.toBeNull()
    expect(info!.parentTag).toBe('BODY')
    expect(info!.position).toBe('fixed')
    expect(info!.display).not.toBe('none')
    expect(info!.bg).toBe('rgb(3, 13, 33)')
    expect(info!.pointerEvents).not.toBe('none')
    expect(info!.top).toBe(0)
    expect(info!.left).toBe(0)
    expect(info!.width).toBeCloseTo(expectedWidth, 0)
    expect(info!.height).toBeGreaterThanOrEqual(12)
    expect(info!.height).toBeCloseTo(expectedHeight, 0)
    expect(info!.hasTransformedAncestor).toBe(false)
  }

  const profiles = [
    { name: 'default-status-bar', width: 390, height: 844, insets: { top: 0, right: 0, bottom: 34, left: 0 }, edgeHeight: 12 },
    { name: 'dynamic-island', width: 393, height: 852, insets: { top: 59, right: 0, bottom: 34, left: 0 }, edgeHeight: 59 },
  ] as const

  for (const profile of profiles) {
    await page.setViewportSize({ width: profile.width, height: profile.height })
    await page.goto(url!, { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => {
      localStorage.removeItem('mh-intro-seen')
      localStorage.removeItem('mh-tutorial-seen')
      localStorage.removeItem('mh-active-run-v1:guest')
    })
    await page.reload({ waitUntil: 'domcontentloaded' })
    await setInsets(profile.insets)
    await checkEdgeBar(profile.edgeHeight, profile.width)

    // Title screen safe areas
    const brandBox = await page.locator('.arcade-brand').boundingBox()
    const accountBox = await page.locator('.arcade-account').boundingBox()
    expect(brandBox!.y, `${profile.name} brand`).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(accountBox!.y + accountBox!.height, `${profile.name} account`).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)

    // Story / Intro screen safe areas
    await page.locator('.arcade-menu button').first().click()
    const storyHeader = await page.locator('.story > header').boundingBox()
    const storyNext = await page.locator('.story footer .arcade-key').boundingBox()
    expect(storyHeader!.y, `${profile.name} story header`).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(storyNext!.y + storyNext!.height, `${profile.name} story next`).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)

    // Advance through story to GameScreen (first-time tutorial appears)
    for (let i = 1; i < 6; i++) await page.locator('.story .arcade-key').click()
    await page.locator('.story .arcade-key').click()
    await expect(page.locator('#tutorial-net-worth')).toBeVisible()
    await checkEdgeBar(profile.edgeHeight, profile.width)

    // Game HUD crisp & unblurred, below edge bar; actions above home indicator
    const hudCheck = await page.evaluate(() => {
      const hud = document.querySelector('.arcade-hud')!
      const score = document.querySelector('#tutorial-net-worth')!
      const actions = document.querySelector('.arcade-actions')!
      const hudStyle = getComputedStyle(hud)
      const scoreStyle = getComputedStyle(score)
      const hRect = hud.getBoundingClientRect()
      const aRect = actions.getBoundingClientRect()
      return {
        hudTop: hRect.top,
        actionsBottom: aRect.bottom,
        hudFilter: hudStyle.filter,
        hudBackdrop: hudStyle.backdropFilter,
        scoreFilter: scoreStyle.filter,
        scoreBackdrop: scoreStyle.backdropFilter,
      }
    })
    expect(hudCheck.hudTop, `${profile.name} hud top`).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(hudCheck.actionsBottom, `${profile.name} actions bottom`).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)
    expect(hudCheck.hudFilter).toBe('none')
    expect(hudCheck.hudBackdrop).toBe('none')
    expect(hudCheck.scoreFilter).toBe('none')
    expect(hudCheck.scoreBackdrop).toBe('none')

    // Interactive tutorial tooltip stays inside safe areas
    const tutorialDialog = page.locator('.game-tutorial')
    await expect(tutorialDialog).toBeVisible()
    const tutBox = await tutorialDialog.boundingBox()
    expect(tutBox!.y, `${profile.name} tutorial top`).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(tutBox!.y + tutBox!.height, `${profile.name} tutorial bottom`).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)
    await page.getByRole('button', { name: 'Skip Tutorial' }).click()

    // AchievementToast CSS geometry inside TopLayerHost
    const achBox = await page.evaluate(() => {
      const layer = document.querySelector('.mh-toasts-layer')!
      const el = document.createElement('div')
      el.className = 'fixed left-1/2 -translate-x-1/2 z-[400] play-achievement border-2 border-mh-news px-5 py-3'
      el.textContent = 'ACHIEVEMENT'
      layer.appendChild(el)
      const rect = el.getBoundingClientRect()
      el.remove()
      return { top: rect.top, left: rect.left, right: rect.right }
    })
    expect(achBox.top, `${profile.name} achievement top`).toBeGreaterThanOrEqual(Math.max(16, profile.edgeHeight))
    expect(achBox.left).toBeGreaterThanOrEqual(profile.insets.left)
    expect(achBox.right).toBeLessThanOrEqual(profile.width - profile.insets.right)

    // Trade notification (Sonner toast) in Top Layer, below edge bar and inside horizontal safe areas
    await page.locator('.arcade-tile').filter({ hasText: 'BTC' }).click()
    const tradeDialog = page.locator('.play-trade')
    await expect(tradeDialog).toBeVisible()
    const tradeBoxPortrait = await tradeDialog.boundingBox()
    expect(tradeBoxPortrait!.y, `${profile.name} trade top`).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(tradeBoxPortrait!.y + tradeBoxPortrait!.height, `${profile.name} trade bottom`).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)
    expect(await tradeDialog.locator('.menu-body').evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true)

    await tradeDialog.getByLabel('Buy 25%').click()
    await tradeDialog.locator('.trade-buy .arcade-key').click()
    const toast = page.locator('[data-sonner-toast]').last()
    await expect(toast).toBeVisible()
    await expect(toast).toHaveAttribute('data-mounted', 'true')
    await expect.poll(async () => {
      const box = await toast.boundingBox()
      return box?.y ?? -Infinity
    }).toBeGreaterThanOrEqual(Math.max(12, profile.edgeHeight))
    const toastBox = await toast.boundingBox()
    expect(toastBox!.y, `${profile.name} toast top`).toBeGreaterThanOrEqual(Math.max(12, profile.edgeHeight))
    expect(toastBox!.x, `${profile.name} toast left`).toBeGreaterThanOrEqual(profile.insets.left + 8 - 1)
    expect(toastBox!.x + toastBox!.width, `${profile.name} toast right`).toBeLessThanOrEqual(profile.width - profile.insets.right - 8 + 1)

    // Portfolio & Settings dialogs stay inside safe areas
    await page.getByRole('button', { name: /^PORTFOLIO/i }).click()
    const portfolioBox = await page.locator('.play-portfolio').boundingBox()
    expect(portfolioBox!.y).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(portfolioBox!.y + portfolioBox!.height).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)
    await page.keyboard.press('Escape')

    await page.getByRole('button', { name: 'Settings' }).click()
    const settingsBox = await page.locator('.settings-panel').boundingBox()
    expect(settingsBox!.y).toBeGreaterThanOrEqual(profile.edgeHeight)
    expect(settingsBox!.y + settingsBox!.height).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)
    await page.keyboard.press('Escape')

    if (profile.name === 'dynamic-island') {
      // Landscape safe areas (notch on left/right + home indicator)
      const landW = 852
      const landH = 393
      const landInsets = { top: 0, right: 59, bottom: 21, left: 59 }
      await page.setViewportSize({ width: landW, height: landH })
      await setInsets(landInsets)
      await checkEdgeBar(12, landW)

      const landHud = await page.locator('.arcade-hud').boundingBox()
      const landActions = await page.locator('.arcade-actions').boundingBox()
      expect(landHud!.y).toBeGreaterThanOrEqual(12)
      expect(landHud!.x).toBeGreaterThanOrEqual(landInsets.left)
      expect(landHud!.x + landHud!.width).toBeLessThanOrEqual(landW - landInsets.right + 1)
      expect(landActions!.y + landActions!.height).toBeLessThanOrEqual(landH - landInsets.bottom + 1)

      await page.locator('.arcade-tile').filter({ hasText: 'BTC' }).click()
      await expect(tradeDialog).toBeVisible()
      const landTrade = await tradeDialog.boundingBox()
      expect(landTrade!.y).toBeGreaterThanOrEqual(12)
      expect(landTrade!.y + landTrade!.height).toBeLessThanOrEqual(landH - landInsets.bottom + 1)
      expect(landTrade!.x).toBeGreaterThanOrEqual(landInsets.left)
      expect(landTrade!.x + landTrade!.width).toBeLessThanOrEqual(landW - landInsets.right + 1)
      expect(await tradeDialog.locator('.menu-body').evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true)
      await page.keyboard.press('Escape')

      // Restore portrait for End-Game Results screen check
      await page.setViewportSize({ width: profile.width, height: profile.height })
      await setInsets(profile.insets)
      await page.evaluate(() => {
        const key = 'mh-active-run-v1:guest'
        const run = JSON.parse(localStorage.getItem(key)!)
        run.market.day = 30
        localStorage.setItem(key, JSON.stringify(run))
      })
      await page.reload({ waitUntil: 'domcontentloaded' })
      await setInsets(profile.insets)
      await page.getByText('RESUME · DAY 30').click()
      await page.getByText('FINISH', { exact: true }).click()
      const resultCard = await page.locator('.result-card').boundingBox()
      expect(resultCard!.y).toBeGreaterThanOrEqual(profile.edgeHeight)
      expect(resultCard!.y + resultCard!.height).toBeLessThanOrEqual(profile.height - profile.insets.bottom + 1)
    }
  }

  await context.close()
})
