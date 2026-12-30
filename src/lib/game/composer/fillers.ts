import type { PacingArchetype, ThemeId } from './types'

export interface SimpleNewsTemplate {
  headline: string
  effects: Record<string, number>
  labelType: 'news' | 'developing'
  flavor?: string
}

export const QUIET_OPENERS: readonly SimpleNewsTemplate[] = [
  {
    headline: 'QUIET MONDAY OPEN: TRADERS AWAIT BIG TECH & MACRO DATA',
    effects: { nasdaq: 0.02, gold: 0.01, uranium: 0.02 },
    labelType: 'news',
    flavor: 'SILICON VALLEY FOUNDERS REPLACING SLEEP WITH GPU CLUSTERS',
  },
  {
    headline: 'CALM SESSION AS COMMODITY DESKS MONITOR GLOBAL TALKS',
    effects: { gold: 0.02, lithium: 0.02, coffee: 0.01 },
    labelType: 'news',
    flavor: 'VOLUME AT 6-MONTH LOW — CALM BEFORE THE STORM',
  },
  {
    headline: 'VOLATILITY COMPRESSED AHEAD OF KEY EARNINGS & FED WEEK',
    effects: { nasdaq: 0.02, btc: 0.03, biotech: 0.02 },
    labelType: 'news',
    flavor: 'RETAIL TRADERS CHECKING CHARTS EVERY 11 SECONDS ANYWAY',
  },
  {
    headline: 'COSTCO GOLD BARS RESTOCKING QUIETLY IN THIN OPENING TRADE',
    effects: { gold: 0.03, oil: 0.01, emerging: 0.01 },
    labelType: 'news',
    flavor: 'GRANDMA STACKING 1-OZ BARS NEXT TO THE PAPER TOWELS',
  },
  {
    headline: 'SUPPLY CHECKS SHOW STEADY DEMAND IN SUBDUED OPENING SESSION',
    effects: { tesla: 0.03, lithium: 0.02, nasdaq: 0.01 },
    labelType: 'news',
    flavor: 'ANALYSTS WRITING "WAIT AND SEE" IN 40 DIFFERENT WAYS',
  },
  {
    headline: 'BIO & PHARMA DESKS QUIETLY POSITION AHEAD OF MEDICAL SUMMIT',
    effects: { biotech: 0.03, defense: 0.01, gold: 0.01 },
    labelType: 'news',
    flavor: 'BILLIONAIRES NOW MEASURING NET WORTH IN EXTRA DECADES',
  },
]

export const QUIET_BREATHERS: readonly SimpleNewsTemplate[] = [
  {
    headline: 'EERIE QUIET ON WALL STREET AS DESKS DIGEST RECENT SWINGS',
    effects: { gold: 0.02, nasdaq: -0.01, oil: 0.01 },
    labelType: 'news',
    flavor: 'NOBODY TRUSTS A FLAT CANDLE — CATCH YOUR BREATH',
  },
  {
    headline: 'MID-MONTH PLATEAU — VOLUME FALLS OFF A CLIFF BEFORE CATALYST',
    effects: { btc: 0.02, gold: 0.01, coffee: -0.02 },
    labelType: 'news',
    flavor: 'FLOOR TRADERS TAKING A TWO-HOUR LUNCH FOR ONCE',
  },
  {
    headline: 'CONSOLIDATION SESSION AS INSTITUTIONS REBALANCE PORTFOLIOS',
    effects: { defense: 0.02, emerging: 0.01, uranium: -0.01 },
    labelType: 'news',
    flavor: 'ALGO BOTS TRADING WITH THEMSELVES WHILE HUMANS NAP',
  },
  {
    headline: 'SIDEWAYS CHOP AS BOTH BULLS AND BEARS WAIT FOR NEXT HEADLINE',
    effects: { nasdaq: 0.01, tesla: -0.02, gold: 0.01 },
    labelType: 'news',
    flavor: 'THETA GANG ENJOYING THE ONLY BORING DAY ALL MONTH',
  },
]

