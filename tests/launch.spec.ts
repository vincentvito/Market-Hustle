import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'

// Use a local production build so that the play limits are enabled.
const url = process.env.MARKET_HUSTLE_URL
test.skip(!url, 'Requires a running game server')

const user = { id: 'local-test', email: 'player@example.invalid', name: 'player', emailVerified: true }
const profile = {
  id: user.id, username: 'test_player', tier: 'free', total_games_played: 0,
  games_played_today: 0, last_played_date: null,
}

async function setup(page: Page, signedIn = false, tier: 'free' | 'pro' = 'free') {
  const calls = { starts: 0, plays: 0, checkout: 0, rank: 0, scores: [] as { username: string; gameData: { gameId: string } }[] }
  await page.setViewportSize({ width: 390, height: 844 })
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
      case '/api/profile': return reply({ profile: { ...profile, tier } })
      case '/api/game/guest-start':
      case '/api/profile/increment-played':
        calls.starts++
        await new Promise(resolve => setTimeout(resolve, 200))
        if (signedIn && tier === 'free' && calls.starts > 1) return reply({ remaining: 0 }, 429)
        return reply({ allowed: true, success: true, remaining: 3 - calls.starts })
      case '/api/game-plays':
        calls.plays++
        return reply({ success: true })
      case '/api/profile/record-game':
        calls.scores.push(route.request().postDataJSON())
        return calls.scores.length === 1 ? reply({ error: 'Name taken' }, 403) : reply({ success: true })
      case '/api/leaderboard/rank':
        calls.rank++
        return reply({ dailyRank: 1, dailyTotal: 1, allTimeRank: 2, allTimeTotal: 3 })
      case '/api/stripe/create-checkout-session':
        calls.checkout++
        return reply({ error: 'Simulated checkout' }, 500)
      default: return reply({ entries: [] })
    }
  })
  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')
  return calls
}

test('a fast Pro session hydrates the title screen without replacing the guest menu', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' && /hydrat|#418/i.test(message.text())) errors.push(message.text())
  })
  // Give the session a head start over the JavaScript for the game screen.
  await page.route('**/_next/static/chunks/app/page-*.js', async route => {
    await new Promise(resolve => setTimeout(resolve, 300))
    await route.continue()
  })
  const calls = await setup(page, true, 'pro')
  const play = page.locator('.arcade-menu button').first()
  await expect(page.locator('.arcade-account')).toContainText(profile.username)
  await expect(page.getByText('UPGRADE', { exact: true })).toHaveCount(0)
  await expect(page.getByText('SIGN IN', { exact: true })).toHaveCount(0)
  await play.click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.locator('#tutorial-next-day').waitFor()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(play).toHaveText('RESUME · DAY 1')
  await expect(page.locator('.arcade-account')).toContainText(profile.username)
  await expect(page.getByText('UPGRADE', { exact: true })).toHaveCount(0)
  expect(calls.checkout).toBe(0)
  expect(errors).toEqual([])
})

async function checkStoryLength(page: Page, days: number) {
  for (let i = 1; i < 6; i++) await page.locator('.story .arcade-key').click()
  await expect(page.locator('.story-caption')).toContainText(`${days} days`)
}

test('Pro players can choose a length without changing their default or losing a save', async ({ page }) => {
  const calls = await setup(page, true, 'pro')
  const play = page.getByRole('button', { name: 'PLAY', exact: true })
  const dialog = page.getByRole('dialog', { name: 'Choose game length' })
  const option = (days: number) => dialog.getByRole('button', { name: `${days} days` })
  const day = page.locator('#tutorial-day-counter')

  await page.getByRole('button', { name: 'Settings' }).click()
  await page.getByRole('button', { name: '45 days' }).click()
  await page.getByRole('button', { name: 'Done' }).click()
  await play.click()
  await expect(option(45)).toHaveAttribute('aria-pressed', 'true')
  await option(30).click()
  await page.keyboard.press('Escape')
  await expect(play).toBeFocused()
  expect(calls.starts).toBe(0)

  await play.click()
  await expect(option(45)).toHaveAttribute('aria-pressed', 'true')
  await option(60).click()
  await expect(option(60)).toHaveAttribute('aria-pressed', 'true')
  await dialog.getByRole('button', { name: 'Start game' }).click()
  await expect(day).toHaveText('DAY 1/60')
  await page.locator('#tutorial-next-day').click()
  await expect(day).toHaveText('DAY 2/60')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.getByText('RESUME · DAY 2')).toBeVisible()
  await page.getByText('STORY', { exact: true }).click()
  await checkStoryLength(page, 60)
  await page.getByText('Menu', { exact: true }).click()
  const newGame = page.getByRole('button', { name: 'NEW GAME', exact: true })
  await newGame.click()
  await expect(dialog).toContainText('replace your saved game on day 2')
  await expect(option(45)).toHaveAttribute('aria-pressed', 'true')
  await option(30).click()
  await dialog.getByText('Keep saved game').click()
  await page.getByText('RESUME · DAY 2').click()
  await expect(day).toHaveText('DAY 2/60')
  expect(calls.starts).toBe(1)

  await page.reload({ waitUntil: 'domcontentloaded' })
  await newGame.click()
  await dialog.getByText('Start new game').click()
  await expect(day).toHaveText('DAY 1/45')
  expect(calls.starts).toBe(2)
})

