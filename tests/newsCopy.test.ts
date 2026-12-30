import assert from 'node:assert/strict'
import test from 'node:test'
import { ALL_MINI_ARCS } from '../src/lib/game/composer'
import {
  CLOSING_BELL_DAYS, QUIET_BREATHERS, QUIET_OPENERS,
  SECTOR_COOLOFF_BEATS, SECTOR_REBOUND_BEATS,
} from '../src/lib/game/composer/fillers'
import { EVENTS, QUIET_NEWS } from '../src/lib/game/events'
import { EVENT_CHAINS } from '../src/lib/game/eventChains'
import { newsCopy, outcomeTitle } from '../src/lib/game/newsCopy'
import { SCHEDULED_EVENTS } from '../src/lib/game/scheduledEvents'
import { getScriptedGame } from '../src/lib/game/scriptedGames'
import { THEMED_SCENARIOS } from '../src/lib/game/scriptedGames/themedScenarios'
import { STORIES } from '../src/lib/game/stories'

test('opening games, scheduled releases and generated scenarios have short explanations', () => {
  const games = [...THEMED_SCENARIOS, ...[1, 2, 3].map(n => getScriptedGame(n)!)]
  const headlines = [
    ...games.flatMap(game => game.days.flatMap(day => day.news)),
    ...SCHEDULED_EVENTS.flatMap(event => [event.announcement, ...event.outcomes]),
    ...EVENTS, ...QUIET_NEWS, ...QUIET_OPENERS, ...QUIET_BREATHERS, ...CLOSING_BELL_DAYS,
    ...Object.values(SECTOR_COOLOFF_BEATS).flat(), ...Object.values(SECTOR_REBOUND_BEATS).flat(),
  ].map(item => item.headline)
  for (const arc of ALL_MINI_ARCS) {
    if (arc.day1Shock) headlines.push(arc.day1Shock.headline, arc.day1Shock.aftermath.headline)
    if (arc.setup) headlines.push(arc.setup.rumorHeadline)
    if (arc.setup?.escalationHeadline) headlines.push(arc.setup.escalationHeadline)
    for (const branch of [arc.favoriteBranch, arc.upsetBranch]) {
      if (branch) headlines.push(branch.resolutionHeadline)
      if (branch?.aftermath) headlines.push(branch.aftermath.headline)
      if (branch?.secondaryNews) headlines.push(branch.secondaryNews.headline)
    }
  }
  for (const headline of new Set(headlines)) {
    const { title, summary } = newsCopy({ headline, effects: {} })
    assert.match(title, /[a-z]/, headline)
    assert.doesNotMatch(title, /\d+BPS|\b(CPI|FOMC|FOMO|GDP|YOY|DOVISH|HAWKISH)\b/i)
    assert.match(summary, /[.?] .+\.$/, headline)
    assert.ok(summary.length <= 180, headline)
  }
})

test('rumors keep uncertainty and the original outcome keys', () => {
  const rumor = getScriptedGame(1)!.days[0].news.find(n => n.labelType === 'rumor')!
  const original = structuredClone(rumor)
  const { title, summary } = newsCopy(rumor)
  assert.match(title, /Bitcoin fund/)
  assert.match(summary, /could/)
  assert.deepEqual(rumor.forecast?.map(quote => outcomeTitle(quote.label)), ['Fund approved', 'Fund rejected'])
  assert.deepEqual(rumor, original)
  assert.match(newsCopy({ headline: 'Unlisted rumor', effects: {}, labelType: 'rumor', watch: 'OIL' }).summary, /uncertain.*OIL/)
})

test('player payments and startup results preserve amounts and explain who gets the money', () => {
  const income = newsCopy({ headline: 'PE RETURNS: +$1,250', effects: {} })
  assert.equal(income.title, 'Private equity income +$1,250')
  assert.match(income.summary, /your cash/)
  const baseHeadline = 'QUANTUM TACOS IPO - VALUED AT $2B'
  const result = newsCopy({ headline: baseHeadline + ' - YOU MADE $49,000!', baseHeadline, effects: {} })
  assert.match(result.title, /shares.*\$2B.*\$49,000/)
  assert.match(result.summary, /personal gain/)
})

test('offers and account updates are distinct from market movements', () => {
  const update = (headline: string) => newsCopy({ headline, effects: {}, labelType: 'breaking' })
  assert.match(update('🚀 EXAMPLE FILES FOR IPO').summary, /shares to the public/)
  assert.match(update('💀 EXAMPLE COLLAPSES - $50,000 LOST').summary, /daily income/)
  const sale = update('$YOURCOIN TO THE MOON: Your coin rose — +$78,000 profit')
  assert.match(sale.title, /profit of \$78,000/)
  assert.match(sale.summary, /cash balance/)
})

test('PE franchise income, presidential orders, story-arc prefixes, and chain/story updates format cleanly', () => {
  const starWars = newsCopy({ headline: 'STAR WARS FRANCHISE INCOME: +$650,000,000', effects: {} })
  assert.match(starWars.title, /\$650,000,000/)
  assert.doesNotMatch(starWars.title, /^[A-Z\s:$+0-9,]+$/)
  assert.match(starWars.summary, /your cash/i)

  const pres = newsCopy({
    headline: '🏛️ PRESIDENT PREPARING TO SIGN STRATEGIC BITCOIN RESERVE',
    effects: {},
    labelType: 'breaking',
  })
  assert.match(pres.title, /[a-z]/)
  assert.match(pres.title, /Strategic Bitcoin Reserve/i)
  assert.match(pres.summary, /[.?] .+\.$/)

  const baseHeadline = 'WHISPERS: K STREET LOBBYISTS SCHEDULING URGENT MEETINGS WITH SENATE ARMED SERVICES COMMITTEE'
  const peStoryArc = newsCopy({
    headline: `🕵️ ${baseHeadline}`,
    baseHeadline,
    effects: {},
    labelType: 'rumor',
  })
  assert.doesNotMatch(peStoryArc.title, /🕵️/)
  assert.match(peStoryArc.summary, /K Street sources report/)
  assert.ok(peStoryArc.analysis)

  const deepfake = EVENT_CHAINS.find(c => c.id === 'chain_deepfake_ceo')!
  assert.equal(deepfake.outcomes.length, 3)
  for (const outcome of deepfake.outcomes) {
    const copy = newsCopy({ headline: outcome.headline, effects: outcome.effects })
    assert.match(copy.title, /[a-z]/, outcome.headline)
    assert.match(copy.summary, /[.?] .+\.$/, outcome.headline)
  }

  const robotUnion = STORIES.find(s => s.id === 'story_robot_union')!
  const robotHeadlines = [
    robotUnion.stages[0].headline,
    robotUnion.stages[1].branches!.positive.headline,
    robotUnion.stages[1].branches!.negative.headline,
    robotUnion.stages[2].branches!.positive.headline,
    robotUnion.stages[2].branches!.negative.headline,
  ]
  for (const headline of robotHeadlines) {
    const copy = newsCopy({ headline, effects: {} })
    assert.match(copy.title, /[a-z]/, headline)
    assert.match(copy.summary, /[.?] .+\.$/, headline)
  }
})
