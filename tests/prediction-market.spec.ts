import { expect, test } from '@playwright/test'
import { useGame } from '@/hooks/useGame'
import { EVENT_CHAINS } from '@/lib/game/eventChains'
import { marketForecast, marketSurprise, storyForecast } from '@/lib/game/predictionMarket'
import { SCHEDULED_EVENTS } from '@/lib/game/scheduledEvents'
import { getScriptedGame } from '@/lib/game/scriptedGames'
import { ANGEL_STARTUPS } from '@/lib/game/startups'
import { STORIES } from '@/lib/game/stories'
import type { MarketForecast } from '@/lib/game/types'

const game = useGame.getState

function checkMarket(forecast: MarketForecast | undefined, source: string) {
  expect(forecast, source).toBeDefined()
  const quotes = forecast!
  expect(quotes.length, source).toBeGreaterThan(1)
  expect(new Set(quotes.map(q => q.label)).size, source).toBe(quotes.length)
  expect(quotes.reduce((sum, q) => sum + q.percent, 0), source).toBeCloseTo(100)
  expect(quotes.every(q => q.label.trim() && q.percent > 0), source).toBe(true)
}

test('all generated markets and scripted rumors have complete odds', () => {
  for (const event of [...EVENT_CHAINS, ...SCHEDULED_EVENTS]) {
    checkMarket(marketForecast(event.outcomes), event.id)
  }
  for (const story of STORIES) checkMarket(storyForecast(story), story.id)
  for (const number of [1, 2, 3]) {
    const news = getScriptedGame(number)!.days.flatMap(day => day.news)
    for (const article of news) {
      if (article.labelType === 'rumor') checkMarket(article.forecast, article.headline)
      else expect(article.forecast).toBeUndefined()
    }
  }
})

test('sorting the quotes preserves selection order and only a beaten favorite is a surprise', () => {
  const outcomes = [
    { marketLabel: 'Hold', probability: 0.175 },
    { marketLabel: 'Cut', probability: 0.475 },
    { marketLabel: 'Hike', probability: 0.35 },
  ]
  const odds = marketForecast(outcomes)
  expect(outcomes[0].marketLabel).toBe('Hold')
  expect(marketSurprise(odds, 'Hold')).toEqual({
    favorite: { label: 'Cut', percent: 47.5 },
    actual: { label: 'Hold', percent: 17.5 },
  })
  expect(marketSurprise(odds, 'Cut')).toBeUndefined()
  expect(marketSurprise(odds, 'Unknown')).toBeUndefined()
  expect(marketSurprise(undefined, 'Hold')).toBeUndefined()
  const tied = marketForecast([
    { marketLabel: 'Cut', probability: 0.4 },
    { marketLabel: 'Hold', probability: 0.4 },
    { marketLabel: 'Hike', probability: 0.2 },
  ])
  expect(marketSurprise(tied, 'Hike')).toBeUndefined()
})

// Keep unrelated scripted headlines deterministic while injecting specific live events.
function start() {
  game().startGame(30, { skipLimits: true })
  useGame.setState({ activeScript: getScriptedGame(1) })
}

function withRoll(roll: number, run: () => void) {
  const random = Math.random
  try {
    Math.random = () => roll
    run()
  } finally {
    Math.random = random
  }
}

test('a calendar result and a chain quote their own forecasts across days', () => {
  start()
  const chain = EVENT_CHAINS.find(e => e.id === 'energy_opec')!
  const fed = SCHEDULED_EVENTS.find(e => e.id === 'sched_fomc')!
  const oilOdds = marketForecast(chain.outcomes)
  const fedOdds = marketForecast(fed.outcomes)
  useGame.setState({
    activeChains: [{
      chainId: chain.id, category: chain.category, startDay: 1, daysRemaining: 2,
      rumor: chain.rumor, forecast: oilOdds,
    }],
    activeScheduledEvent: {
      eventId: fed.id, category: fed.category, startDay: 1, resolved: false, forecast: fedOdds,
    },
  })
  withRoll(0.99, () => game().nextDay())
  expect(game().rumors[0].forecast).toEqual(oilOdds)
  expect(game().todayNews.find(n => n.headline === fed.outcomes[2].headline)?.surprise)
    .toEqual({ favorite: fedOdds[0], actual: fedOdds[1] })
  withRoll(0.99, () => game().nextDay())
  expect(game().todayNews.find(n => n.headline === chain.outcomes[1].headline)?.surprise)
    .toEqual({ favorite: oilOdds[0], actual: oilOdds[1] })
  expect(game().rumors).toHaveLength(0)
})