export const SECTOR_REBOUND_BEATS: Record<string, readonly SimpleNewsTemplate[]> = {
  nasdaq: [
    {
      headline: 'BUY-THE-DIP CROWD FLOODS BACK INTO MEGA-CAP TECH & AI',
      effects: { nasdaq: 0.13, tesla: 0.06 },
      labelType: 'news',
    },
    {
      headline: 'SOVEREIGN FUNDS SCOOP UP DISCOUNTED CHIP & CLOUD LEADERS',
      effects: { nasdaq: 0.12, emerging: 0.06 },
      labelType: 'news',
    },
  ],
  biotech: [
    {
      headline: 'FDA FAST-TRACKS NEXT-GEN IMMUNOTHERAPY — BIOTECH BOUNCES',
      effects: { biotech: 0.14 },
      labelType: 'news',
    },
    {
      headline: 'AI DRUG-DISCOVERY STARTUP SIGNS $4B BIG-PHARMA LICENSING DEAL',
      effects: { biotech: 0.13, nasdaq: 0.04 },
      labelType: 'news',
    },
  ],
  defense: [
    {
      headline: 'PENTAGON AWARDS $18B AUTONOMOUS DRONE & RADAR CONTRACT',
      effects: { defense: 0.13, uranium: 0.04 },
      labelType: 'news',
    },
    {
      headline: 'DEFENSE CONTRACTORS SECURE ARCTIC & CYBER SECURITY BILL',
      effects: { defense: 0.12, gold: 0.03 },
      labelType: 'news',
    },
  ],
  emerging: [
    {
      headline: 'EMERGING MARKET CHIP PACKAGING & FACTORIES HIT 100% CAPACITY',
      effects: { emerging: 0.13, nasdaq: 0.04 },
      labelType: 'news',
    },
    {
      headline: 'ASIAN REOPENING BOOM LIFTS EMERGING EQUITIES & EXPORTERS',
      effects: { emerging: 0.12, oil: 0.04 },
      labelType: 'news',
    },
  ],
  oil: [
    {
      headline: 'GLOBAL TRAVEL & REFINERY DEMAND BOUNCE — CRUDE RECOVERS',
      effects: { oil: 0.13, defense: 0.03 },
      labelType: 'news',
    },
    {
      headline: 'US INVENTORIES DROP SHARPLY — ENERGY DESKS BID OIL HIGHER',
      effects: { oil: 0.12, gold: 0.03 },
      labelType: 'news',
    },
  ],
  uranium: [
    {
      headline: 'DATA CENTER OPERATORS SIGN 20-YEAR NUCLEAR POWER DEALS',
      effects: { uranium: 0.14, nasdaq: 0.03 },
      labelType: 'news',
    },
    {
      headline: 'UTILITIES RUSH TO LOCK IN URANIUM ENRICHMENT SUPPLY',
      effects: { uranium: 0.13, lithium: 0.04 },
      labelType: 'news',
    },
  ],
  lithium: [
    {
      headline: 'GRID-SCALE BATTERY STORAGE ORDERS DOUBLE — LITHIUM RALLIES',
      effects: { lithium: 0.14, tesla: 0.05 },
      labelType: 'news',
    },
    {
      headline: 'EV MAKERS POST RECORD BATTERY BACKLOG — MINERS SURGE',
      effects: { lithium: 0.13, emerging: 0.04 },
      labelType: 'news',
    },
  ],
  gold: [
    {
      headline: 'SAFE-HAVEN ROTATION LIFTS GOLD ON STEADY CENTRAL BANK BUYING',
      effects: { gold: 0.10, defense: 0.04 },
      labelType: 'news',
    },
    {
      headline: 'GLOBAL DEFICIT WORRIES PUSH BULLION HIGHER IN ACTIVE TRADE',
      effects: { gold: 0.11, btc: 0.04 },
      labelType: 'news',
    },
  ],
  coffee: [
    {
      headline: 'SHIPPING DELAYS OUT OF SANTOS PORT LIFT COFFEE FUTURES',
      effects: { coffee: 0.14 },
      labelType: 'news',
    },
    {
      headline: 'PREMIUM CAFE & WELLNESS BLEND CRAZE SPIKES ARABICA DEMAND',
      effects: { coffee: 0.13 },
      labelType: 'news',
    },
  ],
  btc: [
    {
      headline: 'ETF INFLOWS SURGE AS INSTITUTIONS BUY THE BTC DIP',
      effects: { btc: 0.13, altcoins: 0.14 },
      labelType: 'news',
    },
    {
      headline: 'CLEAN NUCLEAR BITCOIN MINERS EXPAND — BTC REBOUNDS',
      effects: { btc: 0.12, uranium: 0.05 },
      labelType: 'news',
    },
  ],
  altcoins: [
    {
      headline: 'ALTSEASON ROTATION: RETAIL CHASES AI & DEFI TOKENS HIGHER',
      effects: { altcoins: 0.16, btc: 0.06 },
      labelType: 'news',
    },
    {
      headline: 'ON-CHAIN ACTIVITY HITS RECORD — SMALL-CAP TOKENS RALLY',
      effects: { altcoins: 0.15, btc: 0.05 },
      labelType: 'news',
    },
  ],
  tesla: [
    {
      headline: 'TESLA BEATS QUARTERLY DELIVERIES — SHORT SELLERS SQUEEZED',
      effects: { tesla: 0.15, lithium: 0.07 },
      labelType: 'news',
    },
    {
      headline: 'OVER-THE-AIR AUTOPILOT UPDATE CLEARS AUDIT — TESLA JUMPS',
      effects: { tesla: 0.14, nasdaq: 0.04 },
      labelType: 'news',
    },
  ],
}

