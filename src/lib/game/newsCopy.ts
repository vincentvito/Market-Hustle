import { ASSETS } from './assets'
import { NEWS_CONTENT } from './newsContent'
import { NEWS_EXPLANATIONS } from './newsExplanations'
import type { NewsItem } from './types'

// Keep the original outcome names for resolving forecasts and saved games.
const outcomeTitles: Record<string, string> = {
  'ETF approved': 'Fund approved',
  'ETF rejected': 'Fund rejected',
  'Delivery miss': 'Fewer cars than expected',
  'Dovish pivot': 'Hints at lower rates',
  'Hawkish stance': 'Rates stay high',
  'In line': 'As expected',
  'Contraction': 'Economy shrinks',
  'Earnings beat': 'Profits above forecast',
  'Earnings miss': 'Profits below forecast',
  'Curbs eased': 'Fewer restrictions',
  'Record EV share': 'Record share for electric cars',
  'Hard landing': 'Sharp slowdown',
  'Inventory draw': 'Less oil in storage',
  'Inventory build': 'More oil in storage',
  'Fed holds hawkish': 'Rates stay high',
  'CPI runs hot': 'Inflation runs high',
  'CPI cools': 'Inflation slows',
  'CPI cools sharply': 'Inflation slows sharply',
  'CPI shock spikes': 'Inflation jumps',
  'Inflation shock hot': 'Inflation jumps',
  'Healthcare CPI falls': 'Healthcare costs fall',
  'Stagflation shock': 'Prices rise as growth stalls',
  'OTC accumulation': 'Private purchases',
  'Whale buys': 'Big investor buys',
  'Whale sells': 'Big investor sells',
  'Whale dumps': 'Big investor sells',
  'Whale dumps hard': 'Big investor sells',
  'Dovish rate cut': 'Rates fall',
  'Hawkish Fed shakeout': 'US keeps rates high',
  'Fed cuts 50bps': 'US cuts rates by half a point',
  'Fed cuts 25bps': 'US cuts rates by a quarter point',
  'Fed hikes 25bps': 'US raises rates by a quarter point',
  'Emergency 75bps cut': 'Rates fall by three quarters of a point',
  'Emergency 50bps cut': 'Emergency half-point cut',
  'Shock 25bps hike': 'Surprise quarter-point rise',
  'Surprise 25bps hike': 'Surprise quarter-point rise',
  'Fed backstop': 'Central bank offers help',
  'Treasury backstop': 'Government protects savings',
  'Yen carry unwind': 'Traders sell to repay yen loans',
  'BOJ stays dovish': 'Japan keeps rates low',
  'Euro bank contagion': 'Bank troubles spread',
  'Stablecoin holds peg': 'Coin stays at $1',
  'RWA Act passes': 'Digital ownership law passes',
  'Altcoin ETF approved': 'Fund for smaller coins approved',
  'SEC approves ETF': 'Fund approved',
  'SEC rejects filing': 'Fund rejected',
  'SEC delays': 'Decision delayed',
  'G7 releases 200M bbl': '200 million barrels released',
  'SMR bill passes': 'Small reactors approved',
  'Hard-asset squeeze': 'Physical goods jump in price',
  'DOJ breakup lawsuit': 'US sues to split up firms',
  'DOJ breakup suit': 'US sues to split up firms',
  'FSD blamed': 'Driving software blamed',
  'Guidance miss': 'Weak sales forecast',
  'Nvidia crushes Q4': 'Nvidia beats forecasts',
  'Capex slashed': 'Spending cut',
  'Capex slashed sharply': 'Spending cut sharply',
  '$1T Capex approved': '$1 trillion budget approved',
  'Hyperscalers double down': 'Tech giants spend more',
  'Margin squeeze miss': 'Lower profits',
  'Emergency liquidity': 'Emergency cash offered',
}

export function outcomeTitle(label: string) {
  return Object.hasOwn(outcomeTitles, label) ? outcomeTitles[label] : label
}

const payments: Record<string, [string, string]> = {
  'PE RETURNS': ['Private equity income', 'Your stakes in private companies earned money today. The total has already been added to your cash.'],
  'RENTAL INCOME': ['Rent collected', 'Your properties earned rent today. The total from all your properties is already in your cash balance.'],
  'JET MAINTENANCE': ['Jet maintenance', 'Your jet costs money each day for crew and maintenance. Today’s cost has already come out of your cash.'],
  'YACHT UPKEEP': ['Yacht upkeep', 'Your yacht needs a crew and a place to dock. You pay this cost in cash every day you own it.'],
  'TEAM PAYROLL': ['Team salaries', 'Your basketball team pays players and staff each day. Today’s pay has already come out of your cash.'],
  'ART INSURANCE': ['Art insurance', 'Insuring your art collection costs money every day. Today’s bill has already come out of your cash.'],
  'F1 TEAM COSTS': ['Formula 1 team costs', 'You pay to run your racing team each day. Today’s cost has already come out of your cash.'],
  'GREENLAND ADMIN': ['Greenland expenses', 'Running Greenland costs money every day. Today’s bill has already come out of your cash.'],
  'STAR WARS FRANCHISE INCOME': ['Star Wars franchise income', 'Your movie franchise earned royalties today. The payout has already been added to your cash balance.'],
}