test('a branching story resolves against its opening forecast', () => {
  start()
  const story = STORIES.find(s => s.id === 'story_fed_rate')!
  const forecast = storyForecast(story)!
  useGame.setState({
    activeStories: [{ storyId: story.id, startDay: 1, lastAdvanceDay: 1, currentStage: 0, forecast }],
  })
  withRoll(0.25, () => game().nextDay())
  expect(game().todayNews.find(n => n.surprise)?.surprise).toEqual({ favorite: forecast[0], actual: forecast[1] })
})

test('startup odds include bonuses and an investment without a rumor has no surprise', () => {
  start()
  useGame.setState({ pendingStartupOffer: ANGEL_STARTUPS[0], ownedLuxury: ['private_jet'] })
  game().investInStartup(1000)
  const investment = game().activeInvestments[0]
  expect(investment.forecast?.map(q => q.percent)).toEqual([50, 50])
  useGame.setState({ activeInvestments: [{
    ...investment, resolvesDay: 2, hintShown: false, outcome: ANGEL_STARTUPS[0].outcomes[1],
    forecast: [{ label: 'Loss', percent: 60 }, { label: 'Profit', percent: 40 }],
  }] })
  game().nextDay()
  expect(game().todayNews.find(n => n.baseHeadline === ANGEL_STARTUPS[0].outcomes[1].headline))
    .toMatchObject({ surprise: undefined })
})

test('an insider tip first quotes odds on its public rumor and compares them at resolution', () => {
  start()
  useGame.setState({
    cash: 200000,
    ownedLifestyle: [{ assetId: 'pe_smokeys_on_k', purchasePrice: 100000, purchaseDay: 1 }],
  })
  withRoll(0.05, () => game().executePEAbility('insider_tip', 'pe_smokeys_on_k'))
  const arc = game().pendingStoryArc!
  game().nextDay()
  const rumor = game().todayNews.find(n => n.headline === arc.part2Headline)!
  expect(rumor.forecast?.map(q => q.percent)).toEqual([85, 15])
  expect(rumor.surprise).toBeUndefined()
  game().nextDay()
  expect(game().todayNews.find(n => n.headline === arc.part3Headline)?.surprise)
    .toEqual({ favorite: rumor.forecast![0], actual: rumor.forecast![1] })
})