test('Pro game length carries through the first story and can change on replay', async ({ page }) => {
  const calls = await setup(page, true, 'pro')
  await page.evaluate(() => localStorage.removeItem('mh-intro-seen'))
  await page.getByRole('button', { name: 'PLAY', exact: true }).click()
  await page.getByRole('button', { name: '45 days' }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await checkStoryLength(page, 45)
  expect(calls.starts).toBe(0)
  await page.getByText('START TRADING').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 1/45')

  await page.evaluate(id => {
    const key = 'mh-active-run-v1:' + id
    const run = JSON.parse(localStorage.getItem(key)!)
    run.market.day = run.market.gameDuration
    localStorage.setItem(key, JSON.stringify(run))
  }, user.id)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 45').click()
  await page.getByText('FINISH', { exact: true }).click()
  await page.getByRole('button', { name: 'Play again' }).click()
  await page.getByRole('button', { name: '60 days' }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 1/60')
  expect(calls.starts).toBe(2)
})

for (const signedIn of [false, true]) {
  test(`${signedIn ? 'free account' : 'guest'} resumes a trade without consuming a second play`, async ({ page }) => {
    const calls = await setup(page, signedIn)
    const play = page.locator('.arcade-menu button').first()
    await expect(play).toBeEnabled()
    await play.evaluate((button: HTMLButtonElement) => { button.click(); button.click() })
    const btc = page.locator('.arcade-tile').filter({ hasText: 'BTC' })
    await btc.click()
    await page.getByLabel('Buy 25%').click()
    await page.locator('.trade-order .arcade-key').first().click()
    await page.locator('#tutorial-next-day').click()
    await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
    const board = page.locator('.arcade-stats, .arcade-hud, #tutorial-news, .arcade-tile')
    const before = await board.allTextContents()
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(play).toHaveText('RESUME · DAY 2')
    await page.getByText('NEW GAME', { exact: true }).click()
    await page.getByText('Keep saved game').click()
    await play.click()
    await expect(btc.locator('.arcade-position')).toBeVisible()
    expect(await board.allTextContents()).toEqual(before)
    await page.locator('#tutorial-next-day').click()
    await expect(page.locator('#tutorial-news')).toContainText('US approves a new Bitcoin fund')
    expect(calls.starts).toBe(1)
    expect(calls.plays).toBe(signedIn ? 1 : 0)
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('mh_play_log')!).length)).toBe(1)
  })
}

test('Settings saves a trade and returns to a resumable main menu without another start', async ({ page }) => {
  const calls = await setup(page)
  await page.getByText('PLAY', { exact: true }).click()
  await page.locator('.arcade-tile').filter({ hasText: 'BTC' }).click()
  await page.getByLabel('Buy 25%').click()
  await page.locator('.trade-order .arcade-key').first().click()
  const gear = page.getByRole('button', { name: 'Settings' })
  const dialog = page.getByRole('dialog', { name: 'Settings' })
  const key = 'mh-active-run-v1:guest'
  const checkpoint = () => page.evaluate(k => localStorage.getItem(k), key)
  const before = await checkpoint()
  expect(JSON.parse(before!).market.holdings.btc).toBeGreaterThan(0)
  await gear.click()
  await page.evaluate(k => localStorage.removeItem(k), key)
  await dialog.getByRole('button', { name: 'Save game' }).click()
  await expect(dialog.getByRole('status')).toContainText('Game saved')
  expect(await checkpoint()).toBe(before)
  await dialog.getByRole('button', { name: 'Resume game' }).click()
  await expect(gear).toBeFocused()
  await page.locator('#tutorial-next-day').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  const next = await checkpoint()
  await gear.click()
  await page.evaluate(k => localStorage.removeItem(k), key)
  await dialog.getByRole('button', { name: 'Main menu' }).click()
  await expect(dialog).toHaveCount(0)
  await page.getByText('RESUME · DAY 2').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  expect(await checkpoint()).toBe(next)
  expect(calls.starts).toBe(1)
  expect(calls.scores).toHaveLength(0)
})

test('Settings keeps a Pro game open when saving fails and retries in the account slot', async ({ page }) => {
  const calls = await setup(page, true, 'pro')
  await page.getByText('PLAY', { exact: true }).click()
  await page.getByRole('button', { name: '60 days' }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.locator('#tutorial-next-day').waitFor()
  const key = 'mh-active-run-v1:' + user.id
  await page.evaluate(k => {
    const write = Storage.prototype.setItem
    Storage.prototype.setItem = function (name, value) {
      if (name === k && sessionStorage.getItem('failWrites')) throw new DOMException('Full', 'QuotaExceededError')
      write.call(this, name, value)
    }
    sessionStorage.setItem('failWrites', '1')
  }, key)
  await page.locator('#tutorial-next-day').click()
  await page.getByRole('button', { name: 'Settings' }).click()
  const dialog = page.getByRole('dialog', { name: 'Settings' })
  for (const name of ['Save game', 'Main menu']) {
    await dialog.getByRole('button', { name }).click()
    await expect(dialog.getByRole('status')).toContainText('Couldn’t save')
    await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/60')
  }
  await page.evaluate(() => sessionStorage.removeItem('failWrites'))
  await dialog.getByRole('button', { name: 'Main menu' }).click()
  await expect(page.getByText('RESUME · DAY 2')).toBeVisible()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 2').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/60')
  expect(await page.evaluate(() => localStorage.getItem('mh-active-run-v1:guest'))).toBeNull()
  expect(calls.starts).toBe(1)
})