function fallbackSummary(item: NewsItem) {
  if (item.labelType === 'gossip') {
    if (item.headline.includes('LIQUIDATED')) {
      return 'This trader borrowed money to invest. When the loss got too large, the broker sold the investment automatically.'
    }
    if (item.headline.includes('NET WORTH')) {
      return 'Net worth is everything a player owns minus what they owe. This number belongs to another trader.'
    }
    return 'This is another trader’s result. It doesn’t change your balance or move today’s prices.'
  }
  if (item.headline.includes('WARNING: Low cash')) {
    return 'You may not have enough cash to cover tomorrow’s bills. Selling something today can free up cash before the next payment.'
  }
  if (item.headline.startsWith('💀 ') && item.headline.includes('COLLAPSES')) {
    return 'The business failed and your stake is now worthless. You’ve lost the money you paid for it and it won’t earn any more daily income.'
  }
  if (item.headline.startsWith('🚀 ') && /IPO|GO PUBLIC/.test(item.headline)) {
    return 'The company plans to sell shares to the public for the first time. This gives early investors like you a chance to sell their stake for cash.'
  }
  if (item.headline.startsWith('💰 ')) {
    return 'A buyer has offered to purchase your stake in a private company. Selling turns your investment into cash and ends its daily payments.'
  }
  if (item.forecast?.some(outcome => outcome.label === 'Profit')) {
    return 'This is a clue about a startup you backed. Its final result will tell you how much of your investment comes back.'
  }
  if (item.forecast || item.labelType === 'rumor' || item.labelType === 'scheduled') {
    const subject = item.watch ? `Prices could change for ${item.watch} as more details come out.` : 'Traders may react before the result is in.'
    return `The outcome is still uncertain. ${subject}`
  }
  const names = ASSETS.filter(asset => item.effects[asset.id]).map(asset => asset.name)
  if (names.length) {
    return `This story affects ${names.join(', ')}. Today’s price changes also reflect other news and trading.`
  }
  return 'This is a side story. It doesn’t directly change today’s market prices.'
}

export function newsCopy(item: NewsItem) {
  // Look up the exact event before stripping its label or reattaching a player's payout.
  const key = item.baseHeadline || item.headline
  const content = NEWS_CONTENT[key]
  const payment = item.headline.match(/^(.+): ([+-]\$[\d,]+)$/)
  if (payment && Object.hasOwn(payments, payment[1])) {
    const [title, summary] = payments[payment[1]]
    return { title: `${title} ${payment[2]}`, summary }
  }
  const coinProfit = item.headline.match(/^\$YOURCOIN TO THE MOON: .*?\+(\$[\d,]+) profit$/)
  if (coinProfit) return {
    title: `You sold your meme coin for a profit of ${coinProfit[1]}`,
    summary: 'You found buyers willing to pay more than you invested. The profit is already in your cash balance.',
  }
  const prepOrder = item.headline.match(/^🏛️ PRESIDENT PREPARING TO SIGN (.+)$/)
  if (prepOrder) {
    const name = prepOrder[1].toLowerCase().replace(/\b\w/g, c => c.toUpperCase())
    return {
      title: `President prepares to sign ${name}`,
      summary: 'The policy hasn’t taken effect yet. Prices are expected to react when it is signed tomorrow.',
    }
  }
  const signedOrder = item.headline.match(/^🏛️ PRESIDENT SIGNS (.+) INTO LAW$/)
  if (signedOrder) {
    const name = signedOrder[1].toLowerCase().replace(/\b\w/g, c => c.toUpperCase())
    return {
      title: `President signs ${name} into law`,
      summary: 'The executive order is now official. Markets are reacting to the new policy today.',
    }
  }
  if (item.headline.includes('HYPERINFLATION FEARS CRASH MARKETS')) {
    return {
      title: 'Inflation fears rattle markets after central bank misstep',
      summary: 'Traders worry rising prices will squeeze spending and profits. Stocks and risky bets reacted sharply today.',
    }
  }

  if (item.baseHeadline && item.headline.startsWith(key)) {
    const payout = item.headline.slice(key.length)
    if (/\bIPO\b/.test(key)) return {
      title: key.replace(/\bIPO(?: SUCCESS)?\b/, 'starts selling shares to the public') + payout,
      summary: 'The startup’s shares can now trade on a stock exchange. The company’s total value and your personal gain are different amounts.',
    }
    if (/\bSERIES [A-Z]\b/.test(key)) return {
      title: key.replace(/\bSERIES [A-Z]\b/, 'raises new funding') + payout,
      summary: 'New investors paid for a stake in the company. The amount raised goes to the startup, while your result depends on the share you bought.',
    }
  }
  const normalizedHeadline = item.headline.replace(/^🕵️\s*/, '')
  const title = content?.title && normalizedHeadline.startsWith(key)
    ? content.title + normalizedHeadline.slice(key.length)
    : normalizedHeadline.replace(/^(?:🎯|⚠️|📰)?\s*(?:BREAKING|DEVELOPING|JUST IN|NEWS|STUDY|REPORT|RUMOR):\s*/, '')
      .replace('JUST GOT LIQUIDATED. LOST', 'was forced to sell and lost')
  const summary = content?.summary ?? content?.blurb
    ?? (Object.hasOwn(NEWS_EXPLANATIONS, key) ? NEWS_EXPLANATIONS[key] : fallbackSummary(item))
  return { title, summary, analysis: content?.analysis }
}