test.describe('mobile news', () => {
  const url = process.env.MARKET_HUSTLE_URL
  test.skip(!url, 'Requires a running game server')
  test.use({ hasTouch: true })

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.addInitScript(() => {
      localStorage.setItem('mh-intro-seen', 'pixel-arcade-v1')
      localStorage.setItem('mh-tutorial-seen', '1')
    })
    await page.route('**/api/game/guest-start', route => route.fulfill({ json: { allowed: true, remaining: 2 } }))
    await page.route('**/api/game-plays', route => route.fulfill({ json: {} }))
    await page.goto(url!, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'arcade')
    await page.locator('.arcade-menu').getByRole('button', { name: 'PLAY', exact: true }).click()
  })

  test('headlines scroll inside the panel and a tap opens the reader', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 320, height: 540 })
    const panel = page.locator('#tutorial-news')
    const feed = panel.locator('.news-feed')
    const stories = feed.locator('.news-preview')
    const reader = page.getByRole('dialog', { name: 'News · Day 1' })
    await expect(stories).toHaveText([/Tech companies earn more/, /US regulators reconsider/, /Wall Street pays record bonuses/, /Rogan/])
    const sizes = await panel.locator('span').evaluateAll(rows => rows.map(row => getComputedStyle(row).fontSize))
    expect(new Set(sizes).size).toBe(1)
    await expect(stories.last()).not.toBeInViewport()
    await expect(panel.getByText('ALL NEWS (4)')).toBeInViewport()

    if (browserName === 'chromium') {
      // Playwright's touchscreen API supports taps only. Send a native swipe through Chromium.
      const session = await page.context().newCDPSession(page)
      const { x, y, width, height } = (await feed.boundingBox())!
      for (const fraction of [0.95, 0.65, 0.35, 0.05]) {
        await session.send('Input.dispatchTouchEvent', {
          type: fraction === 0.95 ? 'touchStart' : 'touchMove',
          touchPoints: [{ x: x + width / 2, y: y + height * fraction }],
        })
      }
      await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      await session.detach()
    } else {
      await stories.last().scrollIntoViewIfNeeded()
    }

    await expect(stories.last()).toBeInViewport()
    await expect(reader).toBeHidden()
    await stories.last().tap()
    await expect(reader.getByRole('listitem')).toHaveCount(4)
    await reader.getByRole('button', { name: /back to market/i }).tap()
    await expect(stories.last()).toBeInViewport()
    await page.locator('#tutorial-next-day').tap()
    await expect(feed).toContainText('US may approve')
    await expect(feed).toHaveJSProperty('scrollTop', 0)
  })

  test('odds stay inside details and repeat only for a surprise', async ({ page }) => {
    const panel = page.locator('#tutorial-news')
    const dialog = page.locator('dialog[open]').filter({ has: page.locator('.play-headline') })
    const headlines = ['US regulators reconsider', 'US may approve', 'US approves', 'Tesla’s delivery lots', 'Tesla delivers a record']
    for (const [index, headline] of headlines.entries()) {
      await expect(panel).toContainText(headline)
      await expect(panel).not.toContainText(/Prediction market|Market surprise|Crowd odds|\d+%/i)
      await panel.click()
      const reader = page.getByRole('dialog', { name: `News · Day ${index + 1}` })
      await expect(reader).toBeVisible()
      await expect(reader).not.toContainText(/Prediction market|Market surprise|Crowd odds/i)
      if (index === 0) {
        await expect(reader.getByRole('listitem')).toHaveCount(4)
        await expect(reader.getByRole('listitem')).toContainText(['Tech companies earn more', 'US regulators reconsider', 'Wall Street pays record bonuses', 'Rogan'])
      }
      const article = reader.getByRole('button', { name: new RegExp(headline) })
      const summary = await article.locator('.play-news-summary').innerText()
      if (index === 0) expect(summary).toContain('regular stock account')
      await article.click()
      await expect(dialog.getByText(summary, { exact: true })).toBeVisible()
      await expect(dialog.locator('.play-headline')).toContainText(headline)
      if (index < 2) await expect(dialog.locator('.play-forecast li')).toHaveText(['Fund approved62%', 'Fund rejected38%'])
      if (index === 2) await expect(dialog.locator('.play-forecast, .play-surprise')).toHaveCount(0)
      if (index === 3) await expect(dialog.locator('.play-forecast li')).toHaveText(['Fewer cars than expected61%', 'Record deliveries39%'])
      if (index === 4) await expect(dialog.locator('.play-surprise dd')).toHaveText(['Fewer cars than expected61%', 'Record deliveries39%'])
      await dialog.getByRole('button', { name: /back to news/i }).click()
      await expect(article).toBeFocused()
      await reader.getByRole('button', { name: /back to market/i }).click()
      await expect(reader).toBeHidden()
      await expect(panel).toBeFocused()
      if (index < headlines.length - 1) await page.locator('#tutorial-next-day').click()
    }
  })
})