test('Settings confirms leaving a room without replacing the solo save', async ({ page }) => {
  await setup(page, true)
  await page.getByText('PLAY', { exact: true }).click()
  await page.locator('#tutorial-next-day').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  const solo = () => page.evaluate(() => localStorage.getItem('mh-active-run-v1:local-test'))
  const before = await solo()
  const room = { id: 'testing', code: 'GAME', game_duration: 30, starting_cash: 25000 }
  let leaves = 0
  await page.routeWebSocket('**/ws/rooms/**', () => {})
  await page.route('**/api/rooms/**', route => {
    if (route.request().url().endsWith('/leave')) leaves++
    return route.fulfill({ json: { room, settings: room, players: [] } })
  })
  await page.goto(new URL('/room/testing', url!).href)
  await page.getByRole('button', { name: 'Play', exact: true }).click()
  await expect(page.locator('.arcade-hud-room')).toHaveText('ROOM GAME')
  await page.getByRole('button', { name: 'Settings' }).click()
  await expect(page.getByRole('button', { name: 'Save game' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Main menu' }).click()
  await page.getByRole('button', { name: 'Keep playing' }).click()
  expect(leaves).toBe(0)
  await page.getByRole('button', { name: 'Main menu' }).click()
  await page.getByRole('button', { name: 'Leave room' }).click()
  await expect(page.getByText('RESUME · DAY 2')).toBeVisible()
  expect(leaves).toBe(1)
  expect(await solo()).toBe(before)
})

test('Settings contains the guide, replays the tutorial and persists play options', async ({ page }) => {
  await setup(page)
  const gear = page.getByRole('button', { name: 'Settings' })
  const dialog = page.getByRole('dialog', { name: 'Settings' })
  const guide = page.getByRole('dialog', { name: 'How to play' })
  const help = dialog.getByRole('button', { name: 'How to play' })
  await gear.click()
  await help.click()
  await guide.getByRole('button', { name: 'Got it' }).click()
  await expect(help).toBeFocused()
  await page.keyboard.press('Escape')
  await page.getByText('PLAY', { exact: true }).click()
  await page.locator('.arcade-actions').waitFor()
  await page.keyboard.press('Escape')
  await help.click()
  await guide.getByRole('button', { name: 'Strategies' }).click()
  await expect(guide).toContainText('Trading on margin')
  await expect(guide).toContainText('$10B a day plus your positive net worth')
  await page.keyboard.press('Escape')
  await expect(help).toBeFocused()
  await dialog.getByRole('button', { name: 'Career' }).click()
  await expect(dialog).toContainText('Personal bests')
  await dialog.getByRole('button', { name: 'Options' }).click()
  for (const name of ['Portfolio recap', 'Reduce motion', 'Scanlines']) {
    await dialog.getByRole('switch', { name: new RegExp(name) }).click()
  }
  await expect(page.locator('.scanlines')).toHaveCount(0)
  await dialog.getByRole('button', { name: 'Game', exact: true }).click()
  await dialog.getByRole('button', { name: 'Replay tutorial' }).click()
  await page.getByRole('button', { name: 'Skip Tutorial' }).click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 1/30')
  await gear.click()
  await page.keyboard.press('Escape')
  await expect(gear).toBeFocused()
  await page.reload({ waitUntil: 'domcontentloaded' })
  await gear.click()
  await expect(dialog.getByRole('switch', { name: /Portfolio recap/ })).toBeChecked()
  await expect(dialog.getByRole('switch', { name: /Reduce motion/ })).toBeChecked()
  await expect(dialog.getByRole('switch', { name: /Scanlines/ })).not.toBeChecked()
  await expect(dialog).toHaveCSS('animation-name', 'none')
  await expect(dialog).not.toContainText(/theme|layout/i)
})

test('Settings tutorial replay shows a visible stock quote and restores the previous market tab', async ({ page }) => {
  const calls = await setup(page)
  await page.getByText('PLAY', { exact: true }).click()
  await page.locator('.arcade-grid').waitFor()
  const gear = page.getByRole('button', { name: 'Settings' })
  const properties = page.getByRole('button', { name: 'PROPERTIES', exact: true })
  for (const fromProperties of [false, true]) {
    if (fromProperties) await properties.click()
    else await page.locator('.arcade-grid').evaluate(node => { node.scrollTop = node.scrollHeight })
    await gear.click()
    await page.getByRole('button', { name: 'Replay tutorial' }).click()
    await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Skip tutorial' })).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    for (let i = 0; i < 5; i++) await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog', { name: 'Price Movement' })).toBeVisible()
    await expect(page.locator('#tutorial-price-section')).toBeInViewport({ ratio: 0.99 })
    if (fromProperties) {
      await page.keyboard.press('Enter')
      await expect(page.getByRole('button', { name: 'Start Trading' })).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(properties).toHaveAttribute('aria-pressed', 'true')
    } else {
      await page.keyboard.press('Escape')
    }
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 1/30')
  }
  expect(calls.starts).toBe(1)
})

test('guests can start Stripe checkout without signing in first', async ({ page }) => {
  const calls = await setup(page)
  await page.getByText('UPGRADE', { exact: true }).click()
  await page.getByText('Unlock Pro · $17.99').click()
  await expect.poll(() => calls.checkout).toBe(1)
  await expect(page.locator('input[type=email]')).toHaveCount(0)
})

test('guest checkout auto-signs in new buyers, migrates mid-game save, and pre-fills username', async ({ page }) => {
  let signedIn = false
  let tier: 'free' | 'pro' = 'free'
  let currentUsername: string | null = null
  const setUsernames: string[] = []
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    localStorage.setItem('mh-intro-seen', 'pixel-arcade-v1')
    localStorage.setItem('mh-tutorial-seen', '1')
  })
  await page.route('**/ingest/**', route => route.fulfill({ status: 204 }))
  await page.route('**/api/**', async route => {
    const path = new URL(route.request().url()).pathname
    const reply = (json: unknown, status = 200) => route.fulfill({ json, status })
    switch (path) {
      case '/api/auth/get-session':
        return reply(signedIn ? { user: { ...user, email: 'jane@example.invalid', name: 'Jane Doe' }, session: { userId: user.id } } : null)
      case '/api/profile':
        return reply({ profile: { ...profile, tier, username: currentUsername } })
      case '/api/game/guest-start':
        return reply({ allowed: true, success: true, remaining: 2 })
      case '/api/stripe/verify-session':
        signedIn = true
        tier = 'pro'
        currentUsername = null
        return reply({
          ok: true,
          status: 'fulfilled',
          unlocked: true,
          autoSignedIn: true,
          existingAccount: false,
          requiresEmailSignIn: false,
          userId: user.id,
          email: 'jane@example.invalid',
          customerName: 'Jane Doe',
        })
      case '/api/username/set': {
        const body = route.request().postDataJSON() as { username: string }
        setUsernames.push(body.username)
        currentUsername = body.username
        return reply({ success: true })
      }
      default: return reply({ entries: [] })
    }
  })

  await page.goto(url!, { waitUntil: 'domcontentloaded' })
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')
  await page.locator('.arcade-menu button').first().click()
  await page.locator('#tutorial-next-day').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')

  await page.goto(`${url!}/?payment=success&session_id=cs_test_123`, { waitUntil: 'domcontentloaded' })
  const dialog = page.getByRole('dialog', { name: 'Welcome to Pro!' })
  await expect(dialog).toBeVisible()
  const usernameInput = dialog.getByLabel('Choose your username')
  await expect(usernameInput).toHaveValue('jane_doe')
  await dialog.getByRole('button', { name: 'Confirm & start playing' }).click()
  await expect(dialog).toHaveCount(0)
  expect(setUsernames).toEqual(['jane_doe'])
  await expect(page.getByText('UPGRADE', { exact: true })).toHaveCount(0)
  await expect(page.getByText('SIGN IN', { exact: true })).toHaveCount(0)
  await expect(page.getByText('RESUME · DAY 2')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('mh-active-run-v1:guest'))).toBeNull()
  expect(await page.evaluate(() => localStorage.getItem('mh-active-run-v1:local-test'))).not.toBeNull()
})