export const SECTOR_COOLOFF_BEATS: Record<string, readonly SimpleNewsTemplate[]> = {
  nasdaq: [
    {
      headline: 'PROFIT-TAKING COOLS MEGA-CAP TECH AFTER STEEP RUN',
      effects: { nasdaq: -0.10, gold: 0.04 },
      labelType: 'news',
    },
  ],
  biotech: [
    {
      headline: 'BIOTECH CONSOLIDATES ON BUY-THE-RUMOR PROFIT TAKING',
      effects: { biotech: -0.10 },
      labelType: 'news',
    },
  ],
  defense: [
    {
      headline: 'DEFENSE ETF DIPS AS RISK APPETITE ROTATES TO GROWTH',
      effects: { defense: -0.09 },
      labelType: 'news',
    },
  ],
  emerging: [
    {
      headline: 'STRONGER DOLLAR TRIGGERS BRIEF EMERGING MARKET PULLBACK',
      effects: { emerging: -0.09 },
      labelType: 'news',
    },
  ],
  oil: [
    {
      headline: 'US SHALE OUTPUT HITS RECORD — CRUDE PULLS BACK',
      effects: { oil: -0.11 },
      labelType: 'news',
    },
  ],
  uranium: [
    {
      headline: 'URANIUM COOLS ON SHORT-TERM COMMODITY PROFIT TAKING',
      effects: { uranium: -0.10 },
      labelType: 'news',
    },
  ],
  lithium: [
    {
      headline: 'LITHIUM DIPS ON NEW BATTERY RECYCLING REPORT',
      effects: { lithium: -0.10 },
      labelType: 'news',
    },
  ],
  gold: [
    {
      headline: 'GOLD TAKES A BREATHER AS CRISIS PREMIUM FADES',
      effects: { gold: -0.07 },
      labelType: 'news',
    },
  ],
  coffee: [
    {
      headline: 'COFFEE COOLS AS COLOMBIA & VIETNAM RAMP EXPORTS',
      effects: { coffee: -0.12 },
      labelType: 'news',
    },
  ],
  btc: [
    {
      headline: 'FUNDING RESET: LEVERAGE FLUSHES OUT OF BITCOIN',
      effects: { btc: -0.11, altcoins: -0.13 },
      labelType: 'news',
    },
  ],
  altcoins: [
    {
      headline: 'ALTCOIN PROFIT-TAKING HITS AS RETAIL ROTATES TO EQUITIES',
      effects: { altcoins: -0.14, btc: -0.05 },
      labelType: 'news',
    },
  ],
  tesla: [
    {
      headline: 'TESLA RECALL HEADLINE FOR SOFTWARE PATCH SPARKS DIP',
      effects: { tesla: -0.11, lithium: -0.05 },
      labelType: 'news',
    },
  ],
}

