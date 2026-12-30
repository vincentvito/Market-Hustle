import { scriptedMarket } from '../predictionMarket'
import type { ThemedScenarioDefinition } from './themedScenariosPart1'

// ============================================================================
// 10. THE OZEMPIC ECONOMY
// ============================================================================
const ozFda = scriptedMarket('Oral pill approved', 65, 'Delayed for review')
const ozCoffee = scriptedMarket('Coffee demand drops', 39, 'Brazil frost spikes it') // Surprise 1
const ozMerger = scriptedMarket('$150B bidding war', 61, 'Deal collapses')
const ozSafety = scriptedMarket('Safety cleared', 36, 'Trial halted') // Surprise 2
const ozCpi = scriptedMarket('Healthcare CPI falls', 42, 'Inflation spikes') // Surprise 3
const ozFed = scriptedMarket('Fed cuts 50bps', 63, 'Fed holds steady')
const ozMandate = scriptedMarket('Global coverage passes', 66, 'Budget rejected')

const OZEMPIC_ECONOMY: ThemedScenarioDefinition = {
  id: 'ozempic_economy',
  title: 'The Ozempic Economy',
  description:
    'Daily oral GLP-1 pills shatter pharma, food, coffee, and insurance markets — sparking a $150B bidding war, a brutal side-effect fakeout, and a surprise disinflation boom.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'FDA CONVENES FAST-TRACK VOTE TOMORROW ON FIRST $100B/YEAR ORAL GLP-1 PILL',
          effects: { biotech: 0.05, coffee: -0.03 },
          labelType: 'rumor',
          forecast: ozFda.forecast,
          watch: 'BIOTECH ETF / COFFEE',
        },
      ],
      flavorHeadline: 'SNACK & SODA EXECUTIVES CALLING EMERGENCY THERAPY SESSIONS',
    },
    {
      day: 2,
      news: [
        {
          headline: 'FDA APPROVES DAILY ORAL GLP-1 PILL IN 1-DAY SHOCK — BIOTECH EXPLODES!',
          effects: { biotech: 0.24, nasdaq: 0.08, coffee: -0.08, gold: -0.04 },
          labelType: 'breaking',
          surprise: ozFda.surprise,
        },
      ],
      flavorHeadline: '@BioWhale JUST RETIRED HIS ENTIRE FAMILY BEFORE LUNCH',
    },
    {
      day: 3,
      news: [
        {
          headline: 'NVIDIA ANNOUNCES AI DRUG-TRIAL ACCELERATOR PARTNERSHIP',
          effects: { nasdaq: 0.10, uranium: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERY PODCAST SPONSOR JUST SWITCHED FROM MATTRESSES TO TELEHEALTH',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 4,
      news: [
        {
          headline: 'AIRLINES REPORT HUGE FUEL SAVINGS AS PASSENGER WEIGHT DROPS',
          effects: { oil: -0.10, emerging: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'CRYPTO LONGEVITY & HEALTH TOKENS RALLY ON VIRAL HYPE',
          effects: { btc: 0.10, altcoins: 0.17 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'YES, WALL STREET ACTUALLY PUT "JET FUEL SAVINGS" IN A RESEARCH NOTE',
    },
    {
      day: 5,
      news: [
        {
          headline: 'SURVEY WARNS GLP-1 USERS CUTTING CAFFEINE & SUGARY LATTE SPEND',
          effects: { coffee: -0.05 },
          labelType: 'rumor',
          forecast: ozCoffee.forecast,
          watch: 'COFFEE / EMERGING MKT',
        },
        {
          headline: 'TESLA REPORTS STRONG DELIVERIES AS FLEET DEMAND SURGES',
          effects: { tesla: 0.12, lithium: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERYBODY BETTING COFFEE IS DOOMED — WATCH BRAZIL WEATHER',
    },
    {
      day: 6,
      news: [
        {
          headline: 'FAST-FOOD & CAFE CHAINS WARN OF 10% DROP IN MORNING ORDERS',
          effects: { coffee: -0.06, emerging: -0.03 },
          labelType: 'rumor',
          forecast: ozCoffee.forecast,
        },
        {
          headline: 'DEFENSE ETF STEADY ON MILITARY READINESS CONTRACTS',
          effects: { defense: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BARISTAS SELLING MORE WATER THAN CARAMEL FRAPPUCCINOS',
      encounter: 'kidney',
    },
    {
      day: 7,
      news: [
        {
          headline: 'SHOCK FROST WIPES OUT BRAZIL HARVEST — COFFEE SHORTS ANNIHILATED!',
          effects: { coffee: 0.27, emerging: -0.06 },
          labelType: 'breaking',
          surprise: ozCoffee.surprise,
        },
      ],
      flavorHeadline: 'MOTHER NATURE JUST SQUEEZED EVERY HEDGIE WHO SHORTED ESPRESSO',
    },
    {
      day: 8,
      news: [
        {
          headline: 'RUMORS OF $150B PHARMA BIDDING WAR FOR ORAL GLP-1 LEADER',
          effects: { biotech: 0.06 },
          labelType: 'rumor',
          forecast: ozMerger.forecast,
          watch: 'BIOTECH ETF / NASDAQ',
        },
        {
          headline: 'OPEC CUTS CRUDE OUTPUT TO DEFEND $85 PRICE FLOOR',
          effects: { oil: 0.14, gold: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'M&A BANKERS BUYING SECOND HAMPTONS HOUSES ON SPECULATION ALONE',
    },
    {
      day: 9,
      news: [
        {
          headline: 'THREE PHARMA GIANTS SUBMIT COMPETING ALL-CASH TERM SHEETS',
          effects: { biotech: 0.07, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: ozMerger.forecast,
        },
        {
          headline: 'URANIUM CLIMBS ON NUCLEAR POWER DEALS FOR PHARMA FACTORIES',
          effects: { uranium: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIOTECH CEOS SUDDENLY NOT RETURNING ANYONE\'S TEXTS',
    },
    {
      day: 10,
      news: [
        {
          headline: '$150B MEGA-PHARMA BIDDING WAR CONFIRMED — BIOTECH SOARS!',
          effects: { biotech: 0.19, nasdaq: 0.07, emerging: 0.07 },
          labelType: 'breaking',
          surprise: ozMerger.surprise,
        },
      ],
      flavorHeadline: 'BIGGEST HEALTHCARE DEAL IN WALL STREET HISTORY',
    },
    {
      day: 11,
      news: [
        {
          headline: 'WHALE DUMPS BTC & ALTS ON OVERHEATED LEVERAGE — CRYPTO SLUMPS',
          effects: { btc: -0.14, altcoins: -0.19, gold: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'TESLA RECALLS SOFTWARE FOR AUTOPILOT CHECK — STOCK PULLS BACK',
          effects: { tesla: -0.12, lithium: -0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MEME TRADERS LEARNING STOP-LOSSES EXIST',
    },
    {
      day: 12,
      news: [
        {
          headline: 'SHORT SELLER REPORT ALLEGES GLP-1 SIDE EFFECTS — PANIC SELLOFF!',
          effects: { biotech: -0.12, nasdaq: -0.04, gold: 0.05 },
          labelType: 'rumor',
          forecast: ozSafety.forecast,
          watch: 'BIOTECH ETF / GOLD',
        },
        {
          headline: 'DEFENSE & GOLD CATCH SAFE-HAVEN ROTATION',
          effects: { defense: 0.09, gold: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JIM CRAMER: "GLP-1 IS A FAD, SELL BIOTECH!" — OH BOY',
    },
    {
      day: 13,
      news: [
        {
          headline: 'FDA CONVENES OVERNIGHT INDEPENDENT AUDIT OF TRIAL SAFETY DATA',
          effects: { biotech: -0.06 },
          labelType: 'rumor',
          forecast: ozSafety.forecast,
        },
        {
          headline: 'LITHIUM RALLIES ON MEDICAL WEARABLE & EV BATTERY ORDERS',
          effects: { lithium: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MOST TRADERS BETTING THE DRUG GETS HALTED — MASSIVE TRAP FORMING',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 14,
      news: [
        {
          headline: 'FDA CLEARS ORAL GLP-1 COMPLETELY — MASSIVE BIOTECH SHORT SQUEEZE!',
          effects: { biotech: 0.26, nasdaq: 0.11, emerging: 0.09, gold: -0.06 },
          labelType: 'breaking',
          surprise: ozSafety.surprise,
        },
      ],
      flavorHeadline: 'SHORT SELLERS VAPORIZED — BIGGEST BIOTECH FAKEOUT OF THE DECADE',
    },
    {
      day: 15,
      news: [
        {
          headline: 'WHISPERS AHEAD OF CPI: COULD HEALTHCARE COSTS ACTUALLY DROP?',
          effects: { nasdaq: 0.03, biotech: 0.03 },
          labelType: 'rumor',
          forecast: ozCpi.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'OPEC SURPRISE EXPORT BOOST SENDS OIL TUMBLING',
          effects: { oil: -0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET EXPECTING HOT CPI — NOBODY PRICED IN LOWER MEDICAL BILLS',
    },
    {
      day: 16,
      news: [
        {
          headline: 'STUNNING CPI PRINT: HEALTHCARE DEFLATION CRUSHES INFLATION!',
          effects: { nasdaq: 0.14, btc: 0.14, altcoins: 0.18, emerging: 0.10, gold: 0.06 },
          labelType: 'breaking',
          surprise: ozCpi.surprise,
        },
      ],
      flavorHeadline: 'BOND YIELDS COLLAPSE — TECH AND CRYPTO GO FULL VERTICAL',
    },
    {
      day: 17,
      news: [
        {
          headline: 'CALM MID-MONTH PLATEAU — MARKET DIGESTS DEFLATION SURPRISE',
          effects: { nasdaq: 0.02, gold: -0.01, biotech: 0.02 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EERIE SILENCE — VOLUME FALLS OFF A CLIFF BEFORE FED DAY',
    },
    {
      day: 18,
      news: [
        {
          headline: 'FED MEETING TOMORROW — MARKET DEMANDS 50BPS VICTORY CUT',
          effects: { nasdaq: 0.04, btc: 0.04, gold: 0.03 },
          labelType: 'rumor',
          forecast: ozFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
      ],
      flavorHeadline: 'EVERY BULL ON EARTH ALREADY CELEBRATING',
      encounter: 'sec',
    },
    {
      day: 19,
      news: [
        {
          headline: 'FED DELIVERS 50BPS CUT — EVERYTHING RALLY IGNITES!',
          effects: { nasdaq: 0.14, btc: 0.16, altcoins: 0.21, tesla: 0.14, emerging: 0.10, gold: 0.07 },
          labelType: 'breaking',
          surprise: ozFed.surprise,
        },
      ],
      flavorHeadline: 'SCREENS SO GREEN IT LOOKS LIKE THE MATRIX',
    },
    {
      day: 20,
      news: [
        {
          headline: 'SEC APPROVES NEW SPOT CRYPTO ETF — INSTITUTIONAL INFLOWS SURGE',
          effects: { btc: 0.12, altcoins: 0.15 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE ETF DIPS ON FISCAL REALLOCATION TO HEALTHCARE',
          effects: { defense: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'HEALTHCARE AND BITCOIN — THE UNEXPECTED 2026 POWER COUPLE',
    },
    {
      day: 21,
      news: [
        {
          headline: 'COFFEE PULLS BACK AS VIETNAM HARVEST HITS GLOBAL PORTS',
          effects: { coffee: -0.13 },
          labelType: 'news',
        },
        {
          headline: 'OIL BOUNCES ON SURGING GLOBAL TRAVEL DEMAND',
          effects: { oil: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PHARMA PRODUCTION LINES RUNNING 24/7/365',
    },
    {
      day: 22,
      news: [
        {
          headline: 'URANIUM PULLS BACK ON SHORT-TERM PROFIT TAKING',
          effects: { uranium: -0.10 },
          labelType: 'news',
        },
        {
          headline: 'GOLD STEADIES HIGHER ON SOVEREIGN RESERVE BUYING',
          effects: { gold: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ROTATION WHILE WAITING FOR THE FINAL GLOBAL VOTE',
    },
    {
      day: 23,
      news: [
        {
          headline: 'PHARMA TRADE GROUPS LOBBY G20 FOR SUBSIDIZED ACCESS',
          effects: { biotech: 0.11, emerging: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CONGRATULATIONS TO ANYONE WHO HELD BIOTECH PAST DAY 12',
    },
    {
      day: 24,
      news: [
        {
          headline: 'NVIDIA BEATS AGAIN — AI BIOTECH DEMAND DOUBLES',
          effects: { nasdaq: 0.11, uranium: 0.12 },
          labelType: 'news',
        },
        {
          headline: 'ALTCOIN PROFIT TAKING HITS HARD',
          effects: { altcoins: -0.15, btc: -0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRYPTO TRADERS TAKING PROFITS TO PAY FOR CONCIERGE DOCTORS',
    },
    {
      day: 25,
      news: [
        {
          headline: 'TESLA UNVEILS AUTONOMOUS MEDICAL DELIVERY FLEET',
          effects: { tesla: 0.15, lithium: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DRONE-DELIVERED PRESCRIPTIONS COMING TO A ROOF NEAR YOU',
    },
    {
      day: 26,
      news: [
        {
          headline: 'DEFENSE RECOVERS ON BIOSECURITY & LOGISTICS CONTRACTS',
          effects: { defense: 0.13 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE RALLIES ON FUNCTIONAL WELLNESS BLEND CRAZE',
          effects: { coffee: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PROTEIN-INFUSED ESPRESSO NOW $11 AT EVERY GYM',
    },
    {
      day: 27,
      news: [
        {
          headline: 'BIOTECH CONSOLIDATES ON BUY-THE-RUMOR PROFIT TAKING',
          effects: { biotech: -0.09, gold: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SMART TRADERS RINGING THE REGISTER',
      encounter: 'tax',
    },
    {
      day: 28,
      news: [
        {
          headline: 'WHO & G20 CALL BUZZER-BEATER VOTE ON UNIVERSAL GLP-1 COVERAGE PACT!',
          effects: { biotech: 0.05, emerging: 0.04 },
          labelType: 'rumor',
          forecast: ozMandate.forecast,
          watch: 'BIOTECH ETF / EMERGING MKT',
        },
      ],
      flavorHeadline: 'FINAL 48 HOURS — ENTIRE LEADERBOARD ON THE LINE',
    },
    {
      day: 29,
      news: [
        {
          headline: 'MAJOR HEALTHCARE MINISTRIES BACK SUBSIDIZED ORAL PILL ACCESS',
          effects: { biotech: 0.05, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: ozMandate.forecast,
        },
      ],
      flavorHeadline: 'LONGER LIVES, BIGGER PORTFOLIOS — VOTE TOMORROW!',
    },
    {
      day: 30,
      news: [
        {
          headline: 'BUZZER-BEATER: GLOBAL GLP-1 COVERAGE PACT PASSES ON DAY 30!',
          effects: { biotech: 0.18, emerging: 0.14, nasdaq: 0.08, tesla: 0.05 },
          labelType: 'breaking',
          surprise: ozMandate.surprise,
        },
      ],
      flavorHeadline: 'CLOSING BELL — MAY YOUR NET WORTH OUTLIVE YOUR WAISTLINE',
    },
  ],
}

// ============================================================================
// 11. THE GREAT LIQUIDATION
// ============================================================================
const glCarry = scriptedMarket('Yen carry unwind', 60, 'BOJ stays dovish')
const glStable = scriptedMarket('Stablecoin holds peg', 35, 'Full collapse') // Surprise 1
const glAct = scriptedMarket('RWA Act passes', 62, 'Bill stalled')
const glFed = scriptedMarket('Emergency liquidity', 39, 'Fed stays tight') // Surprise 2
const glBlackrock = scriptedMarket('Tokenized fund hits $100B', 64, 'Inflows slow')
const glSovereign = scriptedMarket('Reserve bill surprise', 37, 'Senate blocks') // Surprise 3

const THE_GREAT_LIQUIDATION: ThemedScenarioDefinition = {
  id: 'the_great_liquidation',
  title: 'The Great Liquidation',
  description:
    'A brutal 45% crypto stress test, yen carry-trade shock, and stablecoin depeg scare push diamond hands to the brink before the RWA Tokenization Act sparks an epic comeback.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'DAY-1 BLOOD BATH: $4B ETF OUTFLOW LIQUIDATES OVERLEVERAGED CRYPTO!',
          effects: { btc: -0.18, altcoins: -0.24, gold: 0.09, tesla: -0.08, nasdaq: -0.06 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'NO WARNING — 100X LONGS VAPORIZED BEFORE COFFEE',
    },
    {
      day: 2,
      news: [
        {
          headline: 'OPEC HOLDS OUTPUT TIGHT — OIL RISES AS TRADERS FLEE CRYPTO',
          effects: { oil: 0.09, gold: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COINGLASS SERVERS STILL SMOKING',
    },
    {
      day: 3,
      news: [
        {
          headline: 'DEAD-CAT BOUNCE LIFTS BTC & TECH AS SHORTS TAKE QUICK PROFITS',
          effects: { btc: 0.09, altcoins: 0.11, nasdaq: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'BANK OF JAPAN HINTS AT SHOCK RATE HIKE — YEN CARRY UNWIND FEARS',
          effects: { nasdaq: -0.04, emerging: -0.04, gold: 0.03 },
          labelType: 'rumor',
          forecast: glCarry.forecast,
          watch: 'NASDAQ / BTC / EMERGING MKT',
        },
      ],
      flavorHeadline: 'MACRO BROS EXPLAINING THE JAPANESE YEN FOR THE FIRST TIME EVER',
    },
    {
      day: 4,
      news: [
        {
          headline: 'DEFENSE ETF CLIMBS AS SAFE-HAVEN ROTATION ACCELERATES',
          effects: { defense: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: '@LamboDreams JUST CHANGED HIS BIO TO "EX-TRADER, DM FOR RESUME"',
    },
    {
      day: 5,
      news: [
        {
          headline: 'YEN SURGES 3% OVERNIGHT — GLOBAL MARGIN CALL WHISPERS',
          effects: { nasdaq: -0.05, btc: -0.05, emerging: -0.04 },
          labelType: 'rumor',
          forecast: glCarry.forecast,
        },
      ],
      flavorHeadline: 'NO SLEEP FOR ASIA-SESSION TRADERS TONIGHT',
      encounter: 'roulette',
    },
    {
      day: 6,
      news: [
        {
          headline: 'YEN CARRY-TRADE UNWIND EXPLODES! TECH, EMERGING & CRYPTO SLAMMED!',
          effects: { nasdaq: -0.15, emerging: -0.15, btc: -0.14, altcoins: -0.18, tesla: -0.13, gold: 0.12 },
          labelType: 'breaking',
          surprise: glCarry.surprise,
        },
      ],
      flavorHeadline: 'EVERY OVER-LEVERAGED FUND ON EARTH GETTING THE 3AM PHONE CALL',
    },
    {
      day: 7,
      news: [
        {
          headline: 'STABLECOIN TRADING AT $0.96 ON THIN LIQUIDITY — DEPEG PANIC!',
          effects: { btc: -0.07, altcoins: -0.10, gold: 0.06 },
          labelType: 'rumor',
          forecast: glStable.forecast,
          watch: 'BTC / ALTCOINS / GOLD',
        },
        {
          headline: 'BRAZIL COFFEE BELT FROST SPARKS COMMODITY RALLY',
          effects: { coffee: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EXCHANGE CEO: "100% BACKED, PROMISE" — TWITTER IN FULL MELTDOWN',
    },
    {
      day: 8,
      news: [
        {
          headline: 'BIG-FOUR AUDITOR RUSHED IN FOR EMERGENCY RESERVE VERIFICATION',
          effects: { btc: -0.05, altcoins: -0.06 },
          labelType: 'rumor',
          forecast: glStable.forecast,
        },
        {
          headline: 'FDA FAST-TRACKS GENE-EDITING BIOTECH — SECTOR RALLIES',
          effects: { biotech: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERYONE PREDICTING ZERO — EXACTLY WHEN MARKETS REVERSE',
    },
    {
      day: 9,
      news: [
        {
          headline: 'RESERVES 102% VERIFIED! STABLECOIN SNAPS TO $1.00 — EPIC SHORT SQUEEZE!',
          effects: { btc: 0.25, altcoins: 0.30, nasdaq: 0.09, tesla: 0.09, gold: -0.06 },
          labelType: 'breaking',
          surprise: glStable.surprise,
        },
      ],
      flavorHeadline: 'BEARS GOT ATOMIZED — BIGGEST GREEN CANDLE OF THE YEAR',
    },
    {
      day: 10,
      news: [
        {
          headline: 'NUCLEAR OPERATORS SIGN POWER DEALS WITH CLEAN BTC MINING FIRMS',
          effects: { uranium: 0.16, btc: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'OIL JUMPS ON TANKER DISRUPTION HEADLINES',
          effects: { oil: 0.14, defense: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ATOMIC BITCOIN MINERS BACK IN BUSINESS',
    },
    {
      day: 11,
      news: [
        {
          headline: 'SEC SUBPOENAS CELEBRITY MEMECOIN PROMOTERS — ALTS DIP',
          effects: { altcoins: -0.13, btc: 0.03 },
          labelType: 'news',
        },
        {
          headline: 'CONGRESS SCHEDULES FINAL VOTE ON STABLECOIN & RWA TOKENIZATION ACT',
          effects: { btc: 0.04, nasdaq: 0.03 },
          labelType: 'rumor',
          forecast: glAct.forecast,
          watch: 'BTC / ALTCOINS / NASDAQ',
        },
      ],
      flavorHeadline: 'INFLUENCERS DELETING LAMBO PHOTOS BEFORE THE SUBPOENA ARRIVES',
    },
    {
      day: 12,
      news: [
        {
          headline: 'MAJOR WALL STREET BANKS BACK RWA TOKENIZATION FRAMEWORK',
          effects: { btc: 0.06, nasdaq: 0.05 },
          labelType: 'rumor',
          forecast: glAct.forecast,
        },
        {
          headline: 'LITHIUM SURGES ON STATIONARY AI GRID BATTERY DEMAND',
          effects: { lithium: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SUITS FINALLY ADMITTING BLOCKCHAIN IS FASTER THAN FAX MACHINES',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 13,
      news: [
        {
          headline: 'US STABLECOIN & RWA TOKENIZATION ACT PASSES — CRYPTO REBORN!',
          effects: { btc: 0.20, altcoins: 0.24, nasdaq: 0.11, emerging: 0.09 },
          labelType: 'breaking',
          surprise: glAct.surprise,
        },
      ],
      flavorHeadline: 'FROM "CRYPTO IS DEAD" TO INSTITUTIONAL LAW IN ONE WEEK',
    },
    {
      day: 14,
      news: [
        {
          headline: 'CPI INFLATION SHOCK JOLTS BOND MARKET — RISK ASSETS PULL BACK',
          effects: { nasdaq: -0.10, btc: -0.09, altcoins: -0.13, gold: 0.09 },
          labelType: 'breaking',
        },
        {
          headline: 'COFFEE COOLS AS GLOBAL HARVEST OUTLOOK IMPROVES',
          effects: { coffee: -0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MACRO ALWAYS SHOWS UP TO RUIN THE AFTERPARTY',
    },
    {
      day: 15,
      news: [
        {
          headline: 'FED CONSIDERS EMERGENCY LIQUIDITY FACILITY AS BOND VOLATILITY SPIKES',
          effects: { nasdaq: 0.03, gold: 0.04, btc: 0.03 },
          labelType: 'rumor',
          forecast: glFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'TESLA REPORTS RECORD QUARTERLY DELIVERIES — SHARES JUMP',
          effects: { tesla: 0.16, lithium: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ONLY 39% EXPECT POWELL TO OPEN THE LIQUIDITY TAP',
    },
    {
      day: 16,
      news: [
        {
          headline: 'TREASURY & FED HOLD RARE SUNDAY NIGHT STABILITY BRIEFING',
          effects: { gold: 0.05, btc: 0.05 },
          labelType: 'rumor',
          forecast: glFed.forecast,
        },
        {
          headline: 'OPEC BOOSTS OUTPUT — OIL SLIDES',
          effects: { oil: -0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MONEY PRINTER MEME STOCKS LOADING...',
    },
    {
      day: 17,
      news: [
        {
          headline: 'SURPRISE FED LIQUIDITY INJECTION! BTC, GOLD & TECH EXPLODE!',
          effects: { btc: 0.18, altcoins: 0.23, nasdaq: 0.14, gold: 0.10, tesla: 0.12 },
          labelType: 'breaking',
          surprise: glFed.surprise,
        },
      ],
      flavorHeadline: 'POWELL JUST SENT EVERY HARD ASSET INTO ORBIT',
    },
    {
      day: 18,
      news: [
        {
          headline: 'BIOTECH SLIPS ON MIXED TRIAL RESULTS',
          effects: { biotech: -0.11 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE SECURES CYBER-INFRASTRUCTURE BILL',
          effects: { defense: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'QUIET ROTATION DAY — CATCH YOUR BREATH',
    },
    {
      day: 19,
      news: [
        {
          headline: 'BLACKROCK TOKENIZED TREASURY FUND NEARS $100B MILESTONE?',
          effects: { btc: 0.05, altcoins: 0.06 },
          labelType: 'rumor',
          forecast: glBlackrock.forecast,
          watch: 'BTC / ALTCOINS / NASDAQ',
        },
        {
          headline: 'NVIDIA EARNINGS BEAT — AI & CRYPTO CONVERGENCE NARRATIVE SOARS',
          effects: { nasdaq: 0.11, uranium: 0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADFI AND DEFI JUST GOT MARRIED IN MANHATTAN',
    },
    {
      day: 20,
      news: [
        {
          headline: 'MAJOR PENSION FUNDS ANNOUNCE ON-CHAIN BOND ALLOCATIONS',
          effects: { btc: 0.05, emerging: 0.06 },
          labelType: 'rumor',
          forecast: glBlackrock.forecast,
        },
        {
          headline: 'LITHIUM PULLS BACK ON PROFIT TAKING',
          effects: { lithium: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BOOMERS LEARNING ABOUT GAS FEES IN REAL TIME',
      encounter: 'sec',
    },
    {
      day: 21,
      news: [
        {
          headline: 'TOKENIZED TREASURY FUND SMASHES $100B — RWA BOOM IGNITES!',
          effects: { btc: 0.15, altcoins: 0.21, nasdaq: 0.08, emerging: 0.08 },
          labelType: 'breaking',
          surprise: glBlackrock.surprise,
        },
      ],
      flavorHeadline: 'RETAIL FINALLY REALIZING THE SUITS WERE BUYING THEIR PANIC DUMPS',
    },
    {
      day: 22,
      news: [
        {
          headline: 'FLASH PROFIT-TAKING HITS ALTCOINS AFTER 21% SURGE',
          effects: { altcoins: -0.17, btc: -0.10, gold: 0.07 },
          labelType: 'developing',
        },
        {
          headline: 'COFFEE RALLIES ON RECORD ASIAN RETAIL DEMAND',
          effects: { coffee: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TAKE PROFITS OR THE MARKET TAKES THEM FOR YOU',
    },
    {
      day: 23,
      news: [
        {
          headline: 'WHISPERS OF SURPRISE US STRATEGIC BITCOIN RESERVE BILL VOTE',
          effects: { btc: 0.05, gold: 0.03 },
          labelType: 'rumor',
          forecast: glSovereign.forecast,
          watch: 'BTC / ALTCOINS / GOLD',
        },
        {
          headline: 'OIL BOUNCES ON REOPENING INDUSTRIAL DEMAND',
          effects: { oil: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ONLY 37% BELIEVE CONGRESS WILL ACTUALLY PASS IT',
    },
    {
      day: 24,
      news: [
        {
          headline: 'BIPARTISAN SPONSORS REVEAL BUDGET-NEUTRAL RESERVE FINANCING',
          effects: { btc: 0.06, altcoins: 0.07 },
          labelType: 'rumor',
          forecast: glSovereign.forecast,
        },
        {
          headline: 'BIOTECH REBOUNDS ON PHARMA M&A TALKS',
          effects: { biotech: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRYPTO LOBBYISTS PULLING AN ALL-NIGHTER ON CAPITOL HILL',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 25,
      news: [
        {
          headline: 'SHOCK VOTE: STRATEGIC BITCOIN RESERVE BILL PASSES! PARABOLIC RIP!',
          effects: { btc: 0.23, altcoins: 0.26, gold: 0.08, nasdaq: 0.08, emerging: 0.08 },
          labelType: 'breaking',
          surprise: glSovereign.surprise,
        },
      ],
      flavorHeadline: 'DIGITAL GOLD OFFICIALLY ENTERS THE CENTRAL BANK VAULT',
    },
    {
      day: 26,
      news: [
        {
          headline: 'TESLA ADDS NEW BTC-POWERED COMPUTE CLUSTER — STOCK RALLIES',
          effects: { tesla: 0.14, uranium: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ELON POSTS LASER EYES — STOCK ADDS $60B IN 3 MINUTES',
    },
    {
      day: 27,
      news: [
        {
          headline: 'DEFENSE AND GOLD CATCH ROTATION ON LATE-MONTH HEDGING',
          effects: { defense: 0.10, gold: 0.07, altcoins: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PROS HEDGING THEIR MONSTER MONTH',
    },
    {
      day: 28,
      news: [
        {
          headline: 'LITHIUM AND URANIUM RALLY ON CLEAN ENERGY GRID SPENDING',
          effects: { lithium: 0.12, uranium: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWERING THE NEW DIGITAL FINANCIAL SYSTEM',
    },
    {
      day: 29,
      news: [
        {
          headline: 'G20 ENDORSES GLOBAL TOKENIZED COLLATERAL STANDARDS',
          effects: { btc: 0.09, altcoins: 0.11, nasdaq: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WHO SURVIVED THE GREAT LIQUIDATION?',
    },
    {
      day: 30,
      news: [
        {
          headline: 'FROM 45% STRESS TEST TO NEW HIGHS — CRYPTO SUPERCYCLE LIVES!',
          effects: { btc: 0.07, altcoins: 0.08, gold: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — LEGENDARY RUN FOR THE FEARLESS',
    },
  ],
}

// ============================================================================
// 12. GOLD FEVER & THE COFFEE CRUNCH
// ============================================================================
const gfCoffee = scriptedMarket('Harvest wiped out', 60, 'Rains save crop')
const gfHoax = scriptedMarket('Gold asteroid confirmed', 34, 'Sample debunked') // Surprise 1
const gfOpec = scriptedMarket('OPEC floods market', 38, 'Deep output cut') // Surprise 2
const gfFed = scriptedMarket('Hawkish Fed shakeout', 41, 'Dovish rate cut') // Surprise 3
const gfNuclear = scriptedMarket('Uranium pact signed', 63, 'Talks stall')
const gfSqueeze = scriptedMarket('Hard-asset squeeze', 66, 'Dollar rebounds')
const gfLateFed = scriptedMarket('Shock Fed rate hike', 35, 'Fed holds steady') // Late Day 28 surprise

const GOLD_FEVER: ThemedScenarioDefinition = {
  id: 'gold_fever',
  title: 'Gold Fever & The Coffee Crunch',
  description:
    'Costco gold bars sell out globally, coffee doubles on brutal Brazil frost, an asteroid-gold hoax flash-crashes bullion before snapping back, and hard assets stage an explosive finale.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'CALM OPEN: COSTCO GOLD BARS RESTOCKING QUIETLY NATIONWIDE',
          effects: { gold: 0.03, btc: 0.02, coffee: 0.02 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GRANDMA NOW STACKING 1-OUNCE BARS NEXT TO THE PAPER TOWELS',
    },
    {
      day: 2,
      news: [
        {
          headline: 'METEOROLOGISTS WARN OF WORST BRAZIL & VIETNAM COFFEE FROST IN 30 YEARS',
          effects: { coffee: 0.05 },
          labelType: 'rumor',
          forecast: gfCoffee.forecast,
          watch: 'COFFEE / EMERGING MKT',
        },
        {
          headline: 'URANIUM AND LITHIUM RALLY ON SOVEREIGN STOCKPILING',
          effects: { uranium: 0.11, lithium: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'REAL ASSETS HAVING THEIR MAIN CHARACTER MOMENT',
    },
    {
      day: 3,
      news: [
        {
          headline: 'IMF CONFIRMS HISTORIC CENTRAL BANK GOLD RUSH — BULLION SHATTERS RECORDS!',
          effects: { gold: 0.16, btc: 0.12, altcoins: 0.16, emerging: 0.08, nasdaq: -0.05 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'GOLD BUGS WAITED 40 YEARS TO POST "I TOLD YOU SO"',
    },
    {
      day: 4,
      news: [
        {
          headline: 'AGRONOMISTS WARN OF WIDESPREAD CROP DAMAGE ACROSS MINAS GERAIS',
          effects: { coffee: 0.06 },
          labelType: 'rumor',
          forecast: gfCoffee.forecast,
        },
        {
          headline: 'TESLA SURGES ON STRONG ENERGY STORAGE BACKLOG',
          effects: { tesla: 0.12, lithium: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADERS HOARDING ESPRESSO BEANS LIKE TREASURY BILLS',
    },
    {
      day: 5,
      news: [
        {
          headline: 'COFFEE HARVEST WIPED OUT — FUTURES EXPLODE TO ALL-TIME HIGHS!',
          effects: { coffee: 0.25, emerging: -0.10, gold: 0.05 },
          labelType: 'breaking',
          surprise: gfCoffee.surprise,
        },
      ],
      flavorHeadline: '@LatteKing TURNED $20K INTO $480K ON ARABICA FUTURES',
    },
    {
      day: 6,
      news: [
        {
          headline: 'NVIDIA EARNINGS LIFT TECH SECTOR HIGHER',
          effects: { nasdaq: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TECH CATCHING A BREATHER WHILE COMMODITIES RUN WILD',
    },
    {
      day: 7,
      news: [
        {
          headline: 'DEFENSE ETF CLIMBS ON STRATEGIC RESOURCE PROTECTION MISSIONS',
          effects: { defense: 0.13, oil: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH JUMPS ON BREAKTHROUGH PHARMA TRIAL DATA',
          effects: { biotech: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COMMODITIES, DEFENSE, AND BIOTECH ALL HITTING ON THE SAME DAY',
    },
    {
      day: 8,
      news: [
        {
          headline: 'NASA PROBE DETECTS MASSIVE METALLIC GOLD DEPOSIT ON NEAR-EARTH ASTEROID?',
          effects: { gold: -0.06, btc: 0.05 },
          labelType: 'rumor',
          forecast: gfHoax.forecast,
          watch: 'GOLD / BTC / DEFENSE ETF',
        },
        {
          headline: 'OPEC WARNS GLOBAL OIL INVENTORIES REMAIN CRITICALLY LOW',
          effects: { oil: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SPACE MINING BROS INSISTING GOLD IS GOING TO $100/OZ BY TUESDAY',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 9,
      news: [
        {
          headline: 'LEAKED LAB IMAGE TRIGGERS PANIC ABOUT TRILLION-DOLLAR ASTEROID GOLD',
          effects: { gold: -0.07, btc: 0.04 },
          labelType: 'rumor',
          forecast: gfHoax.forecast,
        },
        {
          headline: 'ALTCOINS CATCH BID ON "ASTEROID-PROOF BITCOIN" MEME',
          effects: { altcoins: 0.16, btc: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRYPTO TWITTER: "YOU CAN\'T MINE 21 MILLION BITCOIN IN SPACE!"',
    },
    {
      day: 10,
      news: [
        {
          headline: 'ASTEROID GOLD REPORT CONFIRMED — GOLD FLASH-CRASHES 20%!',
          effects: { gold: -0.20, defense: 0.10, btc: 0.14, altcoins: 0.19, nasdaq: 0.06 },
          labelType: 'breaking',
          surprise: gfHoax.surprise,
        },
      ],
      flavorHeadline: 'COSTCO RETURN LINES WRAPPING AROUND THE ENTIRE PARKING LOT',
      encounter: 'shitcoin',
    },
    {
      day: 11,
      news: [
        {
          headline: 'MINING ENGINEERS: "ACTUALLY IT COSTS $8 TRILLION TO BRING IT BACK" — GOLD SNAPS BACK!',
          effects: { gold: 0.19, emerging: 0.07 },
          labelType: 'breaking',
        },
        {
          headline: 'TESLA RECALL HEADLINE TRIGGERS BRIEF EV DIP',
          effects: { tesla: -0.11, lithium: -0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'THE GREATEST TWO-DAY COMMODITY FAKEOUT IN HUMAN HISTORY',
    },
    {
      day: 12,
      news: [
        {
          headline: 'OPEC CALLS SURPRISE WEEKEND MEETING AS CRUDE NEARS $105',
          effects: { oil: 0.04 },
          labelType: 'rumor',
          forecast: gfOpec.forecast,
          watch: 'OIL / NASDAQ / EMERGING MKT',
        },
        {
          headline: 'COFFEE COOLS SLIGHTLY AS ROASTERS RELEASE RESERVE STOCKPILES',
          effects: { coffee: -0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADERS ASSUMING OPEC WILL CUT — HUGE SURPRISE BREWING',
    },
    {
      day: 13,
      news: [
        {
          headline: 'RIFT REPORTED INSIDE OPEC OVER MARKET SHARE AND QUOTAS',
          effects: { oil: -0.05, emerging: 0.05 },
          labelType: 'rumor',
          forecast: gfOpec.forecast,
        },
        {
          headline: 'GOLD BULLS BACK ON TOP AS VAULTS REFILL',
          effects: { gold: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WHENEVER CARTELS ARGUE, OIL TRADERS GET WHIPLASH',
    },
    {
      day: 14,
      news: [
        {
          headline: 'OPEC BREAKS RANKS & FLOODS MARKET — CRUDE CRASHES, TECH RALLIES!',
          effects: { oil: -0.22, nasdaq: 0.14, emerging: 0.14, tesla: 0.12 },
          labelType: 'breaking',
          surprise: gfOpec.surprise,
        },
      ],
      flavorHeadline: 'AIRLINES POPPING CHAMPAGNE WHILE OIL BULLS CRY',
    },
    {
      day: 15,
      news: [
        {
          headline: 'FED MEETING TOMORROW — MARKETS BETTING ON DOVISH COMMODITY-COOLING CUT',
          effects: { nasdaq: 0.04, gold: 0.03 },
          labelType: 'rumor',
          forecast: gfFed.forecast,
          watch: 'GOLD / NASDAQ / BTC',
        },
        {
          headline: 'FDA APPROVAL LIFTS BIOTECH SECTOR',
          effects: { biotech: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL PREPARING A PLOT TWIST FOR OVERCONFIDENT BULLS',
    },
    {
      day: 16,
      news: [
        {
          headline: 'CPI CORE SERVICES PRINT COMES IN STUBBORNLY HIGH',
          effects: { gold: -0.03, nasdaq: -0.04 },
          labelType: 'rumor',
          forecast: gfFed.forecast,
        },
        {
          headline: 'DEFENSE ETF PULLS BACK ON DIPLOMATIC PROGRESS',
          effects: { defense: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'FED WATCHERS REFRESHING DOT PLOTS LIKE IT\'S A VIDEO GAME',
    },
    {
      day: 17,
      news: [
        {
          headline: 'HAWKISH FED SHAKEOUT! HIGHER FOR LONGER SLAMS METALS & CRYPTO!',
          effects: { gold: -0.14, btc: -0.15, altcoins: -0.20, nasdaq: -0.12, emerging: -0.10 },
          labelType: 'breaking',
          surprise: gfFed.surprise,
        },
      ],
      flavorHeadline: 'OH, POWELL REALLY WOKE UP AND CHOSE VIOLENCE TODAY',
    },
    {
      day: 18,
      news: [
        {
          headline: 'NUCLEAR SUMMIT ANNOUNCED — RUMORS OF GLOBAL URANIUM SUPPLY PACT',
          effects: { uranium: 0.05 },
          labelType: 'rumor',
          forecast: gfNuclear.forecast,
          watch: 'URANIUM / DEFENSE ETF',
        },
        {
          headline: 'COFFEE SURGES BACK ON SHIPPING DELAYS OUT OF SANTOS PORT',
          effects: { coffee: 0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COFFEE STILL REFUSING TO DROP BELOW $7',
      encounter: 'tax',
    },
    {
      day: 19,
      news: [
        {
          headline: 'UTILITIES SIGN 15-YEAR ENRICHMENT DEALS AHEAD OF SUMMIT',
          effects: { uranium: 0.07, lithium: 0.05 },
          labelType: 'rumor',
          forecast: gfNuclear.forecast,
        },
        {
          headline: 'OIL BOUNCES ON ASIAN REFINERY DEMAND',
          effects: { oil: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'REAL ASSETS ARE THE ONLY GAME IN TOWN',
    },
    {
      day: 20,
      news: [
        {
          headline: 'GLOBAL URANIUM SUPPLY PACT SIGNED — NUCLEAR & DEFENSE SURGE!',
          effects: { uranium: 0.21, defense: 0.12, lithium: 0.09 },
          labelType: 'breaking',
          surprise: gfNuclear.surprise,
        },
      ],
      flavorHeadline: 'URANIUM JUST PRINTED ANOTHER LIFETIME HIGH',
    },
    {
      day: 21,
      news: [
        {
          headline: 'SEC APPROVES SPOT COMMODITY-BACKED CRYPTO ETF',
          effects: { btc: 0.16, altcoins: 0.20, gold: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH DIPS ON PROFIT TAKING',
          effects: { biotech: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GOLD-BACKED BITCOIN? THE INTERNET JUST BROKE',
    },
    {
      day: 22,
      news: [
        {
          headline: 'TESLA REPORTS RECORD DELIVERIES — SHARES & LITHIUM SOAR',
          effects: { tesla: 0.18, lithium: 0.13, nasdaq: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERYTHING GOING BACK UP FASTER THAN IT FELL',
    },
    {
      day: 23,
      news: [
        {
          headline: 'DOLLAR SLIPS — TALK OF HISTORIC HARD-ASSET SUPER-SQUEEZE!',
          effects: { gold: 0.04, btc: 0.04, oil: 0.03 },
          labelType: 'rumor',
          forecast: gfSqueeze.forecast,
          watch: 'GOLD / BTC / OIL / LITHIUM',
        },
        {
          headline: 'DEFENSE WINS ARCTIC MINERALS SECURITY CONTRACT',
          effects: { defense: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SOVEREIGN FUNDS RACING FOR ANYTHING YOU CAN\'T PRINT',
    },
    {
      day: 24,
      news: [
        {
          headline: 'CENTRAL BANKS REPORT BIGGEST SINGLE-WEEK GOLD ORDER SINCE 1971',
          effects: { gold: 0.06, emerging: 0.06 },
          labelType: 'rumor',
          forecast: gfSqueeze.forecast,
        },
        {
          headline: 'ALTCOINS PULL BACK ON BRIEF LEVERAGE RESET',
          effects: { altcoins: -0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SHORTS SWEATING THROUGH THEIR PATAGONIA VESTS',
    },
    {
      day: 25,
      news: [
        {
          headline: 'HARD-ASSET SUPER-SQUEEZE ERUPTS! GOLD, BTC, OIL & COFFEE EXPLODE!',
          effects: { gold: 0.16, btc: 0.16, altcoins: 0.21, oil: 0.14, coffee: 0.14, lithium: 0.12 },
          labelType: 'breaking',
          surprise: gfSqueeze.surprise,
        },
      ],
      flavorHeadline: 'FIAT JUST LOST A 12-ROUND HEAVYWEIGHT FIGHT',
    },
    {
      day: 26,
      news: [
        {
          headline: 'TECH REBOUNDS ON AI CHIP & ROBOTICS EARNINGS',
          effects: { nasdaq: 0.12, tesla: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'URANIUM COOLS ON PROFIT TAKING',
          effects: { uranium: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ROTATION NATION — ALWAYS KEEP DRY POWDER',
      encounter: 'sec',
    },
    {
      day: 27,
      news: [
        {
          headline: 'SURPRISE FED MINUTES HINT AT EMERGENCY INFLATION RATE HIKE!',
          effects: { gold: -0.05, btc: -0.04, nasdaq: -0.03 },
          labelType: 'rumor',
          forecast: gfLateFed.forecast,
          watch: 'GOLD / BTC / NASDAQ',
        },
      ],
      flavorHeadline: 'BULLS LAUGHING OFF HAWKISH TALK — FAMOUS LAST WORDS',
    },
    {
      day: 28,
      news: [
        {
          headline: 'SHOCK HAWKISH FED HIKE AMBUSHES METALS, CRYPTO & TECH!',
          effects: { gold: -0.16, btc: -0.17, altcoins: -0.21, nasdaq: -0.14, emerging: -0.10 },
          labelType: 'breaking',
          surprise: gfLateFed.surprise,
        },
      ],
      flavorHeadline: 'DAY-28 AMBUSH! HARD ASSETS & CRYPTO GOT CLOTHESLINED',
    },
    {
      day: 29,
      news: [
        {
          headline: 'GOLD & BTC CONSOLIDATE AT HISTORIC NEW HIGHS',
          effects: { gold: 0.06, btc: 0.07, nasdaq: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COSTCO OFFICIALLY OUT OF GOLD, SILVER, AND HOT DOGS',
    },
    {
      day: 30,
      news: [
        {
          headline: 'GOLD FEVER & THE COFFEE CRUNCH ENDS — HARD ASSETS CROWNED!',
          effects: { gold: 0.06, coffee: 0.05, btc: 0.05, uranium: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — REAL STUFF WON THE MONTH',
    },
  ],
}

export const THEMED_SCENARIOS_PART_4: ThemedScenarioDefinition[] = [
  OZEMPIC_ECONOMY,
  THE_GREAT_LIQUIDATION,
  GOLD_FEVER,
]