test('guest checkout for an existing email requires OTP verification instead of auto-signing in', async ({ page }) => {
  let otpSends = 0
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    localStorage.setItem('mh-intro-seen', 'pixel-arcade-v1')
    localStorage.setItem('mh-tutorial-seen', '1')
  })
  await page.route('**/ingest/**', route => route.fulfill({ status: 204 }))
  await page.route('**/api/**', async route => {
    const path = new URL(route.request().url()).pathname
    const reply = (json: unknown, status = 200) => route.fulfill({ json, status })
    switch (path) {
      case '/api/auth/get-session':
        return reply(null)
      case '/api/auth/email-otp/send-verification-otp':
        otpSends++
        return reply({ success: true })
      case '/api/stripe/verify-session':
        return reply({
          ok: true,
          status: 'fulfilled',
          unlocked: true,
          autoSignedIn: false,
          existingAccount: true,
          requiresEmailSignIn: true,
          userId: null,
          email: user.email,
          customerName: null,
        })
      default: return reply({ entries: [] })
    }
  })

  await page.goto(`${url!}/?payment=success&session_id=cs_test_existing`, { waitUntil: 'domcontentloaded' })
  const dialog = page.getByRole('dialog', { name: 'Your Pro upgrade is active' })
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText(user.email)
  await expect(page.getByText('SIGN IN', { exact: true })).toBeVisible()
  await dialog.getByRole('button', { name: 'Send verification code' }).click()
  const otpDialog = page.getByRole('dialog', { name: 'Enter code' })
  await expect(otpDialog).toBeVisible()
  await expect(otpDialog).toContainText(user.email)
  expect(otpSends).toBe(1)
})

async function finishGuestGame(page: Page, name?: string, netWorth = 5_000) {
  const calls = await setup(page)
  await page.locator('.arcade-menu button').first().click()
  await page.locator('#tutorial-next-day').waitFor()
  // Move an actual saved game to the final turn without depending on random encounters.
  await page.evaluate(({ username, netWorth }) => {
    const key = 'mh-active-run-v1:guest'
    const run = JSON.parse(localStorage.getItem(key)!)
    run.market.day = 30
    run.market.cash = netWorth < 0 ? 1_000 : 50_000 + netWorth
    run.market.creditCardDebt = run.market.cash - netWorth
    localStorage.setItem(key, JSON.stringify(run))
    if (username) localStorage.setItem('mh_username', username)
  }, { username: name, netWorth })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 30').click()
  await page.getByText('FINISH', { exact: true }).click()
  await expect(page.locator('.result-score')).toContainText(netWorth.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }))
  expect(await page.evaluate(() => localStorage.getItem('mh-active-run-v1:guest'))).toBeNull()
  return calls
}

for (const name of [undefined, 'returning']) {
  test(`rejected ${name ? 'automatic' : 'manual'} score waits for a successful retry before ranking`, async ({ page }) => {
    const calls = await finishGuestGame(page, name)
    const input = page.locator('#score-name')
    if (!name) {
      await input.fill('taken')
      await page.getByRole('button', { name: 'Save', exact: true }).click()
    }
    await expect(page.getByRole('alert').filter({ hasText: 'taken' })).toBeVisible()
    expect(calls.rank).toBe(0)
    await expect(input).toHaveValue(name ?? 'taken')
    await input.fill('another_name')
    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await expect(page.locator('.result-score')).toContainText('#2 of 3 all-time')
    expect(calls.scores.map(score => score.username)).toEqual([name ?? 'taken', 'another_name'])
    expect(calls.scores[1].gameData.gameId).toBe(calls.scores[0].gameData.gameId)
    expect(calls.rank).toBe(1)
    await page.getByText('Menu', { exact: true }).click()
    await expect(page.locator('.arcade-menu button').first()).toHaveText('PLAY')
  })
}

test('guests can save a PNG and use native sharing without posting a score', async ({ page }) => {
  const calls = await finishGuestGame(page)
  const share = page.getByRole('button', { name: 'Share results' })
  await page.evaluate(() => Object.defineProperty(navigator, 'share', { configurable: true, value: undefined }))
  const download = page.waitForEvent('download')
  await share.click()
  const png = await download
  expect(png.suggestedFilename()).toBe('market-hustle-results.png')
  // A first export with a missing scene is still a valid PNG with all the text.
  const colors = await page.evaluate(async data => {
    const image = new Image()
    image.src = 'data:image/png;base64,' + data
    await image.decode()
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    const row = ctx.getImageData(0, 20, canvas.width, 1)
    return new Set(new Uint32Array(row.data.buffer)).size
  }, await readFile(await png.path(), 'base64'))
  expect(colors).toBeGreaterThan(10)
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'canShare', { value: () => true })
    Object.defineProperty(navigator, 'share', { value: async (data: ShareData) => {
      const file = data.files![0]
      document.body.dataset.shared = JSON.stringify([file.name, file.type, file.size, data.text])
    } })
  })
  await share.click()
  await expect(page.locator('body')).toHaveAttribute('data-shared', /markethustle\.game/)
  const [filename, type, size, text] = JSON.parse((await page.locator('body').getAttribute('data-shared'))!)
  expect([filename, type]).toEqual(['market-hustle-results.png', 'image/png'])
  expect(size).toBeGreaterThan(10000)
  expect(text).toContain('$5,000')
  expect(text).toContain('Can you beat my score?')
  expect(calls.scores).toHaveLength(0)
  expect(calls.checkout).toBe(0)
})