export const CLOSING_BELL_DAYS: readonly SimpleNewsTemplate[] = [
  {
    headline: 'CLOSING BELL: GLOBAL MARKETS FINISH WILD MONTH NEAR HIGHS',
    effects: { nasdaq: 0.05, emerging: 0.05, btc: 0.04, gold: 0.03 },
    labelType: 'news',
    flavor: 'CLOSING BELL — FAST HANDS CRUSHED DIAMOND HANDS THIS MONTH',
  },
  {
    headline: 'MONTH-END RECKONING — SAFE HAVENS & ROTATORS TAKE THE CROWN',
    effects: { gold: 0.05, defense: 0.04, nasdaq: -0.03 },
    labelType: 'news',
    flavor: 'CLOSING BELL — NOBODY RANG A BELL AT THE TOP',
  },
  {
    headline: 'CLOSING BELL: HARD ASSETS & REAL STUFF OUTPERFORM THE FIELD',
    effects: { gold: 0.05, uranium: 0.05, oil: 0.04, coffee: 0.04 },
    labelType: 'news',
    flavor: 'CLOSING BELL — REAL ASSETS WON THE 30-DAY SPRINT',
  },
  {
    headline: 'CLOSING BELL: TECH, POWER & DIGITAL ASSETS LEAD NEW CYCLE',
    effects: { nasdaq: 0.06, uranium: 0.05, btc: 0.05, tesla: 0.04 },
    labelType: 'news',
    flavor: 'SURVIVORS TOASTING TO VOLATILITY — WHAT A RIDE',
  },
  {
    headline: 'CLOSING BELL: VOLATILITY COOLS AS TRADERS LOCK IN LEADERBOARD',
    effects: { nasdaq: 0.04, biotech: 0.05, gold: 0.03 },
    labelType: 'news',
    flavor: 'THIRTY DAYS OF PURE ADRENALINE IN THE BOOKS',
  },
]

