import { scriptedMarket } from '../predictionMarket'
import type { ThemedScenarioDefinition } from './themedScenariosPart1'

// ============================================================================
// 4. THE LONGEVITY BOOM
// ============================================================================
const lgMerger = scriptedMarket('$120B pharma merger', 60, 'Antitrust block')
const lgSafety = scriptedMarket('Side effects halt trial', 36, 'Safety cleared') // Surprise
const lgFed = scriptedMarket('Fed cuts 25bps', 62, 'Fed holds')
const lgTesla = scriptedMarket('Neuralink cleared', 41, 'FDA rejects') // Surprise
const lgFinalFda = scriptedMarket('Full longevity approval', 66, 'More studies')
const lgEarlyLab = scriptedMarket('Phase-2 beats target', 61, 'Mixed data') // Starts Day 3

const THE_LONGEVITY_BOOM: ThemedScenarioDefinition = {
  id: 'the_longevity_boom',
  title: 'The Longevity Boom',
  description:
    'Anti-aging gene therapy ignites a historic biotech mania, complete with mega-mergers, a mid-run clinical trial scare, and an AI-powered healthcare renaissance.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'QUIET WEEK OPEN: BIOTECH INVESTORS AWAIT MEDICAL CONFERENCE DATA',
          effects: { biotech: 0.03, nasdaq: 0.01 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BILLIONAIRES NOW MEASURING NET WORTH IN EXTRA DECADES OF LIFE',
    },
    {
      day: 2,
      news: [
        {
          headline: 'COFFEE EDGES HIGHER ON WELLNESS STUDY IN THIN TRADING',
          effects: { coffee: 0.04, gold: 0.01 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COFFEE DRINKERS IMMEDIATELY FEEL VINDICATED FOR DRINKING 6 CUPS A DAY',
    },
    {
      day: 3,
      news: [
        {
          headline: 'FDA GRANTS BREAKTHROUGH FAST-TRACK TO ANTI-AGING THERAPY — BIOTECH PARABOLIC',
          effects: { biotech: 0.22, nasdaq: 0.08, gold: -0.04 },
          labelType: 'breaking',
        },
        {
          headline: 'SECOND LONGEVITY LAB TEASES PHASE-2 READOUT TOMORROW',
          effects: { biotech: 0.03 },
          labelType: 'rumor',
          forecast: lgEarlyLab.forecast,
          watch: 'BIOTECH ETF / NASDAQ',
        },
      ],
      flavorHeadline: '@BioBro88 JUST MADE $3.9M ON BIOTECH BEFORE BREAKFAST',
    },
    {
      day: 4,
      news: [
        {
          headline: 'PHASE-2 LONGEVITY DATA BEATS TARGET — AI & CRYPTO HEALTH TOKENS RIP!',
          effects: { nasdaq: 0.12, uranium: 0.08, altcoins: 0.16, btc: 0.08 },
          labelType: 'breaking',
          surprise: lgEarlyLab.surprise,
        },
      ],
      flavorHeadline: 'EVERY CRYPTO BRO NOW TAKING 47 SUPPLEMENTS BEFORE MARKET OPEN',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 5,
      news: [
        {
          headline: 'RUMORS OF $120B MEGA-PHARMA BID FOR LEADING LONGEVITY LAB',
          effects: { biotech: 0.05 },
          labelType: 'rumor',
          forecast: lgMerger.forecast,
          watch: 'BIOTECH ETF',
        },
        {
          headline: 'OPEC CUTS CRUDE OUTPUT SLIGHTLY TO SUPPORT PRICES',
          effects: { oil: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'INVESTMENT BANKERS FIGHTING OVER WHO GETS TO ADVISE ON IMMORTALITY',
    },
    {
      day: 6,
      news: [
        {
          headline: 'BOARD OF DIRECTORS MEETS OVER WEEKEND ON PHARMA BUYOUT OFFER',
          effects: { biotech: 0.06, nasdaq: 0.03 },
          labelType: 'rumor',
          forecast: lgMerger.forecast,
        },
        {
          headline: 'LITHIUM GAINS ON MEDICAL WEARABLE BATTERY DEMAND',
          effects: { lithium: 0.11, tesla: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIOTECH ANALYSTS SUDDENLY FAMOUS ON TIKTOK',
    },
    {
      day: 7,
      news: [
        {
          headline: 'HISTORIC $120B PHARMA MERGER CONFIRMED — BIOTECH ETF SURGES',
          effects: { biotech: 0.18, nasdaq: 0.07, emerging: 0.06 },
          labelType: 'breaking',
          surprise: lgMerger.surprise,
        },
      ],
      flavorHeadline: 'CEOS SIGNING MERGER PAPERS WHILE HOOKED UP TO VITAMIN IV DRIPS',
      encounter: 'kidney',
    },
    {
      day: 8,
      news: [
        {
          headline: 'MILITARY RESEARCHERS EXPLORE LONGEVITY TECH — DEFENSE BID RISES',
          effects: { defense: 0.12, uranium: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'WHISTLEBLOWER ALLEGES UNREPORTED SIDE EFFECTS IN LONGEVITY TRIAL',
          effects: { biotech: -0.06 },
          labelType: 'rumor',
          forecast: lgSafety.forecast,
          watch: 'BIOTECH ETF / GOLD',
        },
      ],
      flavorHeadline: 'SHORT SELLERS CIRCLING BIOTECH LIKE SHARKS',
    },
    {
      day: 9,
      news: [
        {
          headline: 'FDA CONVENES EMERGENCY SAFETY HEARING ON ANTI-AGING DRUG',
          effects: { biotech: -0.07, nasdaq: -0.03 },
          labelType: 'rumor',
          forecast: lgSafety.forecast,
        },
        {
          headline: 'CENTRAL BANKS BOOST GOLD RESERVES ON EQUITY VOLATILITY',
          effects: { gold: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JIM CRAMER JUST CALLED BIOTECH "THE SAFEST TRADE IN AMERICA"',
    },
    {
      day: 10,
      news: [
        {
          headline: 'CLINICAL TRIAL HALTED OVER SEVERE SIDE EFFECTS — BIOTECH CRASHES!',
          effects: { biotech: -0.26, nasdaq: -0.09, altcoins: -0.14, gold: 0.11 },
          labelType: 'breaking',
          surprise: lgSafety.surprise,
        },
        {
          headline: 'SAFE-HAVEN ROTATION LIFTS GOLD AND DEFENSE',
          effects: { defense: 0.08 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: '@MoonMan_la JUST LOST $15M ON BIOTECH IN ONE CANDLE',
    },
    {
      day: 11,
      news: [
        {
          headline: 'CONGRESS DEMANDS INVESTIGATION INTO BIOTECH INSIDER TRADING',
          effects: { biotech: -0.09, nasdaq: -0.04 },
          labelType: 'developing',
        },
        {
          headline: 'OIL JUMPS ON PIPELINE MAINTENANCE DISRUPTION',
          effects: { oil: 0.13, emerging: -0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIOTECH EXECUTIVES SUDDENLY CANT REMEMBER THEIR PASSWORDS',
    },
    {
      day: 12,
      news: [
        {
          headline: 'BTC CATCHES STRONG BID AS CAPITAL ROTATES OUT OF PHARMA',
          effects: { btc: 0.14, altcoins: 0.16 },
          labelType: 'news',
        },
        {
          headline: 'TESLA REPORTS RECORD QUARTERLY DELIVERIES — EV STOCKS RIP',
          effects: { tesla: 0.15, lithium: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WHEN IN DOUBT, RETAIL ROTATES STRAIGHT BACK TO TESLA AND BITCOIN',
    },
    {
      day: 13,
      news: [
        {
          headline: 'CPI INFLATION COOLS BELOW FORECASTS — RATE CUT ODDS JUMP',
          effects: { nasdaq: 0.10, emerging: 0.09, gold: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BOND TRADERS BREATHE FIRST SIGH OF RELIEF ALL MONTH',
    },
    {
      day: 14,
      news: [
        {
          headline: 'FED MEETING TOMORROW — POWELL EXPECTED TO SIGNAL EASING',
          effects: { nasdaq: 0.03, btc: 0.04 },
          labelType: 'rumor',
          forecast: lgFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'NUCLEAR ENERGY BILL WINS KEY COMMITTEE VOTE FOR LAB POWER GRIDS',
          effects: { uranium: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL PREPARING TO DROP THE MOST DOVISH SPEECH OF HIS CAREER',
      encounter: 'sec',
    },
    {
      day: 15,
      news: [
        {
          headline: 'FED DELIVERS 25BPS RATE CUT — GROWTH SECTORS SURGE',
          effects: { nasdaq: 0.14, btc: 0.13, altcoins: 0.18, biotech: 0.11, emerging: 0.09 },
          labelType: 'breaking',
          surprise: lgFed.surprise,
        },
      ],
      flavorHeadline: 'RISK-ON PARTY BACK IN FULL SWING ON WALL STREET',
    },
    {
      day: 16,
      news: [
        {
          headline: 'BRAZIL COFFEE CROP REBOUNDS — FUTURES SLIDE',
          effects: { coffee: -0.14 },
          labelType: 'news',
        },
        {
          headline: 'SECOND-GEN LONGEVITY LAB PUBLISHES CLEAN PEER-REVIEWED DATA',
          effects: { biotech: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'IMMORTALITY IS BACK ON THE MENU, BOYS',
    },
    {
      day: 17,
      news: [
        {
          headline: 'FDA REVIEWS TESLA-LINKED NEURAL INTERFACE FOR HUMAN EXPANSION',
          effects: { tesla: 0.05, biotech: 0.04 },
          labelType: 'rumor',
          forecast: lgTesla.forecast,
          watch: 'TESLA / BIOTECH ETF',
        },
        {
          headline: 'OPEC BOOSTS EXPORTS — CRUDE COOLS',
          effects: { oil: -0.12, nasdaq: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ELON SAYS BRAIN CHIPS WILL LET YOU TRADE OPTIONS WHILE ASLEEP',
    },
    {
      day: 18,
      news: [
        {
          headline: 'FDA CLEARS NEURAL INTERFACE FOR COMMERCIAL TRIALS — TESLA EXPLODES!',
          effects: { tesla: 0.21, biotech: 0.14, nasdaq: 0.08, lithium: 0.07 },
          labelType: 'breaking',
          surprise: lgTesla.surprise,
        },
      ],
      flavorHeadline: 'CYBERPUNK 2077 WAS ACTUALLY A DOCUMENTARY',
    },
    {
      day: 19,
      news: [
        {
          headline: 'CRYPTO WHALE DUMPS INTO STRENGTH — BTC AND ALTS PULL BACK',
          effects: { btc: -0.13, altcoins: -0.17 },
          labelType: 'news',
        },
        {
          headline: 'GOLD SHINES ON GLOBAL FISCAL DEFICIT WORRIES',
          effects: { gold: 0.09, defense: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WHALES TAKING PROFITS TO BUY LONGEVITY CLINIC MEMBERSHIPS',
    },
    {
      day: 20,
      news: [
        {
          headline: 'EMERGING MARKET GENERIC PHARMA MAKERS SIGN GLOBAL LICENSING DEALS',
          effects: { emerging: 0.14, biotech: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'LITHIUM DIPS ON NEW BATTERY RECYCLING BREAKTHROUGH',
          effects: { lithium: -0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MEDICAL TOURISM FLIGHTS BOOKED SOLID THROUGH 2029',
    },
    {
      day: 21,
      news: [
        {
          headline: 'NVIDIA AI HEALTHCARE REVENUE DOUBLES QUARTER-OVER-QUARTER',
          effects: { nasdaq: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIOTECH TRADERS HOLDING THEIR BREATH FOR THE FINAL VERDICT',
    },
    {
      day: 22,
      news: [
        {
          headline: 'URANIUM CLIMBS ON HOSPITAL AND RESEARCH REACTOR ORDERS',
          effects: { uranium: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BOOKMAKERS WATCHING THE CLOCK — BIG FINAL WEEK AHEAD',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 23,
      news: [
        {
          headline: 'MAJOR INSURERS PRICE IN MULTI-DECADE LONGEVITY DEMAND',
          effects: { biotech: 0.11, emerging: 0.08, gold: -0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'FRONT PAGE OF EVERY NEWSPAPER ON PLANET EARTH',
    },
    {
      day: 24,
      news: [
        {
          headline: 'SEC APPROVES BITCOIN ETF EXPANSION — CRYPTO ROARS BACK',
          effects: { btc: 0.16, altcoins: 0.20 },
          labelType: 'news',
        },
        {
          headline: 'OIL BOUNCES ON SURGING GLOBAL TRAVEL DEMAND',
          effects: { oil: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'RETIREES REALIZING THEY NEED WAY MORE MONEY FOR A 120-YEAR LIFESPAN',
    },
    {
      day: 25,
      news: [
        {
          headline: 'DEFENSE CONTRACTORS WIN BIO-SECURITY INFRASTRUCTURE BILL',
          effects: { defense: 0.12 },
          labelType: 'news',
        },
        {
          headline: 'TESLA PULLS BACK ON PROFIT TAKING AFTER MASSIVE RUN',
          effects: { tesla: -0.10, lithium: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PORTFOLIO MANAGERS REBALANCING BEFORE MONTH-END',
      encounter: 'tax',
    },
    {
      day: 26,
      news: [
        {
          headline: 'COFFEE SURGES AS PREMIUM WELLNESS BLENDS SELL OUT GLOBALLY',
          effects: { coffee: 0.15 },
          labelType: 'news',
        },
        {
          headline: 'GOLD STEADIES ON STEADY CENTRAL BANK BUYING',
          effects: { gold: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MUSHROOM-INFUSED LONGEVITY ESPRESSO NOW TRADING LIKE LIQUID GOLD',
    },
    {
      day: 27,
      news: [
        {
          headline: 'PHARMA GIANTS LAUNCH MASS PRODUCTION — BIOTECH CONSOLIDATES',
          effects: { biotech: -0.07, nasdaq: 0.07, emerging: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BUY THE RUMOR, SELL THE NEWS — EVEN FOR IMMORTALITY',
    },
    {
      day: 28,
      news: [
        {
          headline: 'REVISED LONGEVITY THERAPY RETURNS TO FDA FOR FINAL BUZZER-BEATER VOTE!',
          effects: { biotech: 0.04, nasdaq: 0.03 },
          labelType: 'rumor',
          forecast: lgFinalFda.forecast,
          watch: 'BIOTECH ETF / NASDAQ',
        },
      ],
      flavorHeadline: 'INDUSTRIAL METALS QUIET — ALL EYES ON THE FINAL 48 HOURS',
    },
    {
      day: 29,
      news: [
        {
          headline: 'INDEPENDENT MEDICAL BOARD ENDORSES REVISED LONGEVITY PROTOCOL',
          effects: { biotech: 0.05, btc: 0.05 },
          labelType: 'rumor',
          forecast: lgFinalFda.forecast,
        },
      ],
      flavorHeadline: 'BOOKMAKERS PUT FINAL APPROVAL ODDS AT 66% — DAY 30 DECIDES IT ALL',
    },
    {
      day: 30,
      news: [
        {
          headline: 'DAY-30 BUZZER-BEATER: FDA GRANTS FULL ANTI-AGING APPROVAL!',
          effects: { biotech: 0.20, nasdaq: 0.09, emerging: 0.08, tesla: 0.05 },
          labelType: 'breaking',
          surprise: lgFinalFda.surprise,
        },
      ],
      flavorHeadline: 'MAY YOUR PORTFOLIO LIVE AS LONG AS YOU DO',
    },
  ],
}

// ============================================================================
// 5. BANK RUN 2.0
// ============================================================================
const brBackstop = scriptedMarket('Treasury backstop', 65, 'No bailout')
const brCpi = scriptedMarket('Stagflation shock', 38, 'CPI cools') // Surprise
const brFed = scriptedMarket('Emergency 75bps cut', 60, 'Fed holds')
const brStimulus = scriptedMarket('Bailout bill passes', 42, 'Congress deadlocks') // Surprise
const brGold = scriptedMarket('Central bank buying', 64, 'Gold selloff')
const brEuro = scriptedMarket('Euro bank contagion', 38, 'Contained cleanly') // Late Day 28 surprise

const BANK_RUN_2: ThemedScenarioDefinition = {
  id: 'bank_run_2',
  title: 'Bank Run 2.0',
  description:
    'Regional bank failures trigger a flight to gold and Bitcoin, a stagflation ambush, and an emergency Fed rescue that rewards nimble crisis traders.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'BREAKING DAY 1: FDIC SEIZES MAJOR BANK — CONTAGION CRASHES MARKETS!',
          effects: { nasdaq: -0.16, emerging: -0.13, tesla: -0.11, gold: 0.13, btc: 0.11 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'BANK RUNS NOW HAPPEN IN 4 MINUTES ON A SMARTPHONE APP',
    },
    {
      day: 2,
      news: [
        {
          headline: 'TREASURY AND FED ENTER EMERGENCY TALKS ON DEPOSIT BACKSTOP',
          effects: { nasdaq: 0.03, gold: 0.03 },
          labelType: 'rumor',
          forecast: brBackstop.forecast,
          watch: 'NASDAQ / GOLD / BTC',
        },
        {
          headline: 'TRADERS ROTATE INTO PHYSICAL GOLD AND SELF-CUSTODY BITCOIN',
          effects: { btc: 0.07, gold: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BANK CEO TWEETS "LIQUIDITY IS STRONG" — SHARES DROP 40%',
    },
    {
      day: 3,
      news: [
        {
          headline: 'DEFENSE AND OIL HOLD STEADY AS EQUITY LIQUIDATIONS HIT TECH',
          effects: { defense: 0.06, oil: -0.06, emerging: -0.04 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: '2008 FLASHBACKS HITTING EVERY TRADING DESK IN MANHATTAN',
    },
    {
      day: 4,
      news: [
        {
          headline: 'BIOTECH DIPS ON CREDIT CRUNCH FEARS FOR SMALL LABS',
          effects: { biotech: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TREASURY LIGHTS STAY ON PAST 3AM — PIZZA DELIVERIES SPIKE',
    },
    {
      day: 5,
      news: [
        {
          headline: 'TREASURY ANNOUNCES FULL DEPOSIT BACKSTOP — BANK RUN CONTAINED',
          effects: { nasdaq: 0.15, emerging: 0.11, tesla: 0.12, biotech: 0.10, gold: -0.06 },
          labelType: 'breaking',
          surprise: brBackstop.surprise,
        },
        {
          headline: 'BTC SURGES ON "MONEY PRINTER BACK ON" NARRATIVE',
          effects: { btc: 0.14, altcoins: 0.18 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DEPOSITORS CHEERING WHILE TAXPAYERS CHECK THEIR RECEIPTS',
    },
    {
      day: 6,
      news: [
        {
          headline: 'RELIEF RALLY LIFTS TECH AND LITHIUM AS CREDIT MARKETS THAW',
          effects: { nasdaq: 0.08, lithium: 0.12, uranium: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'OPEC HOLDS OUTPUT TIGHT — OIL RECOVERS',
          effects: { oil: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET ALREADY FORGOT THERE WAS A BANK CRISIS ON TUESDAY',
    },
    {
      day: 7,
      news: [
        {
          headline: 'WHISPERS ON TRADING DESKS AHEAD OF TOMORROW\'S CPI INFLATION PRINT',
          effects: { nasdaq: -0.02, gold: 0.02 },
          labelType: 'rumor',
          forecast: brCpi.forecast,
          watch: 'NASDAQ / GOLD / OIL',
        },
        {
          headline: 'BRAZIL COFFEE FROST SPARKS COMMODITY SPIKE',
          effects: { coffee: 0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADERS PRAYING FOR ONE BORING DAY — DENIED',
    },
    {
      day: 8,
      news: [
        {
          headline: 'STAGFLATION SHOCK: CPI SURGES WHILE BANK LENDING FREEZES!',
          effects: { nasdaq: -0.15, emerging: -0.11, btc: -0.10, altcoins: -0.15, gold: 0.12, oil: 0.09 },
          labelType: 'breaking',
          surprise: brCpi.surprise,
        },
      ],
      flavorHeadline: 'THE WORD "STAGFLATION" JUST HIT #1 TRENDING WORLDWIDE',
    },
    {
      day: 9,
      news: [
        {
          headline: 'EUROPEAN LENDER WARNS OF BAD LOAN EXPOSURE — SAFE HAVENS RALLY',
          effects: { gold: 0.09, defense: 0.09, emerging: -0.08 },
          labelType: 'developing',
        },
        {
          headline: 'CRYPTO EXCHANGE FACES BRIEF WITHDRAWAL QUEUE — FEAR LINGERS',
          effects: { btc: -0.08, altcoins: -0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GOLD BUGS DOING VICTORY LAPS AROUND WALL STREET',
    },
    {
      day: 10,
      news: [
        {
          headline: 'DEFENSE BUDGET EXPANDS AMID GLOBAL ECONOMIC INSTABILITY',
          effects: { defense: 0.12, uranium: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'TESLA SLASHES PRICES TO BOOST DEMAND — MARGINS SQUEEZED',
          effects: { tesla: -0.12, lithium: -0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ZERO-PERCENT FINANCING IS BACK ON THE MENU',
    },
    {
      day: 11,
      news: [
        {
          headline: 'EMERGENCY FED MEETING CALLED — WALL STREET DEMANDS 75BPS CUT',
          effects: { nasdaq: 0.04, btc: 0.05 },
          labelType: 'rumor',
          forecast: brFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'FDA FAST-TRACKS NEW CARDIAC DRUG — BIOTECH BOUNCES',
          effects: { biotech: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADERS STARING AT THE FED LIVESTREAM LIKE IT IS THE SUPER BOWL',
      encounter: 'tax',
    },
    {
      day: 12,
      news: [
        {
          headline: 'BOND MARKET PRICES 60% CHANCE OF EMERGENCY 75BPS FED CUT',
          effects: { nasdaq: 0.05, gold: 0.04, btc: 0.06 },
          labelType: 'rumor',
          forecast: brFed.forecast,
        },
        {
          headline: 'OIL DIPS ON GLOBAL GROWTH SLOWDOWN CONCERNS',
          effects: { oil: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL ABOUT TO HIT THE BIG RED LIQUIDITY BUTTON',
    },
    {
      day: 13,
      news: [
        {
          headline: 'FED DELIVERS EMERGENCY 75BPS RATE CUT — LIQUIDITY FLOODGATES OPEN!',
          effects: { nasdaq: 0.18, btc: 0.19, altcoins: 0.24, gold: 0.09, tesla: 0.15, emerging: 0.12 },
          labelType: 'breaking',
          surprise: brFed.surprise,
        },
      ],
      flavorHeadline: 'JEROME POWELL JUST SAVED HALF THE HEDGE FUNDS ON EARTH',
    },
    {
      day: 14,
      news: [
        {
          headline: 'CRYPTO RECLAIMS DIGITAL SAFE-HAVEN CROWN — RECORD ETF INFLOWS',
          effects: { btc: 0.11, altcoins: 0.15 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE COOLS AS GLOBAL SHIPPING NORMALIZES',
          effects: { coffee: -0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BITCOIN AND GOLD BOTH AT ALL-TIME HIGHS — FIAT IN SHAMBLES',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 15,
      news: [
        {
          headline: 'CONGRESS ENTERS LATE-NIGHT TALKS ON $1.5T BANKING STABILIZATION BILL',
          effects: { nasdaq: 0.03, emerging: 0.03 },
          labelType: 'rumor',
          forecast: brStimulus.forecast,
          watch: 'NASDAQ / EMERGING MKT / GOLD',
        },
        {
          headline: 'NVIDIA EARNINGS CRUSH EXPECTATIONS — AI CAPEX UNFAZED BY BANKS',
          effects: { nasdaq: 0.11, uranium: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POLITICIANS ARGUING ON LIVE TV WHILE MARKETS WATCH EVERY WORD',
    },
    {
      day: 16,
      news: [
        {
          headline: 'PARTISAN STANDOFF THREATENS TO SINK STABILIZATION BILL',
          effects: { nasdaq: -0.04, gold: 0.04 },
          labelType: 'rumor',
          forecast: brStimulus.forecast,
        },
        {
          headline: 'OPEC ANNOUNCES SURPRISE PRODUCTION CUT — OIL SPIKES',
          effects: { oil: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PREDICTION MARKETS GIVE CONGRESS ONLY A 42% CHANCE OF DOING ITS JOB',
    },
    {
      day: 17,
      news: [
        {
          headline: 'SURPRISE MIDNIGHT DEAL: $1.5T STABILIZATION & STIMULUS BILL PASSES!',
          effects: { nasdaq: 0.15, emerging: 0.14, tesla: 0.11, lithium: 0.12, gold: 0.05 },
          labelType: 'breaking',
          surprise: brStimulus.surprise,
        },
      ],
      flavorHeadline: 'NEVER BET AGAINST CONGRESS PRINTING MONEY AT 2AM',
    },
    {
      day: 18,
      news: [
        {
          headline: 'MEGA-BANKS ACQUIRE DISTRESSED REGIONAL ASSETS FOR PENNIES ON THE DOLLAR',
          effects: { nasdaq: 0.08, emerging: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE ETF DIPS AS RISK APPETITE SHIFTS TO GROWTH',
          effects: { defense: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JAMIE DIMON JUST BOUGHT THREE MORE BANKS BEFORE LUNCH',
    },
    {
      day: 19,
      news: [
        {
          headline: 'PROFIT-TAKING HITS CRYPTO AFTER MASSIVE LIQUIDITY RALLY',
          effects: { btc: -0.12, altcoins: -0.16 },
          labelType: 'news',
        },
        {
          headline: 'URANIUM RALLIES ON NEW ENERGY INFRASTRUCTURE FUNDING',
          effects: { uranium: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'OVER-LEVERAGED TRADERS LEARN ABOUT FUNDING RATES THE HARD WAY',
    },
    {
      day: 20,
      news: [
        {
          headline: 'CENTRAL BANKS SIGNAL RECORD QUARTERLY GOLD PURCHASES?',
          effects: { gold: 0.04 },
          labelType: 'rumor',
          forecast: brGold.forecast,
          watch: 'GOLD / BTC',
        },
        {
          headline: 'BIOTECH SURGES ON CANCER IMMUNOTHERAPY BREAKTHROUGH',
          effects: { biotech: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'VAULTS IN ZURICH AND SINGAPORE RUNNING OUT OF SHELF SPACE',
    },
    {
      day: 21,
      news: [
        {
          headline: 'IMF CONFIRMS HISTORIC CENTRAL BANK GOLD BUYING SPREE — GOLD SURGES',
          effects: { gold: 0.15, btc: 0.08, emerging: 0.06 },
          labelType: 'breaking',
          surprise: brGold.surprise,
        },
      ],
      flavorHeadline: 'GOLD BAR SALES AT COSTCO SELL OUT IN 11 MINUTES',
    },
    {
      day: 22,
      news: [
        {
          headline: 'TESLA UNVEILS AUTONOMOUS FLEET PARTNERSHIP — SHARES JUMP',
          effects: { tesla: 0.15, lithium: 0.11 },
          labelType: 'news',
        },
        {
          headline: 'OIL PULLS BACK AS US SHALE OUTPUT HITS RECORD',
          effects: { oil: -0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SHALE DRILLERS QUIETLY PUMPING LIKE THERE IS NO TOMORROW',
    },
    {
      day: 23,
      news: [
        {
          headline: 'SOVEREIGN BTC ADOPTION RUMORS LIFT CRYPTO MARKETS',
          effects: { btc: 0.13, altcoins: 0.17 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE RALLIES ON STRONG GLOBAL RETAIL DEMAND',
          effects: { coffee: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'FINANCE BRO PODCASTS BACK TO 3-HOUR EPISODES ON SOUND MONEY',
    },
    {
      day: 24,
      news: [
        {
          headline: 'BANK STRESS TESTS PASS WITH FLYING COLORS — CRISIS OFFICIALLY OVER',
          effects: { nasdaq: 0.10, emerging: 0.09, gold: -0.06 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'REGIONAL BANK STOCKS CELEBRATING LIKE THEY WON THE WORLD CUP',
      encounter: 'shitcoin',
    },
    {
      day: 25,
      news: [
        {
          headline: 'DEFENSE SECURES NATO MODERNIZATION CONTRACT',
          effects: { defense: 0.13 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH COOLS ON MINOR PROFIT TAKING',
          effects: { biotech: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ROTATION NATION — NO SECTOR STAYS HOT FOREVER',
    },
    {
      day: 26,
      news: [
        {
          headline: 'CPI FALLS SHARPLY — STAGFLATION FEARS EVAPORATE',
          effects: { nasdaq: 0.11, btc: 0.09, tesla: 0.09, emerging: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BEARS PACKING UP THEIR TENTS FOR THE SUMMER',
    },
    {
      day: 27,
      news: [
        {
          headline: 'LATE-MONTH RUMOR: MAJOR EUROPEAN BANK MISSES BOND COUPON PAYMENT',
          effects: { nasdaq: -0.04, emerging: -0.04, gold: 0.04 },
          labelType: 'rumor',
          forecast: brEuro.forecast,
          watch: 'NASDAQ / EMERGING MKT / GOLD',
        },
      ],
      flavorHeadline: 'JUST WHEN YOU THOUGHT THE CRISIS WAS OVER...',
    },
    {
      day: 28,
      news: [
        {
          headline: 'EUROPEAN BANK CONTAGION SHOCK — LATE-RUN SELLOFF HITS EQUITIES!',
          effects: { nasdaq: -0.17, emerging: -0.15, tesla: -0.10, gold: 0.12, defense: 0.08 },
          labelType: 'breaking',
          surprise: brEuro.surprise,
        },
      ],
      flavorHeadline: 'NO HAPPY ENDING GUARANTEED — SAFE HAVENS SAVED THE DAY',
    },
    {
      day: 29,
      news: [
        {
          headline: 'GLOBAL CREDIT SPREADS STAY WIDE — TRADERS HIDE IN GOLD & BTC',
          effects: { gold: 0.06, btc: 0.05, nasdaq: -0.04 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'BANKS ON DEFENSE HEADING INTO THE FINAL BELL',
    },
    {
      day: 30,
      news: [
        {
          headline: 'BANK RUN 2.0 CLOSES IN UNEASY TRUCE — HARD ASSETS OUTPERFORM',
          effects: { gold: 0.05, btc: 0.04, nasdaq: -0.03 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — HARD ASSETS AND FAST HANDS WON THE DAY',
    },
  ],
}

// ============================================================================
// 6. THE RESOURCE WAR
// ============================================================================
const rwStrait = scriptedMarket('Naval blockade begins', 58, 'Ships stand down')
const rwRareEarth = scriptedMarket('Export ban enacted', 39, 'Trade truce') // Surprise
const rwOpec = scriptedMarket('OPEC floods market', 37, 'OPEC cuts output') // Surprise
const rwNuclear = scriptedMarket('50 reactors fast-tracked', 65, 'Vote stalls')
const rwSummit = scriptedMarket('Resource treaty signed', 63, 'Talks fail')
const rwCollapse = scriptedMarket('Treaty collapses', 36, 'Deal holds') // Late Day 28 red finale surprise

const THE_RESOURCE_WAR: ThemedScenarioDefinition = {
  id: 'the_resource_war',
  title: 'The Resource War',
  description:
    'Lithium nationalization, a naval strait crisis, and rare-earth export bans send hard commodities and defense soaring before a diplomatic summit flips the board.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'QUIET START: COMMODITY DESKS MONITOR CRITICAL MINERAL TALKS',
          effects: { lithium: 0.03, uranium: 0.02, gold: 0.01 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COMMODITY TRADERS DUSTING OFF THEIR GEOPOLITICS TEXTBOOKS',
    },
    {
      day: 2,
      news: [
        {
          headline: 'DEFENSE ETF EDGES HIGHER IN SLOW MARITIME SESSION',
          effects: { defense: 0.03, emerging: -0.02 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EV MAKERS FRANTICALLY CHECKING HOW MUCH LITHIUM IS IN THE WAREHOUSE',
    },
    {
      day: 3,
      news: [
        {
          headline: 'STATE LITHIUM MONOPOLY FORMED — LITHIUM SPIKES AS EMERGING DROPS',
          effects: { lithium: 0.22, emerging: -0.13, tesla: -0.10, gold: 0.06 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'LITHIUM JUST BECAME THE NEW CRUDE OIL OVERNIGHT',
    },
    {
      day: 4,
      news: [
        {
          headline: 'SATELLITE IMAGERY SHOWS NAVAL BUILDUP NEAR CRITICAL SHIPPING STRAIT',
          effects: { defense: 0.04, oil: 0.04, gold: 0.03 },
          labelType: 'rumor',
          forecast: rwStrait.forecast,
          watch: 'DEFENSE ETF / OIL / GOLD',
        },
        {
          headline: 'BTC RALLIES AS CAPITAL CONTROLS FEARS SPREAD IN EMERGING MARKETS',
          effects: { btc: 0.11, altcoins: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BORDERLESS MONEY LOOKING PRETTY USEFUL RIGHT ABOUT NOW',
    },
    {
      day: 5,
      news: [
        {
          headline: 'BRAZIL COFFEE EXPORTS DELAYED BY PORT CONGESTION',
          effects: { coffee: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SHIPPING TRACKER APPS CRASHING FROM TOO MANY RETAIL TRADERS',
    },
    {
      day: 6,
      news: [
        {
          headline: 'INSURERS SUSPEND COVERAGE FOR CARGO SHIPS CROSSING STRAIT',
          effects: { oil: 0.07, defense: 0.06, nasdaq: -0.04 },
          labelType: 'rumor',
          forecast: rwStrait.forecast,
        },
        {
          headline: 'SECOND CRISIS OVERLAPS: EXPORT BAN WHISPERS HIT TECH DESKS',
          effects: { nasdaq: -0.03, lithium: 0.04 },
          labelType: 'rumor',
          forecast: rwRareEarth.forecast,
          watch: 'NASDAQ / LITHIUM / TESLA',
        },
      ],
      flavorHeadline: 'DOUBLE CRISIS OVERLAPPING — NO ROOM TO BREATHE',
    },
    {
      day: 7,
      news: [
        {
          headline: 'NAVAL BLOCKADE CONFIRMED — DEFENSE, OIL, AND GOLD SURGE AS TECH DROPS',
          effects: { defense: 0.19, oil: 0.18, gold: 0.13, nasdaq: -0.12, emerging: -0.11, tesla: -0.09 },
          labelType: 'breaking',
          surprise: rwStrait.surprise,
        },
      ],
      flavorHeadline: 'SAFE HAVENS AND DEFENSE CARRYING EVERY SMART PORTFOLIO TODAY',
    },
    {
      day: 8,
      news: [
        {
          headline: 'URANIUM SURGES ON ENERGY INDEPENDENCE STOCKPILING',
          effects: { uranium: 0.15, defense: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'CRYPTO SEES VOLATILE RISK-OFF SELLOFF ON GEOPOLITICAL SHOCK',
          effects: { btc: -0.11, altcoins: -0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERY COUNTRY ON EARTH SUDDENLY WANTS ITS OWN MINES AND REACTORS',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 9,
      news: [
        {
          headline: 'TRADE MINISTRY CONSIDERS RETALIATORY RARE-EARTH & CHIP EXPORT BAN',
          effects: { nasdaq: -0.04, lithium: 0.04 },
          labelType: 'rumor',
          forecast: rwRareEarth.forecast,
          watch: 'NASDAQ / LITHIUM / TESLA',
        },
        {
          headline: 'FED CHAIR POWELL SIGNALS READINESS TO SUPPORT LIQUIDITY IF NEEDED',
          effects: { gold: 0.06, btc: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SEMICONDUCTOR SUPPLY CHAIN MAPS LOOK LIKE A SPAGHETTI BOWL',
    },
    {
      day: 10,
      news: [
        {
          headline: 'SURPRISE RARE-EARTH EXPORT BAN ENACTED — TECH SLUMPS, METALS EXPLODE!',
          effects: { nasdaq: -0.15, tesla: -0.13, lithium: 0.18, uranium: 0.12, gold: 0.09 },
          labelType: 'breaking',
          surprise: rwRareEarth.surprise,
        },
      ],
      flavorHeadline: 'CHIPMAKERS SCRAMBLING TO BUY OLD SMARTPHONES FOR RECYCLED METALS',
    },
    {
      day: 11,
      news: [
        {
          headline: 'PENTAGON INVOKES DEFENSE PRODUCTION ACT FOR DOMESTIC MINES',
          effects: { defense: 0.13, lithium: 0.10, uranium: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'FDA FAST-TRACKS EMERGENCY TRAUMA BIOTECH — SECTOR RALLIES',
          effects: { biotech: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DEFENSE CONTRACTORS ORDERING SECOND PRIVATE JETS',
    },
    {
      day: 12,
      news: [
        {
          headline: 'OPEC CALLS EMERGENCY MEETING TO RESPOND TO STRAIT OIL SPIKE',
          effects: { oil: 0.03 },
          labelType: 'rumor',
          forecast: rwOpec.forecast,
          watch: 'OIL / NASDAQ / EMERGING MKT',
        },
        {
          headline: 'COFFEE FUTURES SURGE ON GLOBAL FREIGHT SURCHARGES',
          effects: { coffee: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MOST TRADERS BETTING OPEC WILL SQUEEZE HARDER — WATCH CLOSELY',
      encounter: 'roulette',
    },
    {
      day: 13,
      news: [
        {
          headline: 'PLOT TWIST: OPEC BREAKS RANKS AND FLOODS MARKET — OIL CRASHES!',
          effects: { oil: -0.22, nasdaq: 0.13, emerging: 0.11, tesla: 0.10 },
          labelType: 'breaking',
          surprise: rwOpec.surprise,
        },
      ],
      flavorHeadline: 'OIL BULLS JUST GOT BLINDSIDED FROM ORBIT',
    },
    {
      day: 14,
      news: [
        {
          headline: 'LOWER OIL COOLS CPI INFLATION — FED SIGNALS RATE CUT PATH',
          effects: { nasdaq: 0.10, btc: 0.13, altcoins: 0.17, emerging: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GROWTH STOCKS RISING FROM THE ASHES ON CHEAP CRUDE',
    },
    {
      day: 15,
      news: [
        {
          headline: 'ENERGY MINISTERS CALL VOTE ON 50 NEW DOMESTIC NUCLEAR REACTORS',
          effects: { uranium: 0.05 },
          labelType: 'rumor',
          forecast: rwNuclear.forecast,
          watch: 'URANIUM / DEFENSE ETF',
        },
        {
          headline: 'NVIDIA ANNOUNCES RARE-EARTH-FREE CHIP PACKAGING BREAKTHROUGH',
          effects: { nasdaq: 0.11, tesla: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ENGINEERS ALWAYS FIND A WORKAROUND WHEN BILLIONS ARE AT STAKE',
    },
    {
      day: 16,
      news: [
        {
          headline: 'BIPARTISAN COALITION LOCKS IN VOTES FOR NUCLEAR INDEPENDENCE BILL',
          effects: { uranium: 0.06, defense: 0.04 },
          labelType: 'rumor',
          forecast: rwNuclear.forecast,
        },
        {
          headline: 'GOLD TAKES A BREATHER AS OIL-DRIVEN INFLATION FEARS EASE',
          effects: { gold: -0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'URANIUM CHART LOOKING LIKE A SKI JUMP',
    },
    {
      day: 17,
      news: [
        {
          headline: 'NUCLEAR INDEPENDENCE BILL PASSES — 50 REACTORS FAST-TRACKED!',
          effects: { uranium: 0.21, defense: 0.08, oil: -0.06 },
          labelType: 'breaking',
          surprise: rwNuclear.surprise,
        },
      ],
      flavorHeadline: 'ATOMIC POWER JUST BECAME BIPARTISAN IN RECORD TIME',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 18,
      news: [
        {
          headline: 'TESLA UNVEILS LITHIUM-LIGHT BATTERY CHEMISTRY — SHARES RIP, LITHIUM DIPS',
          effects: { tesla: 0.18, lithium: -0.14, nasdaq: 0.06 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'ELON JUST CHECKMATED AN ENTIRE MINING CARTEL IN ONE KEYNOTE',
    },
    {
      day: 19,
      news: [
        {
          headline: 'SEC APPROVES SPOT CRYPTO ETF EXPANSION — BTC AND ALTS SURGE',
          effects: { btc: 0.16, altcoins: 0.21 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE PULLS BACK AS ALTERNATE SHIPPING LANES OPEN',
          effects: { coffee: -0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRYPTO TRADERS BARELY EVEN NOTICED THERE WAS A NAVAL BLOCKADE',
    },
    {
      day: 20,
      news: [
        {
          headline: 'BACK-CHANNEL TALKS REPORTED ON GLOBAL CRITICAL MINERALS TREATY',
          effects: { emerging: 0.05, nasdaq: 0.04, defense: -0.03 },
          labelType: 'rumor',
          forecast: rwSummit.forecast,
          watch: 'EMERGING MKT / NASDAQ / DEFENSE ETF',
        },
        {
          headline: 'BIOTECH MERGER TALKS LIFT PHARMA SECTOR',
          effects: { biotech: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DIPLOMATS WORKING OVERTIME TO END THE RESOURCE STANDOFF',
    },
    {
      day: 21,
      news: [
        {
          headline: 'NAVAL VESSELS BEGIN PARTIAL PULLBACK AHEAD OF GENEVA SUMMIT',
          effects: { emerging: 0.06, defense: -0.05, oil: -0.04 },
          labelType: 'rumor',
          forecast: rwSummit.forecast,
        },
        {
          headline: 'GOLD FIRMS AS CENTRAL BANKS KEEP DIVERSIFYING RESERVES',
          effects: { gold: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PEACE TRADES STARTING TO OUTPERFORM WAR TRADES',
    },
    {
      day: 22,
      news: [
        {
          headline: 'HISTORIC RESOURCE TREATY SIGNED — BLOCKADE LIFTED, EXPORT BANS END!',
          effects: { emerging: 0.20, nasdaq: 0.14, tesla: 0.12, defense: -0.14, oil: -0.09, gold: -0.07 },
          labelType: 'breaking',
          surprise: rwSummit.surprise,
        },
      ],
      flavorHeadline: 'EMERGING MARKETS JUST POSTED THEIR BEST SINGLE DAY IN 20 YEARS',
    },
    {
      day: 23,
      news: [
        {
          headline: 'LITHIUM REBOUNDS ON SURGING GLOBAL EV PRODUCTION TARGETS',
          effects: { lithium: 0.13, emerging: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'ALTCOIN PROFIT-TAKING HITS AS TRADERS ROTATE TO EQUITIES',
          effects: { altcoins: -0.14, btc: -0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GLOBAL SUPPLY CHAINS BREATHING AGAIN',
      encounter: 'sec',
    },
    {
      day: 24,
      news: [
        {
          headline: 'FED DELIVERS 25BPS RATE CUT AS TRADE TENSIONS SUBSIDE',
          effects: { nasdaq: 0.10, btc: 0.11, gold: 0.06, emerging: 0.08 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'POWELL HANDS OUT RATE CUTS LIKE CONFETTI',
    },
    {
      day: 25,
      news: [
        {
          headline: 'OIL BOUNCES ON REOPENING ASIAN INDUSTRIAL DEMAND',
          effects: { oil: 0.14 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH DIPS ON MIXED REGULATORY FEEDBACK',
          effects: { biotech: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRUDE TRADERS ALWAYS GET THE LAST LAUGH',
    },
    {
      day: 26,
      news: [
        {
          headline: 'DEFENSE RECOVERS ON LONG-TERM REARMAMENT COMMITMENTS',
          effects: { defense: 0.12, uranium: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TREATIES COME AND GO — DEFENSE BUDGETS STAY FOREVER',
    },
    {
      day: 27,
      news: [
        {
          headline: 'RUMOR: BORDER DISPUTE THREATENS TO SHATTER RESOURCE TREATY!',
          effects: { emerging: -0.04, defense: 0.04, oil: 0.03 },
          labelType: 'rumor',
          forecast: rwCollapse.forecast,
          watch: 'DEFENSE ETF / OIL / EMERGING MKT',
        },
      ],
      flavorHeadline: 'JUST WHEN PEACE SEEMED LOCKED IN — STORM CLOUDS RETURN',
    },
    {
      day: 28,
      news: [
        {
          headline: 'TREATY COLLAPSES! DEFENSE, OIL & GOLD EXPLODE AS EMERGING SLAMS!',
          effects: { emerging: -0.18, nasdaq: -0.14, defense: 0.18, oil: 0.15, gold: 0.11 },
          labelType: 'breaking',
          surprise: rwCollapse.surprise,
        },
      ],
      flavorHeadline: 'RED GEOPOLITICAL FINALE — WAR TRADES RULE THE LAST WEEK',
    },
    {
      day: 29,
      news: [
        {
          headline: 'DEFENSE AND GOLD HOLD FIRM AS DIPLOMATS EXIT GENEVA',
          effects: { defense: 0.06, gold: 0.05, emerging: -0.05 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'FROM PEACE RALLY TO BLOCKADE ALERT IN 48 HOURS',
    },
    {
      day: 30,
      news: [
        {
          headline: 'THE RESOURCE WAR ENDS UNRESOLVED — HARD ASSETS & DEFENSE WIN',
          effects: { defense: 0.05, gold: 0.04, oil: 0.04, nasdaq: -0.03 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — TRADERS WHO READ THE MAP MADE A FORTUNE',
    },
  ],
}

export const THEMED_SCENARIOS_PART_2: ThemedScenarioDefinition[] = [
  THE_LONGEVITY_BOOM,
  BANK_RUN_2,
  THE_RESOURCE_WAR,
]