test('guest losses show the same ending on the card and in the native share', async ({ page }) => {
  const calls = await finishGuestGame(page, undefined, -1_000_000)
  await expect(page.locator('.result-score h1')).toHaveText('JUST A DIP')
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'canShare', { value: () => true })
    Object.defineProperty(navigator, 'share', { value: async (data: ShareData) => {
      document.body.dataset.shared = data.text
    } })
  })
  await page.getByRole('button', { name: 'Share results' }).click()
  await expect(page.locator('body')).toHaveAttribute('data-shared',
    'Market Hustle · JUST A DIP\nI turned $50,000 into -$1,000,000 in 30 days. 📉\nThink you can do worse? https://markethustle.game')
  expect(calls.scores).toHaveLength(0)
})

test('declining a new free game preserves the existing run', async ({ page }) => {
  const calls = await setup(page, true)
  await page.locator('.arcade-menu button').first().click()
  await page.locator('#tutorial-next-day').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('NEW GAME', { exact: true }).click()
  await page.getByText('Start new game', { exact: true }).click()
  await page.getByText('Come back tomorrow').click()
  await page.getByText('RESUME · DAY 2').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  expect(calls.starts).toBe(2)
  expect(calls.plays).toBe(1)
})

test('cancelling a trade upgrade and signing in ignores stale checkout flags and isolates guest saves', async ({ page }) => {
  const calls = await setup(page)
  await page.evaluate(() => sessionStorage.setItem('pendingCheckout', '1'))
  await page.locator('.arcade-menu button').first().click()
  await page.locator('.arcade-tile').first().click()
  await page.getByRole('button', { name: 'Short', exact: true }).click()
  await expect(page.getByText('Unlock Pro · $17.99')).toBeVisible()
  await page.keyboard.press('Escape')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('SIGN IN', { exact: true }).click()
  await page.locator('input[type=email]').fill(user.email)
  await page.getByText('Send verification code').click()
  await page.locator('.menu-code').fill('123456')
  await page.getByText('Verify code').click()
  await expect(page.locator('.arcade-account')).toContainText(profile.username)
  await expect(page.locator('.arcade-menu button').first()).toHaveText('PLAY')
  expect(calls.checkout).toBe(0)
})

