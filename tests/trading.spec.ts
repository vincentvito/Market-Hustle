import { expect, test } from '@playwright/test'
import { useGame } from '@/hooks/useGame'
import { resolveDivorce, resolveSEC } from '@/lib/game/encounters'
import { getScriptedGame } from '@/lib/game/scriptedGames'
import { ANGEL_STARTUPS } from '@/lib/game/startups'

const game = useGame.getState

test.beforeEach(() => {
  game().startGame(30, { skipLimits: true })
})

for (const [days, balance, outcome] of [
  [30, 0.01, 'win'],
  [45, 0, 'break_even'],
  [60, -0.01, 'in_debt'],
] as const) {
  test(`day ${days} closes at the displayed balance with outcome ${outcome}`, () => {
    useGame.setState({ day: days, gameDuration: days, cash: 50000 + balance })
    const prices = game().prices
    game().triggerNextDay()
    expect(game().day).toBe(days)
    expect(game().prices).toEqual(prices)
    expect(game().pendingScore).toMatchObject({
      finalNetWorth: balance,
      gameData: { outcome, daysSurvived: days },
    })
    const score = game().pendingScore
    game().triggerNextDay()
    expect(game().pendingScore).toBe(score)
  })
}

test('portfolio confirmation also closes without another price change', () => {
  game().buy('btc', 0.1)
  useGame.setState({ day: 30, showPortfolioBeforeAdvance: true })
  const balance = game().getNetWorth()
  game().triggerNextDay()
  expect(game().portfolioAdvancePending).toBe(true)
  game().confirmAdvance()
  expect(game().pendingScore?.finalNetWorth).toBe(balance)
  expect(game().day).toBe(30)
})

test('daily net worth starts at the last close, before encounters and interest', () => {
  expect(game().previousDayNetWorth).toBeNull()
  useGame.setState({ cash: 60000, pendingEncounter: { type: 'tax' } })
  game().confirmEncounterResult({ headline: 'Tax paid', cashChange: -1000 }, 'tax')
  expect(game().previousDayNetWorth).toBe(10000)
  expect(game().getNetWorth()).toBe(8125)
  game().buy('btc', 0.1)
  expect(game().previousDayNetWorth).toBe(10000)
  const close = game().getNetWorth()
  game().nextDay()
  expect(game().previousDayNetWorth).toBe(close)
  game().startGame(30, { skipLimits: true })
  expect(game().previousDayNetWorth).toBeNull()
})

test('portfolio includes net open positions and owned items, separate from cash, trust and card debt', () => {
  useGame.setState({
    cash: 30000, creditCardDebt: 50000, trustFundBalance: 1500,
    prices: { ...game().prices, btc: 40000, oil: 70, gold: 1980 },
    holdings: { btc: 0.125 },
    leveragedPositions: [
      { id: 'm', assetId: 'oil', qty: 10, entryPrice: 100, leverage: 5, debtAmount: 800, purchaseDay: 1 },
    ],
    shortPositions: [
      { id: 's', assetId: 'gold', qty: 2, entryPrice: 2000, cashReceived: 4000, openDay: 1 },
    ],
    activeInvestments: [
      { startupId: 'test', startupName: 'Test', amount: 10000, investedDay: 1, resolvesDay: 5, hintShown: false, outcome: null },
    ],
    ownedLifestyle: [{ assetId: 'miami_condo', purchasePrice: 450000, purchaseDay: 1 }],
    lifestylePrices: { miami_condo: 460000 },
    ownedLuxury: ['private_jet'],
  })
  const portfolio = 5000 - 100 + 40 + 10000 + 460000 + 15000000
  expect(game().getPortfolioValue()).toBe(portfolio)
  expect(game().getNetWorth()).toBe(portfolio + 30000 + 1500 - 50000)
})

test('recap opens for a short even when the portfolio value is zero and stops once covered', () => {
  game().shortSell('oil', 1)
  useGame.setState({ showPortfolioBeforeAdvance: true })
  expect(game().getPortfolioValue()).toBe(0)
  game().triggerNextDay()
  expect(game().portfolioAdvancePending).toBe(true)
  game().setShowPortfolio(false)
  game().coverShort(game().shortPositions[0].id)
  game().triggerNextDay()
  expect(game().showPortfolio).toBe(false)
  expect(game().day).toBe(2)
})