export const FLAVOR_POOL: readonly string[] = [
  'JIM CRAMER SAYS "THIS TIME IS DIFFERENT" — TRADERS NERVOUSLY LAUGH',
  '@WolfOfMiami99 JUST MADE $2.8M ON CALLS BEFORE LUNCH',
  '@MoonMan_la QUITS DAY JOB AFTER ONE GREEN CANDLE',
  'RETAIL TRADERS TATTOO "BUY THE DIP" ON THEIR FOREARMS',
  'YOUR UNCLE JUST TEXTED ASKING HOW TO BUY "THE BITCOINS"',
  'EVERY STARTUP IN SAN FRANCISCO ADDS ".AI" TO ITS NAME',
  'WALL STREET FLOOR ORDERING EMERGENCY ESPRESSO KEGS',
  'HEDGE FUND MANAGER SEEN CRYING IN LAMBO OUTSIDE GREENWICH',
  'TECH BRO PODCASTS REBRAND TO "VALUE INVESTING WEEKLY"',
  'DOOMSDAY PREPPERS QUIETLY RETURNING GENERATOR RECEIPTS',
  'COSTCO HOT DOG STILL $1.50 — LAST ANCHOR OF SANITY',
  'COMPLIANCE LAWYERS JUST BOUGHT SECOND YACHTS',
  'SMART MONEY BUYS WHILE RETAIL REFRESHES LIQUIDATION EMAILS',
  'MEMECOIN INFLUENCERS PIVOT BACK TO "REAL ESTATE COACHING"',
  'MEME TRADERS LEARNING STOP-LOSSES ACTUALLY EXIST',
  'ROGAN SAYS HE IS GOING ALL IN — 4 HOUR EPISODE DROPS',
  'POWELL STEPS TO THE MIC AND ERASES $400B IN FIVE MINUTES',
  'TREASURY LIGHTS ON PAST 3AM — PIZZA DELIVERIES SPIKE',
  'FINANCE BROS BACK TO 3-HOUR PODCASTS ON SOUND MONEY',
  'ZERO-PERCENT FINANCING IS BACK ON THE MENU',
  'GOLD BUGS EMERGING FROM THEIR BUNKERS SMILING',
  'SHORTS SWEATING THROUGH THEIR PATAGONIA VESTS',
  'ONE TWEET AWAY FROM A YACHT OR A MARGIN CALL',
  'ELON POSTS ONE EMOJI — ALGOS IMPLODE IN 0.3 SECONDS',
  'SOVEREIGN FUNDS SHOPPING WHILE RETAIL SCREAMS ON X',
  'INTERN ACCIDENTALLY BOUGHT $40M OF COFFEE FUTURES',
  'BEARS PACKING UP THEIR TENTS FOR THE SUMMER',
  'ROTATION NATION — NO SECTOR STAYS HOT FOREVER',
  'WALL STREET STRATEGISTS DELETING YESTERDAY\'S NOTE',
  'BIOTECH ANALYSTS SUDDENLY FAMOUS ON TIKTOK',
  'MINING RIGS RUNNING CLEANER THAN SILICON VALLEY CAFES',
  'PORTFOLIO MANAGERS REBALANCING BEFORE MONTH-END',
  'PREDICTION MARKETS OUTPERFORMING 400-PAGE BANK REPORTS',
  'TRADERS CALLING THEIR MOM TO EXPLAIN "GAMMA SQUEEZE"',
  'GARAGE DEVELOPERS RUNNING FRONTIER MODELS ON TWO LAPTOPS',
  'PENTAGON BRIEFING ROOM OUT OF BLACK COFFEE',
  'NEWSPAPERS RUNNING OUT OF BIG ENOUGH RED FONT',
  'CRYPTO TWITTER BACK TO CALLING FOR $500K BTC BY FRIDAY',
  'ANALYSTS ARGUING WHETHER GPUS COUNT AS INFLATION',
  'CARGO CAPTAINS CHECKING BLOOMBERG BEFORE THE RADAR',
  'UTILITY CEOS BEGGING FOR REACTORS LIKE KIDS AT CHRISTMAS',
  'HOTEL BARS IN GENEVA CHARGING $48 FOR SPARKLING WATER',
  'ENERGY TRADERS REFUSING TO RETIRE EARLY',
  'TAKE PROFITS OR THE MARKET TAKES THEM FOR YOU',
  'OVER-LEVERAGED TRADERS DISCOVERING FUNDING RATES',
  'EVERY DATA CENTER NOW HAS AN INDUSTRIAL ESPRESSO BAR',
  'PHARMA PRODUCTION LINES RUNNING 24/7/365',
  'BOOMERS LEARNING ABOUT GAS FEES IN REAL TIME',
  'NEVER BET 100% ON ONE SHIPPING LANE',
  'ALGO BOTS APOLOGIZING TO HUMAN INTERNS',
  'WALL STREET DISCOVERING THE WORD "STAGFLATION"',
  'COMMODITY BROKERS POPPING BOTTLES AT 9AM IN HOUSTON',
  'TESLA SHOWROOMS PACKED LIKE AN IPHONE LAUNCH',
  'EVEN YOUR BARISTA IS SHORTING LONG BONDS TODAY',
  'SHARP TRADERS RINGING THE REGISTER QUIETLY',
  'BROKERAGE SERVERS MELTING UNDER OPTIONS VOLUME',
  'BILLIONAIRE BUYS A BODEGA JUST TO HEDGE COFFEE',
  'EVERY PODCAST SPONSOR SWITCHED TO TELEHEALTH',
  'QUANT FUNDS BLAMING "SUNSPOTS" FOR TODAY\'S LOSS',
  'BANKERS Googling "HOW TO READ A MARITIME MAP"'.toUpperCase(),
  'DIAMOND HANDS MEETING MARGIN CALLS AT NOON',
  'SEC INTERNS REFRESHING X ON COMPANY TIME',
  'ONLY 30 DAYS — BLINK AND YOU MISS THE ROTATION',
  'HEDGE FUND CHRISTMAS BONUSES JUST GOT HALVED',
  'REAL ASSETS HAVING THEIR MAIN CHARACTER MOMENT',
  'WALL STREET: "SPEND FIRST, PROFITABILITY IN 2032"',
  'IF YOU BLINKED, YOU MISSED A 14% SWING',
  'TRAVELERS PAYING $8 FOR AIRPORT ESPRESSOS HAPPILY',
  'BIGGEST SQUEEZE SINCE YOUR UNCLE\'S 2021 STORY',
  'VOLATILITY IS BACK — SLEEP IS OPTIONAL',
  'CASH IS KING FOR EXACTLY 48 HOURS',
  'RISK MANAGERS FINALLY GETTING INVITED TO LUNCH',
]

const THEME_LABELS: Record<ThemeId, string> = {
  ai_tech: 'AI Bubble',
  crypto: 'Crypto Wave',
  energy_oil: 'Energy Shock',
  geopolitics: 'Resource War',
  tariffs_trade: 'Tariff Whiplash',
  biotech: 'Longevity Boom',
  banks_macro: 'Bank Stress',
  commodities: 'Hard Assets',
}

const ARCHETYPE_SUFFIX: Record<PacingArchetype, string> = {
  day1_ambush: 'Ambush',
  slow_burn_rugpull: 'Reckoning',
  double_crisis_comeback: 'Comeback',
  early_boom_buzzer_beater: 'Showdown',
  whiplash_chop: 'Whiplash',
}

export function buildComposedTitle(
  primary: ThemeId,
  secondary: ThemeId,
  archetype: PacingArchetype
): string {
  return `${THEME_LABELS[primary]} × ${THEME_LABELS[secondary]}: ${ARCHETYPE_SUFFIX[archetype]}`
}