test('the arcade logo makes room for a growing net worth and returns when it fits', async ({ page }) => {
  await setup(page)
  await page.locator('.arcade-menu button').first().click()
  const logo = page.getByText('MARKET HUSTLE', { exact: true })
  const netWorth = page.locator('#tutorial-net-worth')
  const change = page.locator('.arcade-score-change')
  await expect(netWorth).toHaveText('NET WORTH $0')
  await expect(change).toHaveCount(0)
  await page.evaluate(() => document.fonts.ready)
  await expect(logo).toBeVisible()

  await page.locator('.arcade-tile').filter({ hasText: 'BTC' }).click()
  await page.getByLabel('Buy 25%').click()
  await page.locator('.trade-order .arcade-key').first().click()
  await page.locator('#tutorial-next-day').click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  await expect(change).toHaveText(/^TODAY \+\$/)
  await expect(change).toHaveAttribute('data-sign', '1')
  await expect(logo).toBeHidden()
  const score = await netWorth.locator('.arcade-score-value').boundingBox()
  const cash = await page.locator('#tutorial-cash span').boundingBox()
  expect(score!.height).toBeGreaterThan(cash!.height)
  expect(score!.x + score!.width / 2).toBeCloseTo(195, 0)
  await netWorth.click()
  await expect(page.getByRole('dialog', { name: /^Portfolio/i })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(logo).toBeVisible()
})

test('daily changes include debt interest and resume without losing the prior close', async ({ page }) => {
  await setup(page)
  await page.locator('.arcade-menu button').first().click()
  const change = page.locator('.arcade-score-change')
  const advance = page.locator('#tutorial-next-day')
  await advance.click()
  await expect(change).toHaveText('TODAY -$875')
  await expect(change).toHaveAttribute('data-sign', '-1')
  await advance.click()
  await expect(change).toHaveText('TODAY -$890')
  await expect(page.locator('.arcade-score-value')).toHaveText('-$1,765')
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 3').click()
  await expect(change).toHaveText('TODAY -$890')

  // An older checkpoint has no prior close. Start reporting again after one advance.
  await page.evaluate(() => {
    const key = 'mh-active-run-v1:guest'
    const run = JSON.parse(localStorage.getItem(key)!)
    delete run.market.previousDayNetWorth
    localStorage.setItem(key, JSON.stringify(run))
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 3').click()
  await expect(page.locator('.arcade-score-value')).toHaveText('-$1,765')
  await expect(change).toHaveCount(0)
  await advance.click()
  await expect(change).toHaveText('TODAY -$906')
})

test('trade panel keeps both orders visible and sizes fractional holdings independently', async ({ page }) => {
  await setup(page)
  await page.locator('.arcade-menu button').first().click()
  const asset = page.locator('.arcade-tile').filter({ hasText: 'BTC' })
  await asset.click()
  const panel = page.getByRole('dialog', { name: /^BTC/i })
  const buy = panel.getByLabel('Buy quantity')
  const sell = panel.getByLabel('Sell quantity')
  const buyButton = panel.locator('.trade-buy .arcade-key')
  const sellButton = panel.locator('.trade-sell .arcade-key')
  const leverage = panel.getByRole('group', { name: 'Leverage' })
  const chart = panel.getByRole('img', { name: 'Price history' })
  await expect(chart).toBeInViewport({ ratio: 1 })
  expect((await chart.boundingBox())!.height).toBeGreaterThan(190)
  await expect(panel.getByRole('slider')).toHaveCount(2)
  await expect(sellButton).toBeDisabled()
  await expect(leverage.getByRole('button')).toHaveText(['2×', '5×', '10×'])
  await leverage.getByRole('button', { name: '2×' }).click()
  await expect(page.getByText('Unlock Pro · $17.99')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(leverage.getByRole('button', { name: '2×' })).toHaveAttribute('aria-pressed', 'false')

  await panel.getByLabel('Buy 25%').click()
  const ticks = Math.floor(Number(await buy.getAttribute('max')) / 4)
  await expect(buy).toHaveValue(String(ticks))
  await expect(panel.locator('.trade-buy p')).toContainText(`${ticks / 1000} ×`)
  await buyButton.click()
  await asset.click()
  await panel.getByLabel('Sell ALL').click()
  await panel.getByLabel('Buy MAX').click()
  await expect(sell).toHaveValue(String(ticks))
  await expect(sellButton).toContainText('BREAK EVEN')
  for (const [width, height] of [[320, 568], [568, 320], [1280, 790]]) {
    await page.setViewportSize({ width, height })
    for (const control of [chart, leverage, buyButton, sellButton]) {
      await expect(control).toBeInViewport({ ratio: 1 })
    }
  }
  await sell.press('ArrowLeft')
  await expect(sell).toHaveAttribute('aria-valuetext', String((ticks - 1) / 1000))
  await sellButton.click()
  await expect(asset).toContainText('×0.001')
})

test('Pro trades respect short collateral and focus the selected portfolio position', async ({ page }) => {
  await setup(page, true, 'pro')
  await page.getByRole('button', { name: 'PLAY', exact: true }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  const asset = page.locator('.arcade-tile').filter({ hasText: 'BTC' })
  const ticket = page.locator('.play-trade')
  const buy = ticket.getByLabel('Buy quantity')
  await asset.click()
  const initialMax = Number(await buy.getAttribute('max'))
  await ticket.getByRole('button', { name: /^short$/i }).click()
  await ticket.getByLabel('Short 50%').click()
  await ticket.locator('.trade-sell .arcade-key').click()
  await asset.click()
  const cashMax = Number(await buy.getAttribute('max'))
  expect(Math.abs(cashMax - initialMax * 1.5)).toBeLessThanOrEqual(1)
  await ticket.getByRole('button', { name: /^short$/i }).click()
  const shortMax = Number(await ticket.getByLabel('Short quantity').getAttribute('max'))
  expect(Math.abs(shortMax - initialMax / 2)).toBeLessThanOrEqual(1)
  const margin = ticket.getByRole('button', { name: '5×' })
  await margin.click()
  await expect(margin).toHaveAttribute('aria-pressed', 'true')
  await expect(ticket.locator('.trade-buy')).toContainText('Debt')
  await expect(ticket.locator('.trade-buy p')).toContainText('down')
  expect(Number(await buy.getAttribute('max'))).toBeGreaterThanOrEqual(cashMax * 5)
  await margin.click()
  await expect(buy).toHaveAttribute('max', String(cashMax))
  await expect(ticket.locator('.trade-buy')).not.toContainText('Debt')
  await margin.click()
  await ticket.getByLabel('Buy 50%').click()
  await ticket.locator('.trade-buy .arcade-key').click()
  await page.setViewportSize({ width: 375, height: 667 })
  for (const action of ['Cover', 'Close position']) {
    await page.getByRole('button', { name: /^Portfolio/i }).click()
    const portfolio = page.locator('.play-portfolio')
    const holding = portfolio.getByRole('button', { name: action === 'Cover' ? /Cover/i : /5× margin/i })
    if (action === 'Close position') {
      await expect(holding).toContainText('Break even')
      await expect(holding).not.toContainText(/down|debt|back on close/i)
    }
    await holding.click()
    const row = ticket.getByRole('listitem').filter({ has: page.getByRole('button', { name: action }) })
    await expect(row).toBeFocused()
    await expect(row).toContainText('+0.0%')
    const target = row.getByRole('button', { name: action })
    await expect(target).toBeInViewport({ ratio: 1 })
    await target.click()
    await expect(target).toHaveCount(0)
    await page.keyboard.press('Escape')
  }
  await expect(asset).not.toContainText(/SHORT|MARGIN/)
})

test('opening an asset keeps the selected margin exit and both orders in view', async ({ page }) => {
  await setup(page, true, 'pro')
  await page.getByRole('button', { name: 'PLAY', exact: true }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  const asset = page.locator('.arcade-tile').filter({ hasText: 'EMERGING' })
  const ticket = page.locator('.play-trade')
  const buy = ticket.locator('.trade-buy .arcade-key')
  const chart = ticket.getByRole('img', { name: 'Price history' })
  const exit = ticket.getByRole('button', { name: 'Close position' })
  const position = ticket.getByRole('listitem')

  for (const level of ['5×', '10×']) {
    await asset.click()
    await ticket.getByRole('button', { name: level, exact: true }).click()
    await ticket.getByLabel('Buy 25%').click()
    await buy.click()
  }
  await asset.click()
  await expect(position).toContainText('5× margin')
  await expect(position).toContainText('Break even (+0.0%)')
  await expect(position).not.toContainText(/down|debt|back on close/i)
  await ticket.getByRole('button', { name: 'Next position' }).click()
  await expect(position).toContainText('10× margin')
  await expect(position).toContainText('2/2')
  for (const [width, height] of [[320, 568], [568, 320], [390, 844], [1280, 720]]) {
    await page.setViewportSize({ width, height })
    const name = (await ticket.locator('.trade-name').boundingBox())!
    const price = (await ticket.locator('.trade-price').boundingBox())!
    expect(Math.abs(name.y + name.height / 2 - price.y - price.height / 2)).toBeLessThan(1)
    await expect(ticket.locator('.menu-close')).toBeInViewport({ ratio: 1 })
    for (const control of [chart, exit, buy, ticket.locator('.trade-sell .arcade-key')]) {
      await expect(control).toBeInViewport({ ratio: 1 })
    }
    expect(await ticket.locator('.menu-body').evaluate(el =>
      el.scrollTop === 0 && el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth
    )).toBe(true)
  }
  await ticket.getByRole('button', { name: 'Previous position' }).click()
  await expect(position).toContainText('5× margin')
  await exit.click()
  await expect(position).toContainText('10× margin')
  await expect(ticket.getByRole('button', { name: 'Next position' })).toHaveCount(0)
  await exit.click()
  await expect(position).toHaveCount(0)
  await expect(buy).toBeEnabled()
})

test('portfolio shows a fractional holding and opens the trade to sell it', async ({ page }) => {
  await setup(page)
  await page.locator('.arcade-menu button').first().click()
  const portfolio = page.getByRole('button', { name: /^PORTFOLIO/i })
  const dialog = page.getByRole('dialog', { name: /^Portfolio/i })
  await portfolio.click()
  await expect(dialog).toContainText('No holdings yet')
  await expect(dialog.locator('dd')).toHaveText(['$50,000', '−$50,000', '$0'])
  await dialog.getByRole('button', { name: 'Back to market' }).click()

  await page.locator('.arcade-tile').filter({ hasText: 'BTC' }).click()
  await page.getByLabel('Buy 25%').click()
  const quantity = await page.getByLabel('Buy quantity').getAttribute('aria-valuetext')
  await page.locator('.trade-order .arcade-key').first().click()
  await portfolio.click()
  const holding = dialog.getByRole('button', { name: /BTC/ })
  await expect(holding).toContainText('×' + quantity)
  await expect(holding).toContainText('Break even')
  await dialog.getByRole('switch').click()
  await page.keyboard.press('Escape')
  await expect(portfolio).toBeFocused()

  await page.locator('#tutorial-next-day').click()
  await dialog.getByRole('button', { name: /Advance/ }).click()
  await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 2/30')
  await portfolio.click()
  await expect(holding).toContainText('Avg')
  await expect(holding).toContainText('Now')
  await expect(holding).toContainText(/\+\$[\d,.]+ \([\d.]+%\)/)
  await holding.press('Enter')
  await page.getByLabel('Sell ALL').click()
  await page.locator('.trade-sell .arcade-key').click()
  await portfolio.click()
  await expect(dialog).toContainText('No holdings yet')
  await expect(dialog.getByRole('switch')).toBeChecked()
})

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`milestone keeps news accessible with motion set to ${reducedMotion}`, async ({ page }) => {
    await setup(page)
    await page.emulateMedia({ reducedMotion })
    await page.locator('.arcade-menu button').first().click()
    const news = page.locator('#tutorial-news')
    await news.waitFor()
    await page.evaluate(() => {
      const key = 'mh-active-run-v1:guest'
      const run = JSON.parse(localStorage.getItem(key)!)
      run.market.cash = 1_100_000
      localStorage.setItem(key, JSON.stringify(run))
    })
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.getByText('RESUME · DAY 1').click()
    await news.waitFor()
    const height = await news.evaluate(el => el.clientHeight)
    await page.locator('#tutorial-next-day').click()
    const banner = news.locator('.milestone')
    await expect(banner).toContainText('MILLIONAIRE')
    await expect(banner).toContainText('$1M')
    expect(await news.evaluate(el => el.clientHeight)).toBe(height)
    const animating = await banner.evaluate(el => el.getAnimations({ subtree: true }).length > 0)
    expect(animating).toBe(reducedMotion === 'no-preference')
    await news.click()
    await expect(page.getByRole('dialog', { name: /News · Day 2/ })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(banner).toHaveCount(0)
    await expect(news.locator('.milestone-badge')).toContainText('MILLIONAIRE')
    await expect(news).toContainText('ALL NEWS')
    await page.locator('#tutorial-next-day').click()
    await expect(page.locator('#tutorial-day-counter')).toHaveText('DAY 3/30')
    await expect(news.locator('.milestone, .milestone-badge')).toHaveCount(0)
  })
}

test('leaderboards formats negative scores cleanly and keeps career length independent', async ({ page }) => {
  await setup(page, true, 'pro')
  await page.route('**/api/leaderboard?*', async route => {
    const reqUrl = new URL(route.request().url())
    const period = reqUrl.searchParams.get('period')
    if (period === 'worst') {
      return route.fulfill({
        json: { entries: [{ username: 'rekt_trader', score: -28743, duration: Number(reqUrl.searchParams.get('duration') || 30) }] },
      })
    }
    return route.fulfill({
      json: { entries: [{ username: 'top_trader', score: 125000, duration: Number(reqUrl.searchParams.get('duration') || 30) }] },
    })
  })

  await page.getByRole('button', { name: 'LEADERBOARDS' }).click()
  const lbDialog = page.getByRole('dialog', { name: /Leaderboards/i })
  await expect(lbDialog).toBeVisible()
  await lbDialog.getByRole('button', { name: '60 days' }).click()
  await lbDialog.getByRole('button', { name: 'Shame' }).click()
  await expect(lbDialog.locator('output').first()).toHaveText('-$28,743')
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: 'SETTINGS' }).click()
  const settingsDialog = page.getByRole('dialog', { name: /Settings/i })
  await expect(settingsDialog).toBeVisible()
  await expect(settingsDialog.getByRole('button', { name: '30 days' })).toHaveAttribute('aria-pressed', 'true')
  await expect(settingsDialog.getByRole('button', { name: '60 days' })).toHaveAttribute('aria-pressed', 'false')
})

test('margin shows the full loss beside Close and regular Sell quotes only the selected shares', async ({ page }) => {
  await setup(page, true, 'pro')
  await page.getByRole('button', { name: 'PLAY', exact: true }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.locator('#tutorial-next-day').waitFor()
  const key = 'mh-active-run-v1:local-test'
  const asset = page.locator('.arcade-tile').filter({ hasText: 'TESLA' })
  const ticket = page.locator('.play-trade')
  const row = ticket.getByRole('listitem')
  const sell = ticket.locator('.trade-sell .arcade-key')
  const close = ticket.getByRole('button', { name: 'Close position' })
  const score = page.locator('.arcade-score-value')

  // Use the real order controls, then replay a deterministic overnight fall.
  await page.evaluate(key => {
    const run = JSON.parse(localStorage.getItem(key)!)
    Object.assign(run.market, {
      cash: 10000, creditCardDebt: 0, holdings: { tesla: 10 },
      costBasis: { tesla: { totalQty: 10, totalCost: 1000 } },
    })
    run.market.prices.tesla = 100
    localStorage.setItem(key, JSON.stringify(run))
  }, key)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 1').click()
  await asset.click()
  await ticket.getByRole('button', { name: '10×' }).click()
  await ticket.getByLabel('Buy MAX').click()
  await expect(ticket.locator('.trade-buy')).toContainText('Debt $90,000')
  await expect(ticket.locator('.trade-buy p')).toContainText('1000 × $100 = $100,000 ($10,000 down)')
  await ticket.locator('.trade-buy .arcade-key').click()
  await expect(score).toHaveText('$11,000')
  await page.evaluate(key => {
    const run = JSON.parse(localStorage.getItem(key)!)
    const m = run.market
    m.day = 2
    m.previousDayNetWorth = 11000
    m.prevPrices.tesla = 100
    m.prices.tesla = 86
    localStorage.setItem(key, JSON.stringify(run))
  }, key)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.getByText('RESUME · DAY 2').click()
  await expect(score).toHaveText('-$3,140')
  await expect(page.locator('.arcade-score-change')).toContainText('-$14,140')
  await page.getByRole('button', { name: /^Portfolio/i }).click()
  await expect(page.locator('.play-portfolio')).toContainText('−$140 (−14.0%)')
  const margin = page.locator('.play-portfolio').getByRole('button', { name: /10× margin/ })
  await expect(margin).toContainText('−$14,000 (−140.0%)')
  await expect(margin).toContainText('$4,000 due on close')
  await margin.click()
  await expect(row).toBeFocused()
  await expect(row).toContainText('−$14,000 loss (−140.0%)')
  await expect(row).not.toContainText(/down|debt|back on close/i)
  await expect(row).toContainText('$4,000 due on close')
  await expect(row).toContainText('$4,000 goes on card')
  await expect(close).toBeInViewport({ ratio: 1 })
  await expect(ticket.locator('.trade-sell')).toContainText('10 regular · $860 · −$140 total')
  await expect(sell).toContainText('SELL 1 · −$14 loss')
  await ticket.getByLabel('Sell ALL').click()
  await expect(sell).toContainText('SELL 10 · −$140 loss')
  await expect(row).toContainText('−$14,000 loss')
  await close.click()
  await expect(page.locator('[data-sonner-toast]').last()).toContainText('−$14,000 loss (−140.0%)')
  await expect(close).toHaveCount(0)
  await expect(score).toHaveText('-$3,140')
  await expect(page.locator('#tutorial-debt span')).toHaveText('$4,000')
  await sell.click()
  await expect(score).toHaveText('-$3,140')
  const saved = await page.evaluate(key => JSON.parse(localStorage.getItem(key)!).market, key)
  expect(saved).toMatchObject({ cash: 860, creditCardDebt: 4000, leveragedPositions: [], holdings: { tesla: 0 } })
  expect(saved.tradeLog.slice(-2)).toMatchObject([
    { action: 'leverage_close', profitLoss: -14000 },
    { action: 'sell', profitLoss: -140 },
  ])
})

test('the market limit sizes orders across assets and survives a reload and a close', async ({ page }) => {
  await setup(page, true, 'pro')
  await page.getByRole('button', { name: 'PLAY', exact: true }).click()
  await page.getByRole('button', { name: 'Start game' }).click()
  await page.locator('#tutorial-next-day').waitFor()
  await page.evaluate(() => {
    const key = 'mh-active-run-v1:local-test'
    const run = JSON.parse(localStorage.getItem(key)!)
    Object.assign(run.market, { cash: 20_000_000_000, creditCardDebt: 0 })
    Object.assign(run.market.prices, { tesla: 100, gold: 2000 })
    localStorage.setItem(key, JSON.stringify(run))
  })
  const resume = async () => {
    await page.reload({ waitUntil: 'domcontentloaded' })
    await page.getByText('RESUME · DAY 1').click()
  }
  const ticket = page.locator('.play-trade')
  const tesla = page.locator('.arcade-tile').filter({ hasText: 'TESLA' })
  const gold = page.locator('.arcade-tile').filter({ hasText: 'GOLD' })
  await resume()
  await tesla.click()
  const buy = ticket.getByLabel('Buy quantity')
  await expect(buy).toHaveAttribute('max', '200000000')
  await ticket.getByRole('button', { name: '10×' }).click()
  await ticket.getByLabel('Buy MAX').click()
  await expect(buy).toHaveValue('300000000')
  await expect(ticket.locator('.trade-buy p')).toContainText('$30,000,000,000')
  for (const [width, height] of [[320, 568], [568, 320], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await expect(ticket.locator('.trade-buy .arcade-key')).toBeInViewport({ ratio: 1 })
    await expect(ticket.locator('.trade-sell .arcade-key')).toBeInViewport({ ratio: 1 })
  }
  await ticket.getByLabel('Buy 50%').click()
  await ticket.locator('.trade-buy .arcade-key').click()

  await resume()
  await gold.click()
  // The $15B margin purchase leaves $15B for new orders, including shorts.
  await expect(buy).toHaveAttribute('max', '750000000')
  await ticket.getByRole('button', { name: 'Short', exact: true }).click()
  await ticket.getByLabel('Short MAX').click()
  await expect(ticket.getByLabel('Short quantity')).toHaveValue('750000000')
  await ticket.locator('.trade-sell .arcade-key').click()
  await tesla.click()
  await expect(ticket.getByLabel('Buy MAX')).toBeDisabled()
  await ticket.getByRole('button', { name: 'Short', exact: true }).click()
  await expect(ticket.getByLabel('Short MAX')).toBeDisabled()
  await ticket.getByRole('button', { name: 'Close position' }).click()
  await expect(buy).toBeDisabled()
  await page.keyboard.press('Escape')
  await gold.click()
  await ticket.getByRole('button', { name: 'Cover', exact: true }).click()
  await expect(buy).toBeDisabled()
})