test('a series of fractional trades can be sold in full', () => {
  game().buy('btc', 0.071)
  game().buy('btc', 0.049)
  game().sell('btc', 0.02)
  expect(game().holdings.btc).toBe(0.1)
  game().sell('btc', 0.1)
  expect(game().holdings.btc).toBe(0)
  expect(game().costBasis.btc).toBeUndefined()
})

test('replaying news leaves the original market effects intact', () => {
  const script = structuredClone(getScriptedGame(1)!)
  useGame.setState({ activeScript: script })
  const original = structuredClone(script.days)
  for (let day = 1; day < 30; day++) game().nextDay()
  expect(script.days).toEqual(original)
})

test('settlements use only positive net worth outside the trust', () => {
  expect(resolveDivorce('settle', -5000).cashChange).toBe(0)
  expect(resolveDivorce('settle', 30000, 10000).liquidationRequired).toBe(10000)
  expect(resolveSEC('pay', 30000, 10000).liquidationRequired).toBe(4000)
})

test('the first startup can fail according to the offered odds', () => {
  useGame.setState({
    scriptedGameNumber: 1,
    pendingStartupOffer: {
      ...ANGEL_STARTUPS[0],
      outcomes: [
        { probability: 1, multiplier: 0, headline: 'Failed' },
        { probability: 0, multiplier: 2, headline: 'Acquired' },
      ],
    },
  })
  game().investInStartup(10000)
  expect(game().activeInvestments[0].outcome?.multiplier).toBe(0)
})

test('a player who has never traded skips the scripted SEC investigation', () => {
  const script = structuredClone(getScriptedGame(1)!)
  script.days[1].encounter = 'sec'
  useGame.setState({ activeScript: script, creditCardDebt: 0 })
  game().triggerNextDay()
  expect(game().pendingEncounter).toBeNull()
  expect(game().day).toBe(2)
})

test('mega yacht discounted PE cannot be flipped for same-day arbitrage', () => {
  useGame.setState({
    cash: 2_000_000_000,
    ownedLuxury: ['mega_yacht'],
    lifestylePrices: { pe_capitol_consulting: 1_000_000_000 },
  })
  const before = game().cash
  game().buyLifestyle('pe_capitol_consulting')
  expect(game().cash).toBe(before - 800_000_000)
  game().sellLifestyle('pe_capitol_consulting')
  expect(game().cash).toBe(before)
})

test('short collateral blocks double-spending while preserving zero portfolio value', () => {
  const oilPrice = game().prices.oil
  const maxQty = Math.floor(50_000 / oilPrice)
  game().shortSell('oil', maxQty)
  expect(game().getPortfolioValue()).toBe(0)
  const cashBefore = game().cash
  game().buy('btc', 0.1)
  expect(game().cash).toBe(cashBefore)
  expect(game().holdings.btc ?? 0).toBe(0)
  expect(game().activeErrorMessage).toBe('NOT ENOUGH CASH')
})

test('forced liquidation with funds locked in angel startup rolls shortfall into debt without soft-locking', () => {
  useGame.setState({
    cash: 2_000,
    creditCardDebt: 0,
    holdings: {},
    ownedLifestyle: [],
    ownedLuxury: [],
    leveragedPositions: [],
    shortPositions: [],
    activeInvestments: [
      {
        startupId: 'locked_angel',
        startupName: 'Locked Angel',
        amount: 50_000,
        investedDay: 1,
        resolvesDay: 10,
        hintShown: false,
        outcome: { probability: 1, multiplier: 2, headline: 'Exit' },
      },
    ],
    pendingEncounter: { type: 'sec' },
  })
  game().confirmEncounterResult({ headline: 'SEC Penalty', liquidationRequired: 15_000 }, 'sec')
  expect(game().pendingEncounter).toBeNull()
  expect(game().pendingLiquidation).toBeNull()
  expect(game().pendingGameOver).toBeNull()
  expect(game().cash).toBe(0)
  expect(game().creditCardDebt).toBeGreaterThanOrEqual(13_000)
  expect(game().activeInvestments).toHaveLength(1)
})
