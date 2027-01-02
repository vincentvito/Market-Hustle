import { expect, test } from '@playwright/test'
import { useGame } from '@/hooks/useGame'
import { activeRunKey, readRun, saveRun } from '@/lib/game/activeRun'
import { resolveDivorce, resolveSEC } from '@/lib/game/encounters'
import { liquidationOptions } from '@/lib/game/liquidation'
import { getBalances, getDailyMarketBudget } from '@/lib/game/portfolio'
import { getScriptedGame } from '@/lib/game/scriptedGames'
import { ANGEL_STARTUPS } from '@/lib/game/startups'
import { maxAffordableTicks, tradeValue } from '@/lib/game/trades'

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
    cash: 34000, creditCardDebt: 50000, trustFundBalance: 1500,
    prices: { ...game().prices, btc: 40000, oil: 70, gold: 1980 },
    holdings: { btc: 0.125 },
    leveragedPositions: [
      { id: 'm', assetId: 'oil', qty: 10, entryPrice: 100, leverage: 5, debtAmount: 800, purchaseDay: 1 },
    ],
    shortPositions: [
      { id: 's', assetId: 'gold', qty: 2, entryPrice: 2000, cashReceived: 4000, openDay: 1, proceedsCredited: true },
    ],
    activeInvestments: [
      { startupId: 'test', startupName: 'Test', amount: 10000, investedDay: 1, resolvesDay: 5, hintShown: false, outcome: null },
    ],
    ownedLifestyle: [{ assetId: 'miami_condo', purchasePrice: 450000, purchaseDay: 1 }],
    lifestylePrices: { miami_condo: 460000 },
    ownedLuxury: ['private_jet'],
  })
  const portfolio = 5000 - 100 - 3960 + 10000 + 460000 + 15000000
  expect(game().getPortfolioValue()).toBe(portfolio)
  expect(game().getNetWorth()).toBe(portfolio + 34000 + 1500 - 50000)
})

