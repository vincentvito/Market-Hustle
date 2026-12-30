import { scriptedMarket } from '../predictionMarket'
import type { ScriptedDay } from './types'

export interface ThemedScenarioDefinition {
  id: string
  title: string
  description: string
  duration: 30
  days: ScriptedDay[]
  initialPrices?: Record<string, number>
}

// ============================================================================
// 1. THE AI BUBBLE
// ============================================================================
const aiNuclear = scriptedMarket('50 reactors approved', 64, 'Bill fails')
const aiRobotaxi = scriptedMarket('Robotaxi delayed', 38, 'Fleet launches') // Surprise
const aiCpi = scriptedMarket('CPI runs hot', 42, 'Inflation cools') // Surprise
const aiDoj = scriptedMarket('DOJ breakup suit', 58, 'Minor fine')
const aiFed = scriptedMarket('Emergency 50bps cut', 61, 'Fed holds steady')
const aiBubblePop = scriptedMarket('Accounting scandal hits', 37, 'Audit cleared') // Late rugpull surprise

const THE_AI_BUBBLE: ThemedScenarioDefinition = {
  id: 'the_ai_bubble',
  title: 'The AI Bubble',
  description:
    'GPU mania, nuclear power deals, and robotaxi hype push tech into overdrive before a DOJ antitrust bombshell and Fed showdown test who rotated in time.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'HYPERSCALERS HINT AT STEADY DATA CENTER SPENDING IN QUIET SESSION',
          effects: { nasdaq: 0.03, uranium: 0.02, tesla: 0.02 },
          labelType: 'news',
        },
        {
          headline: 'TRADERS WAIT ON SIDELINES AHEAD OF BIG TECH EARNINGS WEEK',
          effects: { gold: 0.01 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SILICON VALLEY FOUNDERS REPLACING SLEEP WITH GPU CLUSTERS',
    },
    {
      day: 2,
      news: [
        {
          headline: 'SUPPLY CHECKS SHOW STEADY DEMAND FOR NEXT-GEN AI CHIPS',
          effects: { nasdaq: 0.03, lithium: 0.02 },
          labelType: 'news',
        },
        {
          headline: 'CRYPTO MINERS QUIETLY EXPLORE AI COMPUTE HOSTING DEALS',
          effects: { btc: 0.03, altcoins: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ROGAN SAYS HE IS GOING ALL IN ON TECH — 4 HOUR EPISODE',
    },
    {
      day: 3,
      news: [
        {
          headline: 'NVIDIA EARNINGS OBLITERATE ESTIMATES — AI BOOM ACCELERATES',
          effects: { nasdaq: 0.16, tesla: 0.10, btc: 0.07, lithium: 0.06, gold: -0.04 },
          labelType: 'breaking',
        },
        {
          headline: 'POWER GRID OPERATORS WARN AI DATA CENTERS STRAINING ELECTRICITY SUPPLY',
          effects: { uranium: 0.09, oil: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: '@WolfOfMiami99 JUST MADE $2.8M ON NASDAQ CALLS IN ONE SESSION',
    },
    {
      day: 4,
      news: [
        {
          headline: 'AI TOKENS EXPLODE AS RETAIL CHASES COMPUTE NARRATIVE',
          effects: { altcoins: 0.18, btc: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'ENERGY MINISTERS CALL LATE VOTE ON NUCLEAR REACTORS FOR DATA CENTERS',
          effects: { uranium: 0.04 },
          labelType: 'rumor',
          forecast: aiNuclear.forecast,
          watch: 'URANIUM / OIL',
        },
      ],
      flavorHeadline: 'EVERY STARTUP IN SAN FRANCISCO ADDS ".AI" TO ITS NAME OVERNIGHT',
    },
    {
      day: 5,
      news: [
        {
          headline: 'BIG TECH SIGNS SECRET POWER PURCHASE MOUS WITH NUCLEAR OPERATORS',
          effects: { uranium: 0.06, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: aiNuclear.forecast,
        },
        {
          headline: 'BIOTECH LABS CLAIM AI MODEL CUT DRUG DISCOVERY TIME IN HALF',
          effects: { biotech: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JIM CRAMER SAYS "THIS TIME IS DIFFERENT" — TRADERS NERVOUSLY LAUGH',
    },
    {
      day: 6,
      news: [
        {
          headline: 'NUCLEAR RENAISSANCE: 50 NEW REACTORS APPROVED FOR AI POWER GRID',
          effects: { uranium: 0.22, defense: 0.06, oil: -0.05 },
          labelType: 'breaking',
          surprise: aiNuclear.surprise,
        },
        {
          headline: 'EMERGING MARKET CHIP PACKAGING PLANTS RUN AT 100% CAPACITY',
          effects: { emerging: 0.09, nasdaq: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'URANIUM BROS CHANGING THEIR BIO TO "NUCLEAR MAXIMALIST"',
    },
    {
      day: 7,
      news: [
        {
          headline: 'ELON TEASES FULL AUTONOMOUS ROBOTAXI UNVEIL IN 48 HOURS',
          effects: { tesla: 0.06, lithium: 0.04 },
          labelType: 'rumor',
          forecast: aiRobotaxi.forecast,
          watch: 'TESLA / LITHIUM',
        },
        {
          headline: 'BRAZIL COFFEE BELT HIT BY UNSEASONAL FROST — SUPPLY TIGHTENS',
          effects: { coffee: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ELON MUSK CLAIMS GDP WILL GROW 100X THANKS TO HUMANOID ROBOTS',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 8,
      news: [
        {
          headline: 'TESLA DELIVERY LOTS REPORTEDLY PACKED WITH PROTOTYPE ROBOTAXIS',
          effects: { tesla: 0.05 },
          labelType: 'rumor',
          forecast: aiRobotaxi.forecast,
        },
        {
          headline: 'PENTAGON AWARDS $18B AUTONOMOUS DRONE AI CONTRACT',
          effects: { defense: 0.13, nasdaq: 0.03 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CYBERTRUCK SPOTTED DOUBLE-PARKED OUTSIDE EVERY VC OFFICE ON SAND HILL ROAD',
    },
    {
      day: 9,
      news: [
        {
          headline: 'ROBOTAXI DEMO STALLS ON LIVE STAGE — REGULATORS DEMAND SAFETY AUDIT',
          effects: { tesla: -0.22, lithium: -0.10, nasdaq: -0.05 },
          labelType: 'breaking',
          surprise: aiRobotaxi.surprise,
        },
        {
          headline: 'GOLD CATCHES SAFE-HAVEN BID AS TECH VOLATILITY SPIKES',
          effects: { gold: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TESLA BULLS INSIST THE STALLED CAR WAS "JUST THINKING DEEPLY"',
    },
    {
      day: 10,
      news: [
        {
          headline: 'BUY-THE-DIP CROWD FLOODS BACK INTO MEGA-CAP TECH',
          effects: { nasdaq: 0.07, tesla: 0.06, btc: 0.05 },
          labelType: 'news',
        },
        {
          headline: 'OPEC WARNS SURGING ELECTRICITY DEMAND STILL NEEDS FOSSIL BACKUP',
          effects: { oil: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'RETAIL TRADERS TATTOO "BUY THE DIP" ON THEIR FOREARMS',
    },
    {
      day: 11,
      news: [
        {
          headline: 'WHISPERS ON TRADING DESKS AHEAD OF TOMORROW\'S CPI INFLATION PRINT',
          effects: { nasdaq: -0.02, gold: 0.02 },
          labelType: 'rumor',
          forecast: aiCpi.forecast,
          watch: 'NASDAQ / GOLD / BTC',
        },
        {
          headline: 'AI HEALTHCARE STARTUP SECURES FAST-TRACK FDA REVIEW',
          effects: { biotech: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET ANALYSTS ARGUE OVER WHETHER GPUS COUNT AS INFLATION',
    },
    {
      day: 12,
      news: [
        {
          headline: 'INFLATION SHOCK: CPI SURGES ON DATA CENTER ENERGY COSTS',
          effects: { nasdaq: -0.13, btc: -0.12, altcoins: -0.16, gold: 0.10, oil: 0.08 },
          labelType: 'breaking',
          surprise: aiCpi.surprise,
        },
        {
          headline: 'FED CHAIR POWELL WARNS RATE CUTS ARE OFF THE TABLE FOR NOW',
          effects: { emerging: -0.08, tesla: -0.07 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'POWELL STEPS TO THE MIC AND ERASES $400B IN FIVE MINUTES',
    },
    {
      day: 13,
      news: [
        {
          headline: 'COMMODITIES RALLY AS TRADERS HEDGE AGAINST STICKY INFLATION',
          effects: { gold: 0.08, oil: 0.09, coffee: 0.08, uranium: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'SHORT SELLERS PUBLISH REPORT QUESTIONING AI CLOUD ACCOUNTING',
          effects: { nasdaq: -0.07, tesla: -0.05 },
          labelType: 'rumor',
        },
      ],
      flavorHeadline: 'GOLD BUGS FINALLY EMERGE FROM THEIR BUNKERS SMILING',
      encounter: 'sec',
    },
    {
      day: 14,
      news: [
        {
          headline: 'WHISTLEBLOWER HANDS INTERNAL AI GPU ACCOUNTING MEMOS TO DOJ',
          effects: { nasdaq: -0.05, btc: -0.04 },
          labelType: 'rumor',
          forecast: aiDoj.forecast,
          watch: 'NASDAQ / TESLA / GOLD',
        },
        {
          headline: 'LITHIUM MINERS POST RECORD PROFITS ON GRID BATTERY STORAGE ORDERS',
          effects: { lithium: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TECH CEOS SUDDENLY DELETING OLD PODCAST CLIPS',
    },
    {
      day: 15,
      news: [
        {
          headline: 'CONGRESS SUMMONS BIG TECH CEOS FOR EMERGENCY AI MONOPOLY HEARING',
          effects: { nasdaq: -0.06, tesla: -0.04 },
          labelType: 'rumor',
          forecast: aiDoj.forecast,
        },
        {
          headline: 'DEFENSE CONTRACTORS SECURE SOVEREIGN AI CLOUD DEALS',
          effects: { defense: 0.10, gold: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SENATORS ASK TECH CEOS IF "THE AI LIVES INSIDE THE WIFI"',
    },
    {
      day: 16,
      news: [
        {
          headline: 'DOJ LAUNCHES HISTORIC AI ANTITRUST BREAKUP LAWSUIT — TECH PLUNGES',
          effects: { nasdaq: -0.22, tesla: -0.15, btc: -0.11, altcoins: -0.16, gold: 0.12 },
          labelType: 'breaking',
          surprise: aiDoj.surprise,
        },
        {
          headline: 'MARGIN CALLS CASCADE THROUGH LEVERAGED TECH FUNDS',
          effects: { emerging: -0.08, uranium: -0.08 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'HEDGE FUND MANAGER SEEN CRYING IN LAMBO OUTSIDE GREENWICH',
    },
    {
      day: 17,
      news: [
        {
          headline: 'REGIONAL BANK EXPOSED TO AI DATA CENTER LOANS HALTS TRADING',
          effects: { nasdaq: -0.08, gold: 0.09, btc: 0.06 },
          labelType: 'developing',
        },
        {
          headline: 'COFFEE FUTURES COOL AS BRAZIL WEATHER TURNS MILD',
          effects: { coffee: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TECH BRO PODCASTS QUIETLY REBRAND TO "VALUE INVESTING WEEKLY"',
    },
    {
      day: 18,
      news: [
        {
          headline: 'SOVEREIGN WEALTH FUNDS SCOOP UP DISCOUNTED CHIP AND NUCLEAR STOCKS',
          effects: { nasdaq: 0.09, uranium: 0.10, emerging: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH SHINES AS DEFENSIVE GROWTH HAVEN DURING TECH SELLOFF',
          effects: { biotech: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SMART MONEY BUYS WHILE RETAIL IS STILL REFRESHING LIQUIDATION EMAILS',
    },
    {
      day: 19,
      news: [
        {
          headline: 'CRYPTO WHALE MOVES 40,000 BTC OFF EXCHANGES — ACCUMULATION SIGNAL',
          effects: { btc: 0.12, altcoins: 0.15 },
          labelType: 'news',
        },
        {
          headline: 'OPEC AGREES TO MODEST PRODUCTION HIKE TO EASE ENERGY COSTS',
          effects: { oil: -0.12, nasdaq: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRYPTO TWITTER BACK TO CALLING FOR $500K BTC BY FRIDAY',
    },
    {
      day: 20,
      news: [
        {
          headline: 'TESLA CLEARS AUTOPILOT SAFETY AUDIT WITH OVER-THE-AIR UPDATE',
          effects: { tesla: 0.18, lithium: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'FED CALLS UNSCHEDULED POLICY MEETING AS CREDIT MARKETS TIGHTEN',
          effects: { gold: 0.04, nasdaq: 0.02 },
          labelType: 'rumor',
          forecast: aiFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
      ],
      flavorHeadline: 'ELON POSTS ONE ROCKET EMOJI — STOCK ADDS $90 BILLION',
    },
    {
      day: 21,
      news: [
        {
          headline: 'BOND TRADERS PRICE IN EMERGENCY FED RATE CUT BEFORE WEEKEND',
          effects: { nasdaq: 0.05, btc: 0.06 },
          labelType: 'rumor',
          forecast: aiFed.forecast,
        },
        {
          headline: 'DEFENSE BUDGET PASSES WITH RECORD CYBER-AI ALLOCATION',
          effects: { defense: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET TRADING FLOORS ORDERING EMERGENCY ESPRESSO KEGS',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 22,
      news: [
        {
          headline: 'FED DELIVERS EMERGENCY 50BPS RATE CUT — RISK ASSETS RIP',
          effects: { nasdaq: 0.18, btc: 0.16, altcoins: 0.22, tesla: 0.14, emerging: 0.10 },
          labelType: 'breaking',
          surprise: aiFed.surprise,
        },
        {
          headline: 'SAFE-HAVEN GOLD PULLS BACK AS RISK APPETITE ROARS BACK',
          effects: { gold: -0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BEARS CHECKING IF MCDONALDS IS STILL HIRING SHIFT MANAGERS',
    },
    {
      day: 23,
      news: [
        {
          headline: 'OPEN-SOURCE AI BREAKTHROUGH SLASHES TRAINING COSTS BY 80%',
          effects: { nasdaq: 0.10, emerging: 0.11, biotech: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'URANIUM PULLS BACK ON LOWER DATA CENTER POWER FORECASTS',
          effects: { uranium: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GARAGE DEVELOPERS RUNNING FRONTIER MODELS ON TWO GAMING LAPTOPS',
    },
    {
      day: 24,
      news: [
        {
          headline: 'DOJ AGREES TO SETTLEMENT FRAMEWORK — NO FORCED TECH BREAKUPS',
          effects: { nasdaq: 0.13, tesla: 0.09 },
          labelType: 'breaking',
        },
        {
          headline: 'LITHIUM SURGES ON GLOBAL HUMANOID ROBOT BATTERY ORDERS',
          effects: { lithium: 0.14, oil: -0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TECH LOBBYISTS CELEBRATE WITH $14,000 BOTTLES OF CHAMPAGNE',
    },
    {
      day: 25,
      news: [
        {
          headline: 'FDA APPROVES FIRST AI-DESIGNED CANCER THERAPY',
          effects: { biotech: 0.18, nasdaq: 0.05 },
          labelType: 'breaking',
        },
        {
          headline: 'OIL REBOUNDS ON SURGING INDUSTRIAL LOGISTICS DEMAND',
          effects: { oil: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIOTECH TRADERS FINALLY BREAK EVEN AFTER THREE YEARS OF PAIN',
    },
    {
      day: 26,
      news: [
        {
          headline: 'ALTCOIN PROFIT-TAKING HITS AS RETAIL ROTATES BACK TO EQUITIES',
          effects: { altcoins: -0.14, btc: -0.07, nasdaq: 0.04 },
          labelType: 'news',
        },
        {
          headline: 'CENTRAL BANKS RESUME QUIET GOLD ACCUMULATION',
          effects: { gold: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MEMECOIN INFLUENCERS PIVOT BACK TO "REAL ESTATE COACHING"',
      encounter: 'tax',
    },
    {
      day: 27,
      news: [
        {
          headline: 'SHORT SELLER LEAKS REPORT ALLEGING MASSIVE AI CLOUD ACCOUNTING FRAUD',
          effects: { nasdaq: -0.05, tesla: -0.04, gold: 0.04 },
          labelType: 'rumor',
          forecast: aiBubblePop.forecast,
          watch: 'NASDAQ / TESLA / GOLD',
        },
        {
          headline: 'EMERGING MARKETS EDGE HIGHER ON DIVERSIFICATION FLOWS',
          effects: { emerging: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BLIND LATE LONGS SWEATING — COULD THE BUBBLE ACTUALLY POP?',
    },
    {
      day: 28,
      news: [
        {
          headline: 'AI ACCOUNTING SCANDAL CONFIRMED — LATE-RUN BUBBLE POP CRUSHES TECH!',
          effects: { nasdaq: -0.22, tesla: -0.18, altcoins: -0.20, btc: -0.12, gold: 0.13, defense: 0.09 },
          labelType: 'breaking',
          surprise: aiBubblePop.surprise,
        },
      ],
      flavorHeadline: 'SURPRISE LATE RUGPULL — EVERY GREEDY DAY-26 LONG GOT VAPORIZED',
    },
    {
      day: 29,
      news: [
        {
          headline: 'SAFE HAVENS EXTEND GAINS AS AI VALUATIONS REPRICE LOWER',
          effects: { gold: 0.06, defense: 0.06, nasdaq: -0.05, uranium: -0.08 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'WALL STREET STRATEGISTS QUIETLY DELETING "PERMANENTLY HIGH PLATEAU"',
    },
    {
      day: 30,
      news: [
        {
          headline: 'THE AI BUBBLE ENDS IN A RECKONING — SAFE HAVENS & SHORTS TAKE THE CROWN',
          effects: { gold: 0.04, defense: 0.04, nasdaq: -0.04, coffee: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — NOBODY RANG A BELL AT THE TOP',
    },
  ],
}

// ============================================================================
// 2. CRYPTO SUPERCYCLE
// ============================================================================
const crSovereign = scriptedMarket('Reserve bill passes', 58, 'Bill blocked')
const crWhale = scriptedMarket('Whale dumps', 36, 'OTC accumulation') // Surprise
const crExchange = scriptedMarket('Exchange solvent', 41, 'Bankruptcy filed') // Surprise
const crFed = scriptedMarket('Fed cuts 50bps', 63, 'Fed pauses')
const crAltEtf = scriptedMarket('Altcoin ETF approved', 60, 'SEC delays')
const crHack = scriptedMarket('Major exchange hack', 35, 'All funds safe') // Late blow-off surprise

const CRYPTO_SUPERCYCLE: ThemedScenarioDefinition = {
  id: 'crypto_supercycle',
  title: 'Crypto Supercycle',
  description:
    'Spot ETFs, sovereign Bitcoin reserves, whale traps, and an exchange withdrawal freeze collide in a wild 30-day digital gold rush.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'INSTITUTIONAL DESKS REPORT SURGING DEMAND FOR DIGITAL ASSETS',
          effects: { btc: 0.11, altcoins: 0.14, nasdaq: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BLACKROCK CEO CALLS BITCOIN "DIGITAL GOLD" ON LIVE TV',
    },
    {
      day: 2,
      news: [
        {
          headline: 'GOLD TRADERS DISMISS CRYPTO RALLY AS SPECULATIVE NOISE',
          effects: { gold: 0.04, btc: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'YOUR UNCLE JUST TEXTED ASKING HOW TO BUY "THE BITCOINS"',
    },
    {
      day: 3,
      news: [
        {
          headline: 'SEC APPROVES SPOT BITCOIN ETF — INSTITUTIONAL FLOODGATES OPEN',
          effects: { btc: 0.18, altcoins: 0.21, nasdaq: 0.07, tesla: 0.06, gold: -0.05 },
          labelType: 'breaking',
        },
        {
          headline: 'PENSION FUNDS ALLOCATE FIRST $15B INTO CRYPTO PRODUCTS',
          effects: { emerging: 0.05 },
          labelType: 'news',
        },
        {
          headline: 'FINANCE MINISTERS HINT AT SOVEREIGN BITCOIN RESERVE BILL',
          effects: { btc: 0.03 },
          labelType: 'rumor',
          forecast: crSovereign.forecast,
          watch: 'BTC / ALTCOINS / GOLD',
        },
      ],
      flavorHeadline: 'LASER EYES RETURN TO EVERY PROFILE PICTURE ON EARTH',
    },
    {
      day: 4,
      news: [
        {
          headline: 'NVIDIA ANNOUNCES NEXT-GEN BLOCKCHAIN & AI SERVER RACKS',
          effects: { nasdaq: 0.10, lithium: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'ENERGY DEMAND FROM BITCOIN MINERS LIFTS POWER FUTURES',
          effects: { uranium: 0.11, oil: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MINERS SETTING UP CONTAINERS NEXT TO VOLCANOES AGAIN',
    },
    {
      day: 5,
      news: [
        {
          headline: 'FINANCE MINISTERS HINT AT SOVEREIGN BITCOIN RESERVE BILL',
          effects: { btc: 0.05, gold: 0.02 },
          labelType: 'rumor',
          forecast: crSovereign.forecast,
          watch: 'BTC / ALTCOINS / GOLD',
        },
        {
          headline: 'TESLA CONFIRMS IT STILL HOLDS ITS ENTIRE BITCOIN TREASURY',
          effects: { tesla: 0.11, btc: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ELON CHANGES BIO TO A SINGLE BITCOIN SYMBOL FOR 14 MINUTES',
    },
    {
      day: 6,
      news: [
        {
          headline: 'SOVEREIGN WEALTH FUNDS RUMORED TO BE FRONT-RUNNING RESERVE VOTE',
          effects: { btc: 0.06, altcoins: 0.09 },
          labelType: 'rumor',
          forecast: crSovereign.forecast,
        },
        {
          headline: 'OPEC HOLDS PRODUCTION STEADY — CRUDE EDGES HIGHER',
          effects: { oil: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: '@MoonMan_la QUITS DAY JOB AFTER ONE GREEN CANDLE',
      encounter: 'roulette',
    },
    {
      day: 7,
      news: [
        {
          headline: 'PARLIAMENT PASSES STRATEGIC BITCOIN RESERVE BILL — SOVEREIGN FOMO BEGINS',
          effects: { btc: 0.19, altcoins: 0.22, emerging: 0.09, gold: 0.05 },
          labelType: 'breaking',
          surprise: crSovereign.surprise,
        },
        {
          headline: 'DOLLAR WEAKENS AS CENTRAL BANKS DIVERSIFY RESERVES',
          effects: { coffee: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CENTRAL BANKERS LEARNING WHAT A SEED PHRASE IS IN EMERGENCY WORKSHOP',
    },
    {
      day: 8,
      news: [
        {
          headline: 'WHALE MOVES 60,000 BTC TO EXCHANGE — MASSIVE DUMP INCOMING?',
          effects: { btc: -0.04, altcoins: -0.06 },
          labelType: 'rumor',
          forecast: crWhale.forecast,
          watch: 'BTC / ALTCOINS',
        },
        {
          headline: 'BIOTECH MERGER WAVE SPARKS SECTOR RALLY',
          effects: { biotech: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ON-CHAIN DETECTIVES HAVENT SLEPT IN 72 HOURS',
    },
    {
      day: 9,
      news: [
        {
          headline: 'WHALE DUMPS ON OPEN MARKET — LEVERAGED LONGS LIQUIDATED',
          effects: { btc: -0.20, altcoins: -0.26, tesla: -0.08, nasdaq: -0.05 },
          labelType: 'breaking',
          surprise: crWhale.surprise,
        },
        {
          headline: 'GOLD SURGES AS TRADERS FLEE CRYPTO VOLATILITY',
          effects: { gold: 0.10, defense: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COINGLASS LIQUIDATION HEATMAP LOOKS LIKE A CRIME SCENE',
    },
    {
      day: 10,
      news: [
        {
          headline: 'DIP BUYERS STEP IN AS ETF INFLOWS ABSORB WHALE SUPPLY',
          effects: { btc: 0.09, altcoins: 0.10, nasdaq: 0.05 },
          labelType: 'news',
        },
        {
          headline: 'BRAZIL DROUGHT THREATENS COFFEE HARVEST — FUTURES SPIKE',
          effects: { coffee: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JIM CRAMER DECLARES CRYPTO DEAD — BTC IMMEDIATELY BOUNCES 9%',
    },
    {
      day: 11,
      news: [
        {
          headline: 'CPI INFLATION COMES IN HOTTER THAN EXPECTED — YIELDS JUMP',
          effects: { nasdaq: -0.10, emerging: -0.09, btc: -0.08, gold: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'OIL JUMPS ON MIDDLE EAST TANKER DISRUPTION',
          effects: { oil: 0.14, defense: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MACRO TOURISTS EXPLAINING BOND YIELDS WITH ZERO CREDENTIALS',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 12,
      news: [
        {
          headline: 'MAJOR CRYPTO EXCHANGE PAUSES WITHDRAWALS FOR "EMERGENCY MAINTENANCE"',
          effects: { btc: -0.07, altcoins: -0.11, gold: 0.05 },
          labelType: 'rumor',
          forecast: crExchange.forecast,
          watch: 'BTC / ALTCOINS / GOLD',
        },
        {
          headline: 'TESLA RECALLS 400K VEHICLES FOR SOFTWARE PATCH — SHARES DIP',
          effects: { tesla: -0.12, lithium: -0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EXCHANGE CEO TWEETS "FUNDS ARE SAFU" — EVERYONE PANICS HARDER',
    },
    {
      day: 13,
      news: [
        {
          headline: 'BANK CONTAGION FEARS HIT TECH LENDERS LINKED TO CRYPTO DESKS',
          effects: { nasdaq: -0.08, emerging: -0.06, gold: 0.08 },
          labelType: 'rumor',
          forecast: crExchange.forecast,
        },
        {
          headline: 'DEFENSE ETF STEADY AS SAFE-HAVEN ROTATION CONTINUES',
          effects: { defense: 0.08, uranium: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'HARDWARE WALLET SALES UP 900% IN 24 HOURS',
    },
    {
      day: 14,
      news: [
        {
          headline: 'EXCHANGE RESUMES WITHDRAWALS — FULL PROOF OF RESERVES VERIFIED!',
          effects: { btc: 0.22, altcoins: 0.28, nasdaq: 0.08, gold: -0.06 },
          labelType: 'breaking',
          surprise: crExchange.surprise,
        },
        {
          headline: 'MASSIVE SHORT SQUEEZE ROCKS CRYPTO DERIVATIVES DESKS',
          effects: { tesla: 0.08 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'BEARS GOT TRAPPED IN THE BIGGEST FAKEOUT OF THE DECADE',
    },
    {
      day: 15,
      news: [
        {
          headline: 'SEC SUBPOENAS CELEBRITY MEMECOIN PROMOTERS',
          effects: { altcoins: -0.11, btc: 0.03 },
          labelType: 'news',
        },
        {
          headline: 'FDA GRANTS BREAKTHROUGH STATUS TO GENE-EDITING BIOTECH',
          effects: { biotech: 0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'INFLUENCERS DELETING "NOT FINANCIAL ADVICE" VIDEOS AT LIGHT SPEED',
    },
    {
      day: 16,
      news: [
        {
          headline: 'LITHIUM MINES IN CHILE THREATENED BY NATIONALIZATION DEBATE',
          effects: { lithium: 0.16, emerging: -0.09, tesla: -0.06 },
          labelType: 'news',
        },
        {
          headline: 'NUCLEAR OPERATORS SIGN 20-YEAR POWER DEALS WITH BITCOIN MINERS',
          effects: { uranium: 0.14, btc: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MINING RIGS NOW RUNNING CLEANER THAN SILICON VALLEY CAFES',
    },
    {
      day: 17,
      news: [
        {
          headline: 'FED MEETING TOMORROW — MARKETS BET ON LIQUIDITY PIVOT',
          effects: { btc: 0.04, nasdaq: 0.03 },
          labelType: 'rumor',
          forecast: crFed.forecast,
          watch: 'BTC / NASDAQ / GOLD',
        },
        {
          headline: 'OIL PULLS BACK AS TANKER ROUTES REOPEN',
          effects: { oil: -0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MONEY PRINTER MEMES FLOODING EVERY TRADING CHATROOM',
      encounter: 'sec',
    },
    {
      day: 18,
      news: [
        {
          headline: 'LEAKED FED MINUTES HINT AT MAJOR RATE CUT CONSENSUS',
          effects: { nasdaq: 0.05, btc: 0.06, gold: 0.04 },
          labelType: 'rumor',
          forecast: crFed.forecast,
        },
        {
          headline: 'EMERGING MARKETS REBOUND ON EASING DOLLAR PRESSURE',
          effects: { emerging: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL SEEN SMILING ON HIS WALK TO THE MARRINER ECCLES BUILDING',
    },
    {
      day: 19,
      news: [
        {
          headline: 'FED CUTS RATES 50BPS — GLOBAL LIQUIDITY WAVE IGNITES',
          effects: { btc: 0.17, altcoins: 0.22, nasdaq: 0.14, gold: 0.08, tesla: 0.11 },
          labelType: 'breaking',
          surprise: crFed.surprise,
        },
      ],
      flavorHeadline: 'EVERY CHART ON THE SCREEN JUST TURNED VERTICAL',
    },
    {
      day: 20,
      news: [
        {
          headline: 'ALTSEASON MANIA: RETAIL PILES INTO SMALL-CAP TOKENS',
          effects: { altcoins: 0.19, btc: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE FUTURES DROP AS RECORD VIETNAM HARVEST HITS PORTS',
          effects: { coffee: -0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DOG COIN FLIPS THE MARKET CAP OF THREE EUROPEAN AIRLINES',
    },
    {
      day: 21,
      news: [
        {
          headline: 'SEC SETS FINAL VOTE ON SPOT ALTCOIN ETF BUNDLE',
          effects: { altcoins: 0.05, btc: 0.02 },
          labelType: 'rumor',
          forecast: crAltEtf.forecast,
          watch: 'ALTCOINS / BTC',
        },
        {
          headline: 'NVIDIA BEATS EARNINGS AGAIN — TECH AND CRYPTO CORRELATION SURGES',
          effects: { nasdaq: 0.11, tesla: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET SUITS TRYING TO PRONOUNCE DEFI PROTOCOL NAMES',
    },
    {
      day: 22,
      news: [
        {
          headline: 'WALL STREET BANKS ALREADY PREPARING ALTCOIN ETF MARKETING BLITZ',
          effects: { altcoins: 0.07 },
          labelType: 'rumor',
          forecast: crAltEtf.forecast,
        },
        {
          headline: 'OPEC SURPRISE CUT SENDS CRUDE HIGHER',
          effects: { oil: 0.13, gold: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SUPER BOWL CRYPTO COMMERCIALS ARE OFFICIALLY BACK',
    },
    {
      day: 23,
      news: [
        {
          headline: 'SEC APPROVES SPOT ALTCOIN ETF — CRYPTO ENTERS EUPHORIA PHASE',
          effects: { altcoins: 0.24, btc: 0.12, nasdaq: 0.06 },
          labelType: 'breaking',
          surprise: crAltEtf.surprise,
        },
      ],
      flavorHeadline: 'LAMBO DEALERSHIPS REPORT 3-YEAR WAITLIST IN MIAMI AND DUBAI',
    },
    {
      day: 24,
      news: [
        {
          headline: 'PROFIT-TAKING WAVE HITS OVERHEATED CRYPTO — 15% FLASH SHAKEOUT',
          effects: { altcoins: -0.18, btc: -0.13, tesla: -0.06 },
          labelType: 'developing',
        },
        {
          headline: 'GOLD AND DEFENSE CATCH ROTATION FROM CRYPTO PROFITS',
          effects: { gold: 0.09, defense: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADERS WHO DID NOT TAKE PROFITS DISCOVER GRAVITY',
    },
    {
      day: 25,
      news: [
        {
          headline: 'TESLA LAUNCHES NEXT-GEN BUDGET EV — DELIVERIES SURGE',
          effects: { tesla: 0.17, lithium: 0.12 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH SLIPS ON MIXED CLINICAL TRIAL READOUT',
          effects: { biotech: -0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TESLA SHOWROOMS PACKED LIKE AN IPHONE LAUNCH IN 2010',
    },
    {
      day: 26,
      news: [
        {
          headline: 'G20 FINANCE MINISTERS AGREE ON CLEAR GLOBAL CRYPTO TAX RULES',
          effects: { btc: 0.11, altcoins: 0.14, emerging: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COMPLIANCE LAWYERS JUST BOUGHT SECOND YACHTS',
    },
    {
      day: 27,
      news: [
        {
          headline: 'URANIUM RALLIES AS FIVE NATIONS EXPAND NUCLEAR FLEETS',
          effects: { uranium: 0.13, oil: -0.05 },
          labelType: 'news',
        },
        {
          headline: 'NASDAQ HITS FRESH RECORD ON CLOUD AND FINTECH EARNINGS',
          effects: { nasdaq: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADFI AND CRYPTO FINALLY SHAKE HANDS AT THE STEAKHOUSE',
      encounter: 'shitcoin',
    },
    {
      day: 28,
      news: [
        {
          headline: 'ON-CHAIN ALERT: UNUSUAL $1.8B COLD-WALLET OUTFLOW AT MAJOR EXCHANGE',
          effects: { btc: -0.05, altcoins: -0.07, gold: 0.04 },
          labelType: 'rumor',
          forecast: crHack.forecast,
          watch: 'BTC / ALTCOINS / GOLD',
        },
      ],
      flavorHeadline: 'EVERYONE SCREAMING "IGNORE FUD, NEW ALL-TIME HIGHS" — UH OH',
    },
    {
      day: 29,
      news: [
        {
          headline: 'MASSIVE EXCHANGE HACK CONFIRMED — LATE BLOW-OFF CRASH ROCKS CRYPTO!',
          effects: { btc: -0.21, altcoins: -0.27, tesla: -0.09, nasdaq: -0.07, gold: 0.11 },
          labelType: 'breaking',
          surprise: crHack.surprise,
        },
      ],
      flavorHeadline: 'BRUTAL DAY-29 RUGPULL — ONLY DISCIPLINED PROFIT-TAKERS SURVIVED',
    },
    {
      day: 30,
      news: [
        {
          headline: 'CRYPTO SUPERCYCLE ENDS IN A HANGOVER — GOLD & CASH CLAIM VICTORY',
          effects: { gold: 0.05, btc: -0.04, altcoins: -0.05, defense: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — YOU GOTTA KNOW WHEN TO SELL THE TOP',
    },
  ],
}

// ============================================================================
// 3. THE ENERGY CRUNCH
// ============================================================================
const enPipeline = scriptedMarket('Sabotage confirmed', 57, 'False alarm')
const enNuclear = scriptedMarket('Nuclear bill passes', 66, 'Bill defeated')
const enCoffee = scriptedMarket('Harvest wiped out', 39, 'Storm misses') // Surprise
const enFed = scriptedMarket('Fed hikes 25bps', 37, 'Fed holds steady') // Surprise
const enSummit = scriptedMarket('Supply deal signed', 62, 'Talks collapse')
const enFinalSqueeze = scriptedMarket('Surprise output pact', 38, 'Cartel deadlock') // Day 29 squeeze surprise

const THE_ENERGY_CRUNCH: ThemedScenarioDefinition = {
  id: 'the_energy_crunch',
  title: 'The Energy Crunch',
  description:
    'An OPEC shock and pipeline sabotage ignite a global energy crisis, forcing an emergency nuclear buildout, EV scramble, and a brutal Fed inflation fight.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'SHOCK WEEKEND OPEC AMBUSH! 3M BARRELS/DAY CUT — CRUDE EXPLODES!',
          effects: { oil: 0.20, gold: 0.07, defense: 0.07, nasdaq: -0.11, emerging: -0.11 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'NO WARNING, NO RUMOR — WELCOME TO THE OIL MARKET',
    },
    {
      day: 2,
      news: [
        {
          headline: 'TESLA REPORTS RECORD SHOWROOM TRAFFIC AS GAS PRICES CLIMB',
          effects: { tesla: 0.11, lithium: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EV OWNERS SMUGLY WAVING AT LINES OUTSIDE COSTCO GAS',
    },
    {
      day: 3,
      news: [
        {
          headline: 'AIRLINES AND LOGISTICS GIANTS ISSUE PROFIT WARNINGS',
          effects: { coffee: 0.08, emerging: -0.05, oil: 0.06 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'OIL TRADERS IN HOUSTON POPPING BOTTLES AT 9AM',
    },
    {
      day: 4,
      news: [
        {
          headline: 'GOVERNMENTS FAST-TRACK EV SUBSIDIES TO CUT OIL DEPENDENCE',
          effects: { tesla: 0.14, lithium: 0.15, uranium: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'REPORTS OF EXPLOSION AT MAJOR PIPELINE — INSPECTORS DISPATCHED',
          effects: { oil: 0.04, defense: 0.03 },
          labelType: 'rumor',
          forecast: enPipeline.forecast,
          watch: 'OIL / DEFENSE ETF / GOLD',
        },
      ],
      flavorHeadline: 'LITHIUM MINERS SUDDENLY THE MOST POPULAR GUESTS IN DAVOS',
    },
    {
      day: 5,
      news: [
        {
          headline: 'NVIDIA POSTS STRONG DATA CENTER EFFICIENCY CHIP LAUNCH',
          effects: { nasdaq: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'BTC PULLS BACK AS ENERGY COSTS SQUEEZE MINERS',
          effects: { btc: -0.07, altcoins: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SATELLITE IMAGERY NERDS WORKING OVERTIME ON X',
      encounter: 'tax',
    },
    {
      day: 6,
      news: [
        {
          headline: 'NAVAL ESCORTS DEPLOYED NEAR STRAIT AS TENSIONS SIMMER',
          effects: { defense: 0.06, gold: 0.04 },
          labelType: 'rumor',
          forecast: enPipeline.forecast,
        },
        {
          headline: 'BIOTECH HOLDS FIRM AS DEFENSIVE SECTOR',
          effects: { biotech: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DEFENSE CONTRACTORS NEVER MISS A CRISIS',
    },
    {
      day: 7,
      news: [
        {
          headline: 'SABOTAGE CONFIRMED — PIPELINE OFFLINE FOR MONTHS, OIL SOARS',
          effects: { oil: 0.20, defense: 0.14, gold: 0.10, nasdaq: -0.09, emerging: -0.09 },
          labelType: 'breaking',
          surprise: enPipeline.surprise,
        },
      ],
      flavorHeadline: 'COMMODITY DESKS SCREAMING LIKE IT IS 1973 ALL OVER AGAIN',
    },
    {
      day: 8,
      news: [
        {
          headline: 'EMERGENCY PARLIAMENT VOTE CALLED ON MASSIVE NUCLEAR EXPANSION',
          effects: { uranium: 0.06 },
          labelType: 'rumor',
          forecast: enNuclear.forecast,
          watch: 'URANIUM / OIL',
        },
        {
          headline: 'WHALE ACCUMULATES BTC AS INFLATION HEDGE NARRATIVE RETURNS',
          effects: { btc: 0.12, altcoins: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BITCOIN MAXIS: "HAVE YOU TRIED PRINTING MORE OIL?"',
    },
    {
      day: 9,
      news: [
        {
          headline: 'COALITION LEADERS BACK FAST-TRACKING 40 NEW NUCLEAR REACTORS',
          effects: { uranium: 0.07, defense: 0.04 },
          labelType: 'rumor',
          forecast: enNuclear.forecast,
        },
        {
          headline: 'TESLA BATTERY STORAGE UNIT POSTS RECORD BACKLOG',
          effects: { tesla: 0.10, lithium: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'UTILITY CEOS BEGGING FOR REACTORS LIKE KIDS AT CHRISTMAS',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 10,
      news: [
        {
          headline: 'NUCLEAR RENAISSANCE BILL PASSES — URANIUM GOES PARABOLIC',
          effects: { uranium: 0.24, defense: 0.08, oil: -0.08 },
          labelType: 'breaking',
          surprise: enNuclear.surprise,
        },
      ],
      flavorHeadline: '@UraniumKing99 TURNS $40K INTO $1.2M BEFORE LUNCH',
    },
    {
      day: 11,
      news: [
        {
          headline: 'METEOROLOGISTS WARN OF RECORD FROST HEADING FOR BRAZIL COFFEE BELT',
          effects: { coffee: 0.05 },
          labelType: 'rumor',
          forecast: enCoffee.forecast,
          watch: 'COFFEE / EMERGING MKT',
        },
        {
          headline: 'TECH REBOUNDS ON AI SOFTWARE MARGINS UNAFFECTED BY FUEL COSTS',
          effects: { nasdaq: 0.10, btc: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BARISTAS PREPARING TO CHARGE $12 FOR AN ICED OAT LATTE',
    },
    {
      day: 12,
      news: [
        {
          headline: 'BRAZIL HARVEST WIPED OUT BY HISTORIC FROST — COFFEE FUTURES EXPLODE',
          effects: { coffee: 0.26, emerging: -0.07 },
          labelType: 'breaking',
          surprise: enCoffee.surprise,
        },
        {
          headline: 'FOOD AND ENERGY INFLATION FEARS GRIP BOND MARKETS',
          effects: { gold: 0.08, nasdaq: -0.06 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'WALL STREET TRADERS SWITCHING TO GREEN TEA IN PROTEST',
    },
    {
      day: 13,
      news: [
        {
          headline: 'QUIET SESSION AS TRADERS DIGEST ENERGY & COFFEE SHOCKWAVES',
          effects: { gold: 0.02, nasdaq: -0.02, oil: 0.02 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CALM BEFORE THE STORM — NOBODY TRUSTS A FLAT CANDLE',
    },
    {
      day: 14,
      news: [
        {
          headline: 'FED MEETING TOMORROW — TRADERS DEBATE SHOCK RATE HIKE',
          effects: { nasdaq: -0.03, gold: 0.03 },
          labelType: 'rumor',
          forecast: enFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'FDA CLEARS BREAKTHROUGH METABOLIC DRUG — BIOTECH JUMPS',
          effects: { biotech: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL PUTS ON HIS HAWKISH TIE — FLOOR TRADERS SHIVER',
    },
    {
      day: 15,
      news: [
        {
          headline: 'FED DELIVERS SHOCK 25BPS RATE HIKE TO CRUSH ENERGY INFLATION',
          effects: { nasdaq: -0.15, btc: -0.14, altcoins: -0.18, tesla: -0.11, gold: -0.05 },
          labelType: 'breaking',
          surprise: enFed.surprise,
        },
        {
          headline: 'OIL PULLS BACK ON RECESSION DEMAND FEARS',
          effects: { oil: -0.12, emerging: -0.08 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'POWELL JUST DROPPED THE HAMMER ON EVERY BULL IN THE ROOM',
    },
    {
      day: 16,
      news: [
        {
          headline: 'REGIONAL ENERGY LENDER FACES LIQUIDITY CRUNCH — TREASURY MONITORS',
          effects: { gold: 0.10, defense: 0.05, nasdaq: -0.05 },
          labelType: 'news',
        },
        {
          headline: 'URANIUM DIPS ON BROAD COMMODITY DE-LEVERAGING',
          effects: { uranium: -0.11, lithium: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CASH IS KING FOR EXACTLY 48 HOURS',
    },
    {
      day: 17,
      news: [
        {
          headline: 'STRATEGIC PETROLEUM RESERVE RELEASE ANNOUNCED BY G7',
          effects: { oil: -0.14, nasdaq: 0.09, emerging: 0.08 },
          labelType: 'breaking',
        },
        {
          headline: 'GOLD HOLDS STRONG AS CENTRAL BANKS KEEP BUYING',
          effects: { gold: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POLITICIANS DISCOVER THE EMERGENCY OIL BUTTON BEFORE ELECTIONS',
    },
    {
      day: 18,
      news: [
        {
          headline: 'SEC APPROVES NEW CRYPTO INFRASTRUCTURE ETF — BTC BOUNCES',
          effects: { btc: 0.16, altcoins: 0.20 },
          labelType: 'news',
        },
        {
          headline: 'TESLA UNVEILS ULTRA-FAST CHARGING BATTERY — LITHIUM RALLIES',
          effects: { tesla: 0.14, lithium: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRYPTO AND TESLA STAGING A TAG-TEAM COMEBACK',
    },
    {
      day: 19,
      news: [
        {
          headline: 'GLOBAL ENERGY SUMMIT CONVENES — RUMORS OF EMERGENCY SUPPLY DEAL',
          effects: { oil: -0.04, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: enSummit.forecast,
          watch: 'OIL / NASDAQ / EMERGING MKT',
        },
        {
          headline: 'BIOTECH EXTENDS GAINS ON PHARMA BUYOUT BIDS',
          effects: { biotech: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DIPLOMATS LOCKED IN GENEVA HOTEL UNTIL OIL DROPS BELOW $90',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 20,
      news: [
        {
          headline: 'NON-OPEC PRODUCERS PLEDGE RECORD OUTPUT BOOST AT SUMMIT',
          effects: { oil: -0.05, emerging: 0.05 },
          labelType: 'rumor',
          forecast: enSummit.forecast,
        },
        {
          headline: 'COFFEE COOLS AS COLOMBIA AND ETHIOPIA RAMP EXPORTS',
          effects: { coffee: -0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'THE $12 LATTE CRISIS MAY BE AVERTED',
    },
    {
      day: 21,
      news: [
        {
          headline: 'HISTORIC ENERGY SUPPLY DEAL SIGNED — OIL TUMBLES, TECH RALLIES',
          effects: { oil: -0.18, nasdaq: 0.15, emerging: 0.14, tesla: 0.10, defense: -0.07 },
          labelType: 'breaking',
          surprise: enSummit.surprise,
        },
      ],
      flavorHeadline: 'AIRLINE STOCKS AND TECH BROS CELEBRATING TOGETHER FOR ONCE',
      encounter: 'divorce',
    },
    {
      day: 22,
      news: [
        {
          headline: 'PIPELINE REPAIRS COMPLETE AHEAD OF SCHEDULE — NORMAL FLOW RESUMES',
          effects: { oil: -0.08, emerging: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'URANIUM REBOUNDS AS LONG-TERM NUCLEAR CONTRACTS LOCK IN',
          effects: { uranium: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'NUCLEAR ENERGY WINS THE DECADE REGARDLESS OF OIL PRICES',
    },
    {
      day: 23,
      news: [
        {
          headline: 'LITHIUM MINES REPORT RECORD QUARTERLY SHIPMENTS TO EV MAKERS',
          effects: { lithium: 0.12, tesla: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'GOLD DIPS AS CRISIS PREMIUM FADES',
          effects: { gold: -0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DOOMSDAY PREPPERS QUIETLY RETURNING GENERATOR RECEIPTS',
    },
    {
      day: 24,
      news: [
        {
          headline: 'NVIDIA EARNINGS BEAT — AI INFRASTRUCTURE DEMAND UNTOUCHED',
          effects: { nasdaq: 0.13, btc: 0.09, altcoins: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TECH BACK ON TOP LIKE THE ENERGY CRISIS NEVER HAPPENED',
    },
    {
      day: 25,
      news: [
        {
          headline: 'FED SIGNALS RATE HIKES ARE OVER AS ENERGY INFLATION CRATERS',
          effects: { nasdaq: 0.09, btc: 0.10, emerging: 0.09, gold: 0.05 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'POWELL GETS A STANDING OVATION FROM WALL STREET',
    },
    {
      day: 26,
      news: [
        {
          headline: 'OPEC HINTS AT FLOOR SUPPORT — OIL STABILIZES WITH SHARP BOUNCE',
          effects: { oil: 0.13 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE SECURES ARCTIC ENERGY CORRIDOR PATROL CONTRACT',
          effects: { defense: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'OIL TRADERS REFUSE TO GO DOWN WITHOUT ONE LAST SQUEEZE',
    },
    {
      day: 27,
      news: [
        {
          headline: 'BIOTECH CLINICAL TRIAL HIT BY DELAY — PROFIT TAKING HITS',
          effects: { biotech: -0.11 },
          labelType: 'news',
        },
        {
          headline: 'ALTCOINS RALLY ON LOW-COST NUCLEAR BITCOIN MINING BOOM',
          effects: { altcoins: 0.15, btc: 0.08, uranium: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MINING BITCOIN WITH ATOMIC POWER — PEAK 2026',
    },
    {
      day: 28,
      news: [
        {
          headline: 'LATE-MONTH RUMOR: GLOBAL PRODUCERS DRAFTING SURPRISE SUPPLY FLOOD PACT',
          effects: { oil: -0.04, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: enFinalSqueeze.forecast,
          watch: 'OIL / NASDAQ / EMERGING MKT',
        },
      ],
      flavorHeadline: 'ONE LAST ROLL OF THE DICE BEFORE THE CLOSING BELL',
    },
    {
      day: 29,
      news: [
        {
          headline: 'SURPRISE OUTPUT PACT BREAKS OIL — FINAL-WEEK SHORT SQUEEZE IGNITES!',
          effects: { oil: -0.18, nasdaq: 0.13, emerging: 0.12, tesla: 0.09, gold: 0.04 },
          labelType: 'breaking',
          surprise: enFinalSqueeze.surprise,
        },
      ],
      flavorHeadline: 'BUZZER-BEATER REVERSAL — OIL SHORTS JUST STOLE THE LEADERBOARD',
    },
    {
      day: 30,
      news: [
        {
          headline: 'THE ENERGY CRUNCH RESHAPED GLOBAL POWER — NEW LEADERS EMERGE',
          effects: { uranium: 0.07, lithium: 0.06, nasdaq: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'THIRTY DAYS OF ENERGY CHAOS IN THE BOOKS',
    },
  ],
}

export const THEMED_SCENARIOS_PART_1: ThemedScenarioDefinition[] = [
  THE_AI_BUBBLE,
  CRYPTO_SUPERCYCLE,
  THE_ENERGY_CRUNCH,
]