test('recap opens for a short even when net worth is zero and stops once covered', () => {
  game().shortSell('oil', 1)
  useGame.setState({ showPortfolioBeforeAdvance: true })
  expect(game().getNetWorth()).toBe(0)
  expect(game().getPortfolioValue()).toBe(-game().prices.oil)
  game().triggerNextDay()
  expect(game().portfolioAdvancePending).toBe(true)
  game().setShowPortfolio(false)
  game().coverShort(game().shortPositions[0].id)
  expect(game().getPortfolioValue()).toBe(0)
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

test('one daily market limit covers regular buys, full margin exposure and shorts across assets', () => {
  useGame.setState({
    cash: 5_000_000_000, creditCardDebt: 0,
    prices: { ...game().prices, tesla: 100, oil: 50, gold: 2000, btc: 50000 },
  })
  expect(getDailyMarketBudget(game())).toEqual({ limit: 15_000_000_000, remaining: 15_000_000_000 })
  game().buy('tesla', 10_000_000)
  game().buyWithLeverage('oil', 260_000_000, 10)
  expect(getDailyMarketBudget(game()).remaining).toBe(1_000_000_000)
  game().shortSell('gold', 500_000.01)
  expect(game().shortPositions).toHaveLength(0)
  expect(game().activeErrorMessage).toContain('MARKET LIMIT')
  game().shortSell('gold', 500_000)
  expect(getDailyMarketBudget(game()).remaining).toBe(0)

  const cash = game().cash
  for (const order of [
    () => game().buy('btc', 0.001),
    () => game().buyWithLeverage('btc', 0.001, 10),
    () => game().shortSell('btc', 0.001),
  ]) {
    useGame.setState({ activeErrorMessage: null })
    order()
    expect(game().activeErrorMessage).toContain('MARKET LIMIT')
    expect(game().cash).toBe(cash)
    expect(game().tradeLog).toHaveLength(3)
  }

  game().coverShort(game().shortPositions[0].id)
  game().closeLeveragedPosition(game().leveragedPositions[0].id)
  game().sell('tesla', 10_000_000)
  expect(game().cash).toBe(5_000_000_000)
  expect(getDailyMarketBudget(game()).remaining).toBe(0)
  game().nextDay()
  expect(getDailyMarketBudget(game()).remaining).toBe(10_000_000_000 + game().getNetWorth())
})

test('borrowing does not inflate the limit and a negative balance retains the base allowance', () => {
  useGame.setState({ cash: 10, creditCardDebt: 20 })
  expect(getDailyMarketBudget(game()).limit).toBe(10_000_000_000)
  useGame.setState({ cash: 1_000_000_000, creditCardDebt: 0 })
  game().borrowCreditCardDebt(500_000_000)
  expect(game().cash).toBe(1_500_000_000)
  expect(getDailyMarketBudget(game()).limit).toBe(11_000_000_000)
})

test('the last cent is tradable, and company purchases do not use market capacity', () => {
  useGame.setState({
    cash: 1_000_000_000, creditCardDebt: 0, prices: { ...game().prices, gold: 1 },
    tradeLog: [
      { assetId: 'pe_smokeys_on_k', assetName: 'BBQ', action: 'buy_pe', category: 'private_equity', day: 1, totalValue: 500_000 },
      { assetId: 'oil', assetName: 'Oil', action: 'leverage_buy', category: 'stock', day: 1, totalValue: 10_999_999_999.99 },
    ],
  })
  expect(getDailyMarketBudget(game()).remaining).toBe(0.01)
  game().buy('gold', 0.02)
  expect(game().tradeLog).toHaveLength(2)
  game().buy('gold', 0.01)
  expect(game().holdings.gold).toBe(0.01)
  expect(getDailyMarketBudget(game()).remaining).toBe(0)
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

test('short proceeds fund leveraged longs while blocking chained shorts past collateral', () => {
  useGame.setState({ prices: { ...game().prices, oil: 50, btc: 50000 } })
  game().shortSell('oil', 1000)
  expect(game().cash).toBe(100_000)
  expect(game().getNetWorth()).toBe(0)
  expect(game().getPortfolioValue()).toBe(-50_000)
  expect(game().shortPositions[0].proceedsCredited).toBe(true)

  game().shortSell('oil', 1)
  expect(game().shortPositions).toHaveLength(1)
  expect(game().activeErrorMessage).toBe('NOT ENOUGH COLLATERAL FOR SHORT')

  game().buyWithLeverage('btc', 20, 10)
  expect(game().cash).toBe(0)
  expect(game().leveragedPositions).toHaveLength(1)
  expect(game().leveragedPositions[0].debtAmount).toBe(900_000)
  expect(game().getNetWorth()).toBe(0)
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

for (const [leverage, close, loss, percentage, equity] of [
  [2, 95, -5000, -10, 45000],
  [5, 85, -15000, -75, 5000],
  [10, 94, -6000, -60, 4000],
  [10, 90, -10000, -100, 0],
  [10, 86, -14000, -140, -4000],
  [10, 115, 15000, 150, 25000],
] as const) {
  test(`${leverage}× at $100 closing at $${close} reconciles profit, borrowing, equity and cash`, () => {
    useGame.setState({ prices: { ...game().prices, tesla: 100 } })
    game().buyWithLeverage('tesla', 1000, leverage)
    const position = game().leveragedPositions[0]
    expect(game().cash).toBe(50000 - 100000 / leverage)
    expect(game().getTotalDebt()).toBe(50000 + 100000 - 100000 / leverage)
    expect(game().getNetWorth()).toBe(0)
    useGame.setState({ prices: { ...game().prices, tesla: close } })
    expect(game().getPortfolioValue()).toBe(equity)
    expect(game().getNetWorth()).toBe(loss)
    game().closeLeveragedPosition(position.id)
    expect(game().cash).toBe(50000 + loss)
    expect(game().getNetWorth()).toBe(loss)
    expect(game().getTotalDebt()).toBe(50000)
    expect(game().tradeLog.at(-1)).toMatchObject({ action: 'leverage_close', profitLoss: loss, totalValue: close * 1000 })
    expect(game().activeSellToast?.profitLossPct).toBeCloseTo(percentage)
    expect(game().activeSellToast?.message).toContain(loss < 0 ? '−$' : '+$')
  })
}

test('a leveraged loss uses the down payment once and adds only the unpaid amount to card debt', () => {
  useGame.setState({ cash: 11000, prices: { ...game().prices, tesla: 100 } })
  game().buyWithLeverage('tesla', 1000, 10)
  useGame.setState({ prices: { ...game().prices, tesla: 86 } })
  const before = game().getNetWorth()
  const id = game().leveragedPositions[0].id
  game().closeLeveragedPosition(id)
  game().closeLeveragedPosition(id)
  expect(game().cash).toBe(0)
  expect(game().creditCardDebt).toBe(53000)
  expect(game().getNetWorth()).toBe(before)
  expect(game().activeSellToast?.message).toContain('−$14,000 loss (−140.0%)')
  expect(game().activeSellToast?.message).toContain('$3,000 added to card')
})

test('flat trades, including fractional and half-cent amounts, never change the score', () => {
  for (const [asset, price, qty] of [['tesla', 101.33, 1], ['coffee', 4.25, 1], ['btc', 43216.73, 0.021], ['gold', 1943.5, 0.01]] as const) {
    useGame.setState({ prices: { ...game().prices, [asset]: price } })
    for (const leverage of [1, 2, 5, 10] as const) {
      game().buyWithLeverage(asset, qty, leverage)
      expect(game().getNetWorth()).toBe(0)
      if (leverage === 1) game().sell(asset, qty)
      else game().closeLeveragedPosition(game().leveragedPositions[0].id)
      expect(game().cash).toBe(50000)
      expect(game().tradeLog.at(-1)?.profitLoss).toBe(0)
      expect(game().activeSellToast?.profitLossPct).toBe(0)
    }
    game().shortSell(asset, qty)
    expect(game().getNetWorth()).toBe(0)
    game().coverShort(game().shortPositions[0].id)
    expect(game().cash).toBe(50000)
    expect(game().getPortfolioValue()).toBe(0)
    expect(game().tradeLog.at(-1)?.profitLoss).toBe(0)
  }
})

test('partial sales, shorts and multiple loans on the same asset have independent returns', () => {
  useGame.setState({ prices: { ...game().prices, tesla: 100 } })
  game().buy('tesla', 10)
  game().buyWithLeverage('tesla', 1000, 10)
  game().shortSell('tesla', 10)
  useGame.setState({ prices: { ...game().prices, tesla: 80 } })
  game().buy('tesla', 10)
  game().buyWithLeverage('tesla', 100, 2)
  useGame.setState({ prices: { ...game().prices, tesla: 86 } })
  const before = game().getNetWorth()
  expect(before).toBe(-80 - 14000 + 140 + 600)
  game().sell('tesla', 1)
  expect(game().tradeLog.at(-1)?.profitLoss).toBe(-4)
  expect(game().getAvgCost('tesla')).toBe(90)
  game().closeLeveragedPosition(game().leveragedPositions[1].id)
  expect(game().tradeLog.at(-1)?.profitLoss).toBe(600)
  game().closeLeveragedPosition(game().leveragedPositions[0].id)
  expect(game().tradeLog.at(-1)?.profitLoss).toBe(-14000)
  game().coverShort(game().shortPositions[0].id)
  expect(game().tradeLog.at(-1)?.profitLoss).toBe(140)
  game().sell('tesla', 19)
  expect(game().getNetWorth()).toBe(before)
  expect(game().getPortfolioValue()).toBe(0)
})

test('zero free cash does not liquidate a position that still has positive equity', () => {
  useGame.setState({ prices: { ...game().prices, nasdaq: 100 }, creditCardDebt: 200000 })
  game().buyWithLeverage('nasdaq', 1000, 2)
  expect(game().cash).toBe(0)
  game().nextDay()
  expect(game().getPortfolioValue()).toBeGreaterThan(0)
  expect(game().getNetWorth()).toBeLessThan(0)
  expect(game().pendingGameOver).toBeNull()
})

test('an adverse short move is a signed loss in the close receipt, log and score', () => {
  useGame.setState({ prices: { ...game().prices, gold: 1900.05 } })
  game().shortSell('gold', 0.1)
  useGame.setState({ prices: { ...game().prices, gold: 2101.55 } })
  expect(game().getPortfolioValue()).toBe(-210.16)
  expect(game().getNetWorth()).toBe(-20.15)
  game().coverShort(game().shortPositions[0].id)
  expect(game().getNetWorth()).toBe(-20.15)
  expect(game().getPortfolioValue()).toBe(0)
  expect(game().tradeLog.at(-1)?.profitLoss).toBe(-20.15)
  expect(game().activeSellToast?.message).toContain('−$20.15 loss')
})

test('seizing all assets settles underwater loans and losing shorts before charging the fine', () => {
  useGame.setState({ cash: 12000, creditCardDebt: 0, prices: { ...game().prices, tesla: 100, oil: 100 } })
  game().buyWithLeverage('tesla', 1000, 10)
  game().shortSell('oil', 10)
  useGame.setState({ prices: { ...game().prices, tesla: 86, oil: 120 }, pendingEncounter: { type: 'sec' } })
  expect(game().getNetWorth()).toBe(-2200)
  game().confirmEncounterResult({ headline: 'Fine', liquidationRequired: 5000 }, 'sec')
  expect(game().getNetWorth()).toBe(-7200)
  expect(game().creditCardDebt).toBe(7200)
  expect(game().pendingGameOver?.netWorth).toBe(-7200)
})

test('liquidation pays only margin equity even when a selection is stale or submitted twice', () => {
  useGame.setState({ cash: 11000, creditCardDebt: 0, prices: { ...game().prices, tesla: 100 } })
  game().buyWithLeverage('tesla', 1000, 10)
  useGame.setState({
    prices: { ...game().prices, tesla: 94 },
    pendingEncounter: { type: 'sec', skipNextDayOnResolve: true },
  })
  game().confirmEncounterResult({ headline: 'Fine', liquidationRequired: 3500 }, 'sec')
  const selected = { type: 'leveraged' as const, id: game().leveragedPositions[0].id, currentValue: 94000, quantity: 1000 }
  game().confirmLiquidationSelection([selected, selected])
  expect(game().cash).toBe(1500)
  expect(game().leveragedPositions).toHaveLength(0)
  expect(game().getNetWorth()).toBe(1500)
})

test('repaying a card or depositing to trust cannot spend short collateral, while trading cash funds leveraged longs', () => {
  useGame.setState({ prices: { ...game().prices, tesla: 100 } })
  game().shortSell('tesla', 400)
  expect(game().cash).toBe(90000)
  game().setCreditCardDebt(0)
  expect(game().cash).toBe(80000)
  expect(game().creditCardDebt).toBe(40000)
  expect(game().getNetWorth()).toBe(0)
  game().setCreditCardDebt(0)
  expect(game().cash).toBe(80000)
  expect(game().creditCardDebt).toBe(40000)
  game().depositToTrust(1000)
  expect(game().trustFundBalance).toBe(0)
  game().shortSell('tesla', 1)
  expect(game().shortPositions).toHaveLength(1)
  game().buyWithLeverage('tesla', 100, 10)
  expect(game().leveragedPositions).toHaveLength(1)
  expect(game().cash).toBe(79000)
})

test('long/short pair trade blocks covering before closing longs and reconciles final profit', () => {
  useGame.setState({ prices: { ...game().prices, oil: 50, btc: 50000 } })
  game().shortSell('oil', 1000)
  game().buyWithLeverage('btc', 20, 10)
  useGame.setState({ prices: { ...game().prices, oil: 40, btc: 55000 } })
  expect(game().getNetWorth()).toBe(110_000)
  game().coverShort(game().shortPositions[0].id)
  expect(game().shortPositions).toHaveLength(1)
  expect(game().activeErrorMessage).toBe('SELL HOLDINGS TO RAISE CASH TO COVER')
  game().closeLeveragedPosition(game().leveragedPositions[0].id)
  expect(game().cash).toBe(200_000)
  game().coverShort(game().shortPositions[0].id)
  expect(game().cash).toBe(160_000)
  expect(game().getNetWorth()).toBe(110_000)
})

test('underwater short cover settles excess loss onto credit card instead of soft-locking', () => {
  useGame.setState({ prices: { ...game().prices, tesla: 100 } })
  game().shortSell('tesla', 500)
  expect(game().cash).toBe(100_000)
  useGame.setState({ prices: { ...game().prices, tesla: 250 } })
  expect(game().getNetWorth()).toBe(-75_000)
  game().coverShort(game().shortPositions[0].id)
  expect(game().shortPositions).toHaveLength(0)
  expect(game().cash).toBe(0)
  expect(game().creditCardDebt).toBe(75_000)
  expect(game().getNetWorth()).toBe(-75_000)
  expect(game().activeSellToast?.message).toContain('$25,000 added to card')
})

test('readRun migrates legacy uncredited short positions without changing net worth', () => {
  const storage = new Map<string, string>()
  const prevStorage = globalThis.localStorage
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
      removeItem: (key: string) => storage.delete(key),
    },
  })
  try {
    useGame.setState({
      cash: 50000,
      creditCardDebt: 50000,
      prices: { ...game().prices, tesla: 100 },
      shortPositions: [{ id: 'legacy-short', assetId: 'tesla', qty: 200, entryPrice: 100, cashReceived: 20000, openDay: 1 }],
    })
    const key = activeRunKey()
    saveRun(key, game())
    const loaded = readRun(key)!
    expect(loaded.market.cash).toBe(70000)
    expect(loaded.market.shortPositions[0].proceedsCredited).toBe(true)
    expect(getBalances(loaded.market).netWorth).toBe(0)
  } finally {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: prevStorage })
  }
})

test('BigInt trade sizing avoids 1-cent overflow above $100B', () => {
  const remaining = 117_883_689_651.44
  const price = 43123.47
  expect(tradeValue(2_733_631.817, price)).toBe(remaining)
  const ticks = maxAffordableTicks(remaining, remaining, price, 1000)
  const qty = ticks / 1000
  expect(qty).toBe(2_733_631.816)
  useGame.setState({
    cash: remaining,
    creditCardDebt: 0,
    activeErrorMessage: null,
    prices: { ...game().prices, btc: price },
  })
  game().buy('btc', 2_733_631.817)
  expect(game().holdings.btc).toBe(2_733_631.817)
  expect(game().activeErrorMessage).toBeNull()
})

test('offshore trust balance prevents false day-2 bankruptcy', () => {
  game().depositToTrust(50000)
  expect(game().cash).toBe(0)
  expect(game().trustFundBalance).toBe(50000)
  game().nextDay()
  expect(game().creditCardDebt).toBe(50875)
  expect(game().getNetWorth()).toBe(-875)
  expect(game().pendingGameOver).toBeNull()
})

test('voluntary liquidation values luxury assets at 80% resale', () => {
  useGame.setState({ ownedLuxury: ['private_jet'] })
  expect(liquidationOptions(game(), true).find(a => a.id === 'private_jet')?.currentValue).toBe(12_000_000)
  expect(liquidationOptions(game(), false).find(a => a.id === 'private_jet')?.currentValue).toBe(15_000_000)
})

test('selling to invest releases short collateral once and realizes the exact loss', () => {
  useGame.setState({ cash: 20000, creditCardDebt: 0, prices: { ...game().prices, tesla: 100 } })
  game().shortSell('tesla', 150)
  useGame.setState({ prices: { ...game().prices, tesla: 110 }, pendingStartupOffer: ANGEL_STARTUPS[0] })
  game().liquidateForStartup(10000)
  game().confirmLiquidationSelection([{ type: 'short', id: game().shortPositions[0].id, currentValue: 13500, quantity: 150 }])
  expect(game().cash).toBe(8500)
  expect(game().shortPositions).toHaveLength(0)
  expect(game().getNetWorth()).toBe(18500)
})

test('splitting a flat fractional order never manufactures a profit or a loss', () => {
  for (const [asset, price, tick] of [['gold', 1943.5, 0.01], ['btc', 43123.45, 0.001]] as const) {
    useGame.setState({ prices: { ...game().prices, [asset]: price } })
    for (let i = 0; i < 10; i++) {
      game().buy(asset, tick)
      expect(game().getNetWorth()).toBe(0)
    }
    for (const qty of [3 * tick, 2 * tick, 5 * tick]) {
      game().sell(asset, qty)
      expect(game().tradeLog.at(-1)?.profitLoss).toBe(0)
      expect(game().getNetWorth()).toBe(0)
    }
    expect(game().cash).toBe(50000)
  }
})

test('card interest rounds half cents once and stays separate from a margin loan', () => {
  useGame.setState({ creditCardDebt: 70, prices: { ...game().prices, tesla: 100 } })
  game().buyWithLeverage('tesla', 100, 10)
  game().nextDay()
  expect(game().creditCardDebt).toBe(71.23)
  expect(game().getTotalDebt()).toBe(9071.23)
  const before = game().getNetWorth()
  game().closeLeveragedPosition(game().leveragedPositions[0].id)
  expect(game().getNetWorth()).toBe(before)
})

test('old saves with fractional-cent loans close at their marked equity', () => {
  useGame.setState({
    prices: { ...game().prices, gold: 1903.55 },
    leveragedPositions: [{ id: 'legacy', assetId: 'gold', entryPrice: 2003.55, qty: 0.1, leverage: 5, purchaseDay: 1, debtAmount: 160.284 }],
  })
  const before = game().getNetWorth()
  expect(before).toBe(30.08)
  game().closeLeveragedPosition('legacy')
  expect(game().getNetWorth()).toBe(before)
  expect(game().tradeLog.at(-1)?.profitLoss).toBe(-10)
})
