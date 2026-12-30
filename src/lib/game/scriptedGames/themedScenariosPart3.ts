import { scriptedMarket } from '../predictionMarket'
import type { ThemedScenarioDefinition } from './themedScenariosPart1'

// ============================================================================
// 7. TARIFF WHIPLASH
// ============================================================================
const twPause = scriptedMarket('90-day pause posted', 38, 'Tariffs doubled') // Surprise 1
const twRetaliation = scriptedMarket('Rare-earth ban hits', 59, 'Negotiated truce')
const twCpi = scriptedMarket('CPI shock spikes', 41, 'Inflation holds steady') // Surprise 2
const twFed = scriptedMarket('Fed holds hawkish', 64, 'Emergency cut')
const twBorder = scriptedMarket('North America deal', 60, 'Talks collapse')
const twTruce = scriptedMarket('Grand trade truce', 35, 'Tariff war drags on') // Surprise 3
const twBuzzer = scriptedMarket('Tariff rollback signed', 36, 'Talks collapse') // Day 29-30 buzzer surprise

const TARIFF_WHIPLASH: ThemedScenarioDefinition = {
  id: 'tariff_whiplash',
  title: 'Tariff Whiplash',
  description:
    'Sweeping 50% duties, a viral 90-day pause fakeout, rare-earth retaliation, and a hawkish Fed showdown turn global markets into a pure adrenaline roller coaster.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'SURPRISE DAY-1 TARIFF BOMB: SWEEPING 50% DUTIES HIT GLOBAL TRADE!',
          effects: { emerging: -0.17, tesla: -0.16, nasdaq: -0.13, gold: 0.11, defense: 0.08 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'GLOBAL SUPPLY CHAIN MANAGERS GOOGLING "HOW TO BUILD A FACTORY IN 48 HOURS"',
    },
    {
      day: 2,
      news: [
        {
          headline: 'US IMPORTERS HOARD COPPER, LITHIUM, AND COFFEE AFTER TARIFF SHOCK',
          effects: { lithium: 0.10, coffee: 0.09, oil: -0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CARGO SHIPS BREAKING SPEED RECORDS JUST TO CLEAR CUSTOMS',
    },
    {
      day: 3,
      news: [
        {
          headline: 'DEAD-CAT BOUNCE HITS TECH AS SHORTS LOCK IN DAY-1 PROFITS',
          effects: { nasdaq: 0.08, tesla: 0.08, btc: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'LATE-NIGHT SOCIAL POST HINTS AT SURPRISE 90-DAY TARIFF PAUSE',
          effects: { emerging: 0.04 },
          labelType: 'rumor',
          forecast: twPause.forecast,
          watch: 'NASDAQ / TESLA / EMERGING MKT',
        },
      ],
      flavorHeadline: 'EVERY HEDGE FUND MANAGER ON WALL STREET HAS NOTIFICATIONS ON MAX VOLUME',
    },
    {
      day: 4,
      news: [
        {
          headline: 'GOLD BREAKS ALL-TIME HIGH AS CENTRAL BANKS HEDGE DOLLAR & TRADE RISK',
          effects: { gold: 0.09, uranium: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ALGO BOTS MELTED DOWN IN 0.4 SECONDS — HUMAN TRADERS SCREAMING',
      encounter: 'tax',
    },
    {
      day: 5,
      news: [
        {
          headline: 'EXPORTERS CLAIM BACK-CHANNEL TALKS COULD FREEZE DUTIES BY MARKET OPEN',
          effects: { emerging: 0.06, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: twPause.forecast,
        },
        {
          headline: 'FDA FAST-TRACKS DOMESTIC BIOTECH MANUFACTURING GRANTS',
          effects: { biotech: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ONE TWEET AWAY FROM EITHER A YACHT OR A MARGIN CALL',
    },
    {
      day: 6,
      news: [
        {
          headline: 'SURPRISE 90-DAY TARIFF PAUSE ANNOUNCED — HISTORIC SHORT SQUEEZE ERUPTS!',
          effects: { nasdaq: 0.21, tesla: 0.22, emerging: 0.18, btc: 0.15, altcoins: 0.20, gold: -0.06 },
          labelType: 'breaking',
          surprise: twPause.surprise,
        },
        {
          headline: 'SHORTS VAPORIZED AS MARKET POSTS BIGGEST SINGLE-DAY RIP IN 15 YEARS',
          effects: { oil: 0.07 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: '@BearKing_NYC DELETED HIS ACCOUNT AND MOVED TO A CABIN IN VERMONT',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 7,
      news: [
        {
          headline: 'RETAIL CHASES THE BOUNCE — CRYPTO AND AI CHIPS RIP HIGHER',
          effects: { altcoins: 0.16, btc: 0.09, nasdaq: 0.08, lithium: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE FUTURES SPIKE AS PORT BACKLOGS TRAP BRAZILIAN SHIPMENTS',
          effects: { coffee: 0.15 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JIM CRAMER SAYS "THE TRADE WAR IS OFFICIALLY OVER" — SMART MONEY SWEATS',
    },
    {
      day: 8,
      news: [
        {
          headline: 'TRADE MINISTRY THREATENS RETALIATORY RARE-EARTH & EV PART BAN',
          effects: { tesla: -0.05, lithium: 0.04, emerging: -0.04 },
          labelType: 'rumor',
          forecast: twRetaliation.forecast,
          watch: 'LITHIUM / TESLA / DEFENSE ETF',
        },
        {
          headline: 'DEFENSE CONTRACTORS WIN DOMESTIC CHIP & RADAR RESHORING DEAL',
          effects: { defense: 0.11, uranium: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BATTERY EXECUTIVES REALIZING "JUST IN TIME" MEANT "OUT OF STOCK"',
    },
    {
      day: 9,
      news: [
        {
          headline: 'CUSTOMS INSPECTORS HOLD RARE-EARTH CARGOES AT EXPORT TERMINALS',
          effects: { lithium: 0.06, tesla: -0.05, nasdaq: -0.03 },
          labelType: 'rumor',
          forecast: twRetaliation.forecast,
        },
        {
          headline: 'OPEC WARNS TARIFF CHAOS COULD DENT GLOBAL CRUDE DEMAND',
          effects: { oil: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET STRATEGISTS WRITING "WAIT, IGNORE YESTERDAY\'S NOTE"',
    },
    {
      day: 10,
      news: [
        {
          headline: 'RARE-EARTH EXPORT BAN HITS — LITHIUM SOARS, TESLA AND TECH TUMBLE!',
          effects: { lithium: 0.22, uranium: 0.12, gold: 0.09, tesla: -0.18, nasdaq: -0.12, emerging: -0.11 },
          labelType: 'breaking',
          surprise: twRetaliation.surprise,
        },
      ],
      flavorHeadline: 'SHARPSHOOTERS WHO BOUGHT LITHIUM ON THE RUMOR JUST DOUBLED UP',
    },
    {
      day: 11,
      news: [
        {
          headline: 'WHISPERS ON DESKS AHEAD OF TOMORROW\'S TARIFF-ERA CPI INFLATION PRINT',
          effects: { nasdaq: -0.02, gold: 0.03 },
          labelType: 'rumor',
          forecast: twCpi.forecast,
          watch: 'NASDAQ / GOLD / BTC',
        },
        {
          headline: 'BIOTECH SHINES AS DOMESTIC PHARMA AVOIDS MOST BORDER DUTIES',
          effects: { biotech: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COSTCO HOT DOG STILL $1.50 — ONLY REMAINING ANCHOR OF SANITY',
    },
    {
      day: 12,
      news: [
        {
          headline: 'CPI INFLATION SHOCK: TARIFF COSTS HIT GROCERY & AUTO PRICES!',
          effects: { nasdaq: -0.13, btc: -0.14, altcoins: -0.19, coffee: 0.12, gold: 0.10, oil: 0.08 },
          labelType: 'breaking',
          surprise: twCpi.surprise,
        },
        {
          headline: 'TREASURY YIELDS SPIKE AS BOND VIGILANTES DEMAND HIGHER RATES',
          effects: { emerging: -0.08 },
          labelType: 'developing',
        },
      ],
      flavorHeadline: 'ECONOMISTS PUTTING "TRANSITORY" BACK IN THE SHREDDER',
    },
    {
      day: 13,
      news: [
        {
          headline: 'FED MEETING TOMORROW — MARKET DEBATES HAWKISH HOLD VS PANIC CUT',
          effects: { nasdaq: -0.03, gold: 0.02 },
          labelType: 'rumor',
          forecast: twFed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'OIL JUMPS ON PIPELINE SECURITY ALERT AND SHIPPING DETOURS',
          effects: { oil: 0.15, defense: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL CHECKING THE CPI PRINT LIKE A PILOT CHECKING ENGINE WARNINGS',
    },
    {
      day: 14,
      news: [
        {
          headline: 'LEAKED FED COMMENTARY WARNS "TARIFF INFLATION CANNOT BE IGNORED"',
          effects: { nasdaq: -0.04, btc: -0.05 },
          labelType: 'rumor',
          forecast: twFed.forecast,
        },
        {
          headline: 'URANIUM RALLIES ON NORTH AMERICAN DOMESTIC FUEL MANDATE',
          effects: { uranium: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADERS PRACTICING THEIR "IT\'S JUST UNREALIZED LOSSES" AFFIRMATIONS',
    },
    {
      day: 15,
      news: [
        {
          headline: 'FED HOLDS RATES HIGHER FOR LONGER — HAWKISH TONE CRUSHES CUT HOPES',
          effects: { nasdaq: -0.14, btc: -0.13, altcoins: -0.18, tesla: -0.10, gold: -0.06 },
          labelType: 'breaking',
          surprise: twFed.surprise,
        },
      ],
      flavorHeadline: 'ONE "NO CUTS SOON" SENTENCE JUST ERASED A TRILLION DOLLARS',
    },
    {
      day: 16,
      news: [
        {
          headline: 'NVIDIA EARNINGS OBLITERATE EXPECTATIONS — AI DEMAND IGNORES TARIFFS',
          effects: { nasdaq: 0.16, tesla: 0.10, btc: 0.09, altcoins: 0.12 },
          labelType: 'breaking',
        },
        {
          headline: 'BIOTECH DIPS ON IMPORTED LAB EQUIPMENT SURCHARGES',
          effects: { biotech: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GPUS EXEMPT FROM GRAVITY, TARIFFS, AND BASIC ECONOMICS',
      encounter: 'sec',
    },
    {
      day: 17,
      news: [
        {
          headline: 'EERIE QUIET ON WALL STREET — DESKS WAIT ON TRADE SUMMIT AGENDA',
          effects: { btc: 0.02, gold: 0.02, coffee: -0.03 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CALM BEFORE THE NEXT ROUND — VOLUME AT 6-MONTH LOW',
    },
    {
      day: 18,
      news: [
        {
          headline: 'US, CANADA, AND MEXICO LAUNCH MARATHON BORDER & AUTO SUMMIT',
          effects: { emerging: 0.04, tesla: 0.03 },
          labelType: 'rumor',
          forecast: twBorder.forecast,
          watch: 'EMERGING MKT / TESLA / OIL',
        },
      ],
      flavorHeadline: 'DIPLOMATS SURVIVING ENTIRELY ON COLD PIZZA AND DIET COKE',
    },
    {
      day: 19,
      news: [
        {
          headline: 'SOURCES: NORTH AMERICAN STEEL & AUTO EXEMPTION DRAFTED',
          effects: { tesla: 0.06, emerging: 0.06 },
          labelType: 'rumor',
          forecast: twBorder.forecast,
        },
        {
          headline: 'OPEC ANNOUNCES SURPRISE OUTPUT BOOST — CRUDE TUMBLES',
          effects: { oil: -0.14, nasdaq: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'AUTO WORKERS AND WALL STREET BOTH PRAYING FOR ONE SIGNATURE',
    },
    {
      day: 20,
      news: [
        {
          headline: 'NORTH AMERICAN TRADE & BORDER DEAL SIGNED — EXEMPTIONS TAKE EFFECT!',
          effects: { emerging: 0.17, tesla: 0.16, nasdaq: 0.11, lithium: -0.09, oil: 0.07 },
          labelType: 'breaking',
          surprise: twBorder.surprise,
        },
      ],
      flavorHeadline: 'FACTORIES IN DETROIT AND MONTERREY CELEBRATING LIKE NEW YEAR\'S EVE',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 21,
      news: [
        {
          headline: 'TESLA UNVEILS US-BUILT LITHIUM-LIGHT BATTERY PACK — SHORTS TORCHED',
          effects: { tesla: 0.14, lithium: -0.11 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE ETF PULLS BACK AS BORDER TENSIONS EASE',
          effects: { defense: -0.09, gold: -0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ELON POSTS "MADE IN AMERICA" WITH THREE EAGLE EMOJIS',
    },
    {
      day: 22,
      news: [
        {
          headline: 'SEC APPROVES NEW INSTITUTIONAL BITCOIN & TREASURY ETF PRODUCT',
          effects: { btc: 0.15, altcoins: 0.19 },
          labelType: 'news',
        },
        {
          headline: 'FDA GRANTS BREAKTHROUGH APPROVAL TO NEXT-GEN IMMUNOTHERAPY',
          effects: { biotech: 0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIOTECH AND CRYPTO TAKING TURNS PRINTING MILLIONAIRES',
    },
    {
      day: 23,
      news: [
        {
          headline: 'SURPRISE GENEVA BACK-CHANNEL: RUMORS OF GRAND GLOBAL TRADE TRUCE',
          effects: { emerging: 0.04, nasdaq: 0.03, gold: -0.03 },
          labelType: 'rumor',
          forecast: twTruce.forecast,
          watch: 'EMERGING MKT / NASDAQ / DEFENSE ETF',
        },
        {
          headline: 'OIL BOUNCES ON SURGING PACIFIC CONTAINER SHIPPING ACTIVITY',
          effects: { oil: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'PREDICTION MARKETS GIVE A FULL TRUCE ONLY 35% — BIG PAYOUT IF TRUE',
    },
    {
      day: 24,
      news: [
        {
          headline: 'BOTH SIDES AGREE TO EXTEND LATE-NIGHT TALKS PAST MIDNIGHT',
          effects: { emerging: 0.05, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: twTruce.forecast,
        },
        {
          headline: 'URANIUM DIPS ON BROAD COMMODITY REBALANCING',
          effects: { uranium: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'GENEVA AIRPORT FULL OF GULFSTREAM JETS AND NERVOUS BANKERS',
    },
    {
      day: 25,
      news: [
        {
          headline: 'SHOCK BREAKTHROUGH: GRAND GLOBAL TRADE TRUCE SIGNED — TARIFFS SLASHED!',
          effects: { emerging: 0.22, nasdaq: 0.16, tesla: 0.14, btc: 0.12, altcoins: 0.17, defense: -0.13, gold: -0.08 },
          labelType: 'breaking',
          surprise: twTruce.surprise,
        },
      ],
      flavorHeadline: 'EVERY CHART ON EARTH JUST BROKE THROUGH THE CEILING',
    },
    {
      day: 26,
      news: [
        {
          headline: 'PROFIT-TAKING HITS HIGH-BETA CRYPTO AFTER TRUCE MELT-UP',
          effects: { altcoins: -0.15, btc: -0.08, gold: 0.07 },
          labelType: 'news',
        },
        {
          headline: 'COFFEE RALLIES ON REOPENED ASIAN & EUROPEAN CAFE EXPORT ORDERS',
          effects: { coffee: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SMART MONEY LOCKING IN GAINS WHILE RETAIL BUYS THE TOP CANDLE',
      encounter: 'roulette',
    },
    {
      day: 27,
      news: [
        {
          headline: 'LITHIUM AND URANIUM SURGE ON GLOBAL CLEAN-GRID BUILD TREATY',
          effects: { lithium: 0.15, uranium: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'HARD ASSETS REFUSING TO STAY DOWN FOR LONG',
    },
    {
      day: 28,
      news: [
        {
          headline: 'DEFENSE REBOUNDS AS NATO ALLIES COMMIT TO 5-YEAR REARMAMENT',
          effects: { defense: 0.12, oil: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'LAST-MINUTE SUMMIT RUMOR: FULL TARIFF ROLLBACK ON THE TABLE?',
          effects: { emerging: 0.04, nasdaq: 0.03 },
          labelType: 'rumor',
          forecast: twBuzzer.forecast,
          watch: 'EMERGING MKT / NASDAQ / GOLD',
        },
      ],
      flavorHeadline: 'PEACE TREATY LASTED 72 HOURS — NOW ONE FINAL BUZZER-BEATER VOTE',
    },
    {
      day: 29,
      news: [
        {
          headline: 'BUZZER-BEATER SHOCK: FULL TARIFF ROLLBACK SIGNED BEFORE THE BELL!',
          effects: { emerging: 0.16, nasdaq: 0.14, btc: 0.11, biotech: 0.08, gold: -0.06 },
          labelType: 'breaking',
          surprise: twBuzzer.surprise,
        },
      ],
      flavorHeadline: 'TRADERS SURVIVING PURE MACRO WHIPLASH DESERVE A MEDAL',
    },
    {
      day: 30,
      news: [
        {
          headline: 'TARIFF WHIPLASH CLOSES WITH GLOBAL MARKETS AT RECORD HIGHS',
          effects: { nasdaq: 0.06, emerging: 0.06, tesla: 0.05, gold: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — FAST HANDS CRUSHED THE DIAMOND HANDS THIS MONTH',
    },
  ],
}

// ============================================================================
// 8. HORMUZ SHOCK
// ============================================================================
const hzOpec = scriptedMarket('OPEC fails to fill gap', 60, 'Saudi opens taps')
const hzFedHike = scriptedMarket('Surprise 25bps hike', 36, 'Fed holds steady') // Surprise 1
const hzNuclear = scriptedMarket('SMR bill passes', 65, 'Bill defeated')
const hzReserve = scriptedMarket('G7 releases 200M bbl', 41, 'No release') // Surprise 2
const hzBank = scriptedMarket('Treasury backstop', 62, 'Bank seized')
const hzCeasefire = scriptedMarket('Shock ceasefire deal', 34, 'Conflict escalates') // Surprise 3

const HORMUZ_SHOCK: ThemedScenarioDefinition = {
  id: 'hormuz_shock',
  title: 'Hormuz Shock',
  description:
    'A sudden Strait of Hormuz tanker blockade explodes crude oil and inflation, provoking a shock Fed rate hike before nuclear deals and a surprise ceasefire flip every trade.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'AMBUSH! STRAIT OF HORMUZ TANKER ATTACK HALTS OIL TRAFFIC!',
          effects: { oil: 0.21, defense: 0.16, gold: 0.11, nasdaq: -0.10, emerging: -0.10 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'NO WARNING, STRAIGHT INTO CHAOS — WELCOME TO HORMUZ',
    },
    {
      day: 2,
      news: [
        {
          headline: 'TESLA RALLIES AS GASOLINE FUTURES EXPLODE PAST $6/GALLON',
          effects: { tesla: 0.11, lithium: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CYBERTRUCK DRIVERS SMILING AT $6.89/GAL GAS STATIONS',
    },
    {
      day: 3,
      news: [
        {
          headline: 'INSURERS PULL PERSIAN GULF COVERAGE — TANKERS ANCHOR OFFSHORE',
          effects: { oil: 0.08, gold: 0.05, emerging: -0.06 },
          labelType: 'developing',
        },
        {
          headline: 'OPEC CALLS EMERGENCY SESSION TO REPLACE MISSING GULF BARRELS',
          effects: { oil: 0.03 },
          labelType: 'rumor',
          forecast: hzOpec.forecast,
          watch: 'OIL / EMERGING MKT',
        },
      ],
      flavorHeadline: 'HOUSTON OIL DESKS SCREAMING SO LOUD WINDOWS ARE RATTLING',
    },
    {
      day: 4,
      news: [
        {
          headline: 'CRYPTO TUMBLES AS ENERGY SHOCK TRIGGERS RISK-OFF LIQUIDATIONS',
          effects: { btc: -0.12, altcoins: -0.17 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ON-CHAIN LEVERAGE WIPED OUT BEFORE MOST OF AMERICA WOKE UP',
    },
    {
      day: 5,
      news: [
        {
          headline: 'SOURCES WARN SPARE PIPELINE CAPACITY CANNOT OFFSET HORMUZ SHUTDOWN',
          effects: { oil: 0.06, defense: 0.04 },
          labelType: 'rumor',
          forecast: hzOpec.forecast,
        },
        {
          headline: 'COFFEE SURGES AS GLOBAL TANKER & CONTAINER FUEL SURCHARGES SPIKE',
          effects: { coffee: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: '$14 ICED MATCHA LATTES OFFICIALLY DECLARED A NATIONAL EMERGENCY',
    },
    {
      day: 6,
      news: [
        {
          headline: 'OPEC FAILS TO COVER SUPPLY GAP — CRUDE BREAKS $125/BARREL!',
          effects: { oil: 0.19, gold: 0.09, uranium: 0.11, emerging: -0.09, nasdaq: -0.08 },
          labelType: 'breaking',
          surprise: hzOpec.surprise,
        },
      ],
      flavorHeadline: 'AIRLINE CEOS BEGGING CONGRESS FOR A FUEL BAILOUT BY NOON',
    },
    {
      day: 7,
      news: [
        {
          headline: 'TESLA & LITHIUM CATCH BID ON EMERGENCY EV & GRID BATTERY ORDERS',
          effects: { tesla: 0.15, lithium: 0.16 },
          labelType: 'news',
        },
        {
          headline: 'BIOTECH HOLDS STEADY AS DEFENSIVE SAFE HAVEN',
          effects: { biotech: 0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SOLAR AND BATTERY BROS DOING THEIR VICTORY DANCE',
    },
    {
      day: 8,
      news: [
        {
          headline: 'CPI INFLATION PRINT JUMPS SHARPLY ON $125 OIL SHOCK',
          effects: { gold: 0.07, oil: 0.05, nasdaq: -0.09, btc: -0.08, tesla: -0.07 },
          labelType: 'breaking',
        },
        {
          headline: 'NEW HAWKISH FED CHAIR CALLS EMERGENCY POLICY REVIEW — HIKE FEARS!',
          effects: { nasdaq: -0.04, gold: -0.02 },
          labelType: 'rumor',
          forecast: hzFedHike.forecast,
          watch: 'NASDAQ / GOLD / BTC',
        },
      ],
      flavorHeadline: 'BOND MARKET SUDDENLY ASKING "WAIT, RATES CAN GO UP?!"',
      encounter: 'divorce',
    },
    {
      day: 9,
      news: [
        {
          headline: 'FORMER FED GOVERNORS WARN CENTRAL BANK MAY HAVE TO SHOCK-HIKE',
          effects: { nasdaq: -0.04, gold: -0.03, btc: -0.04 },
          labelType: 'rumor',
          forecast: hzFedHike.forecast,
        },
        {
          headline: 'DEFENSE SECURES EMERGENCY NAVAL MUNITIONS CONTRACT',
          effects: { defense: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'JIM CRAMER: "NO CHANCE THE FED HIKES IN AN OIL CRISIS" — UH OH',
    },
    {
      day: 10,
      news: [
        {
          headline: 'SHOCK 25BPS FED RATE HIKE! GOLD, TECH, AND CRYPTO GET WHIPSAWED!',
          effects: { nasdaq: -0.15, btc: -0.14, altcoins: -0.19, gold: -0.12, tesla: -0.11, oil: -0.09 },
          labelType: 'breaking',
          surprise: hzFedHike.surprise,
        },
      ],
      flavorHeadline: 'EVEN GOLD BUGS GOT STUNNED — ABSOLUTE CARNAGE ON EVERY DESK',
      startupOffer: { tier: 'angel' },
    },
    {
      day: 11,
      news: [
        {
          headline: 'WHIPSAW BOUNCE: SOVEREIGN BUYERS SCOOP DISCOUNTED GOLD & BTC',
          effects: { gold: 0.11, btc: 0.14, altcoins: 0.17 },
          labelType: 'news',
        },
        {
          headline: 'ENERGY MINISTERS CALL LATE VOTE ON FAST-TRACK NUCLEAR SMR FLEET',
          effects: { uranium: 0.06 },
          labelType: 'rumor',
          forecast: hzNuclear.forecast,
          watch: 'URANIUM / DEFENSE ETF / OIL',
        },
      ],
      flavorHeadline: 'IF YOU BLINKED, YOU MISSED A 14% SWING IN BOTH DIRECTIONS',
    },
    {
      day: 12,
      news: [
        {
          headline: 'DATA CENTER GIANTS PLEDGE $60B TO CO-FUND NEW NUCLEAR REACTORS',
          effects: { uranium: 0.07, nasdaq: 0.07 },
          labelType: 'rumor',
          forecast: hzNuclear.forecast,
        },
        {
          headline: 'NVIDIA BEATS ESTIMATES ON AI EFFICIENCY CHIPS — TECH RECOVERS',
          effects: { nasdaq: 0.08, lithium: 0.06 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BIG TECH READY TO BUILD REACTORS IN THEIR OWN PARKING LOTS',
    },
    {
      day: 13,
      news: [
        {
          headline: 'NUCLEAR SMR BILL PASSES — URANIUM EXPLODES AS OIL COOLS!',
          effects: { uranium: 0.25, defense: 0.08, oil: -0.10, nasdaq: 0.06 },
          labelType: 'breaking',
          surprise: hzNuclear.surprise,
        },
      ],
      flavorHeadline: '@UraniumWhale JUST BOUGHT AN ACTUAL SUBMARINE',
    },
    {
      day: 14,
      news: [
        {
          headline: 'G7 CONSIDERS UNPRECEDENTED 200M BARREL STRATEGIC RESERVE RELEASE',
          effects: { oil: -0.05, emerging: 0.04 },
          labelType: 'rumor',
          forecast: hzReserve.forecast,
          watch: 'OIL / NASDAQ / EMERGING MKT',
        },
        {
          headline: 'FDA FAST-TRACKS NEXT-GEN ANTI-VIRAL & METABOLIC PIPELINE',
          effects: { biotech: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRUDE TRADERS BETTING G7 WON\'T DARE DRAIN THE RESERVE',
    },
    {
      day: 15,
      news: [
        {
          headline: 'OIL EXECUTIVES LOBBY HARD AGAINST EMERGENCY RESERVE DUMP',
          effects: { oil: 0.04 },
          labelType: 'rumor',
          forecast: hzReserve.forecast,
        },
        {
          headline: 'BRAZIL RAINFALL EASES COFFEE DROUGHT — FUTURES TUMBLE',
          effects: { coffee: -0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COFFEE TRADERS FINALLY GETTING SOME SLEEP',
    },
    {
      day: 16,
      news: [
        {
          headline: 'SURPRISE G7 200M BARREL RELEASE! OIL CRASHES, STOCKS RIP!',
          effects: { oil: -0.22, nasdaq: 0.15, emerging: 0.15, tesla: 0.12, btc: 0.11 },
          labelType: 'breaking',
          surprise: hzReserve.surprise,
        },
      ],
      flavorHeadline: 'ENERGY BULLS GOT AMBUSHED AT DAWN',
    },
    {
      day: 17,
      news: [
        {
          headline: 'OIL-EXPOSED REGIONAL LENDER FREEZES WITHDRAWALS — CONTAGION FEAR',
          effects: { nasdaq: -0.05, gold: 0.05, btc: 0.05 },
          labelType: 'rumor',
          forecast: hzBank.forecast,
          watch: 'GOLD / BTC / NASDAQ',
        },
        {
          headline: 'LITHIUM SURGES ON GRID-SCALE BATTERY STORAGE DEMAND',
          effects: { lithium: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WEEKEND BANKING PANIC RIGHT ON SCHEDULE',
    },
    {
      day: 18,
      news: [
        {
          headline: 'TREASURY UNVEILS FULL BACKSTOP — CONTAGION CRUSHED, RISK RALLIES',
          effects: { nasdaq: 0.12, emerging: 0.10, btc: 0.11, altcoins: 0.15, gold: -0.05 },
          labelType: 'breaking',
          surprise: hzBank.surprise,
        },
      ],
      flavorHeadline: 'PRINTER GO BRRRRR — CLASSIC WALL STREET SUNDAY NIGHT',
    },
    {
      day: 19,
      news: [
        {
          headline: 'WHALE DUMPS BTC INTO STRENGTH — SHARP CRYPTO SHAKEOUT',
          effects: { btc: -0.13, altcoins: -0.18 },
          labelType: 'news',
        },
        {
          headline: 'OIL REBOUNDS ON REFILLING DEMAND AND REMAINING STRAIT DELAYS',
          effects: { oil: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CRUDE AND CRYPTO REFUSING TO MOVE IN A STRAIGHT LINE',
      encounter: 'sec',
    },
    {
      day: 20,
      news: [
        {
          headline: 'TESLA DELIVERY BEAT CRUSHES SHORT SELLERS — EV SECTOR EXPLODES',
          effects: { tesla: 0.18, lithium: 0.11, nasdaq: 0.05 },
          labelType: 'breaking',
        },
        {
          headline: 'BIOTECH DIPS ON SECTOR ROTATION INTO CYCLICALS',
          effects: { biotech: -0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SHORT SQUEEZE SEASON IN FULL EFFECT',
    },
    {
      day: 21,
      news: [
        {
          headline: 'SECRET DIPLOMATIC ENVOYS MEET IN OMAN — CEASEFIRE RUMOR SPARKS',
          effects: { oil: -0.05, defense: -0.04, emerging: 0.05 },
          labelType: 'rumor',
          forecast: hzCeasefire.forecast,
          watch: 'OIL / DEFENSE ETF / EMERGING MKT',
        },
        {
          headline: 'CENTRAL BANKS KEEP ADDING GOLD — BULLION GRINDS HIGHER',
          effects: { gold: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ODDS OF A CEASEFIRE AT 34% — CONTRARIANS LICKING THEIR CHOPS',
    },
    {
      day: 22,
      news: [
        {
          headline: 'TANKER ESCORT CONVOYS PAUSE PENDING HIGH-LEVEL SUMMIT',
          effects: { oil: -0.05, emerging: 0.05, defense: -0.04 },
          labelType: 'rumor',
          forecast: hzCeasefire.forecast,
        },
        {
          headline: 'URANIUM PULLS BACK ON PROFIT TAKING AFTER MASSIVE RUN',
          effects: { uranium: -0.11 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERYONE HOLDING THEIR BREATH FOR THE PEACE TRADE',
    },
    {
      day: 23,
      news: [
        {
          headline: 'SHOCK CEASEFIRE DEAL! STRAIT OF HORMUZ REOPENS TO GLOBAL TRAFFIC!',
          effects: { emerging: 0.22, nasdaq: 0.15, tesla: 0.13, btc: 0.14, altcoins: 0.19, oil: -0.19, defense: -0.16, gold: -0.08 },
          labelType: 'breaking',
          surprise: hzCeasefire.surprise,
        },
      ],
      flavorHeadline: 'TANKERS BLASTING HORNS — OIL SHORTS JUST BOUGHT ISLANDS',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 24,
      news: [
        {
          headline: 'FED SIGNALS RATE-HIKE REVERSAL AS ENERGY INFLATION COLLAPSES',
          effects: { nasdaq: 0.11, btc: 0.11, biotech: 0.11, gold: 0.07 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: 'THE GREATEST 180-DEGREE PIVOT IN CENTRAL BANK HISTORY',
    },
    {
      day: 25,
      news: [
        {
          headline: 'COFFEE REBOUNDS ON SURGING GLOBAL TRAVEL & CAFE DEMAND',
          effects: { coffee: 0.14 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE BOUNCES ON REBUILDING & DETERRENCE ORDERS',
          effects: { defense: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRAVELERS DRINKING $8 AIRPORT ESPRESSOS WITHOUT COMPLAINING',
    },
    {
      day: 26,
      news: [
        {
          headline: 'URANIUM SURGES BACK AS NATIONS LOCK IN ENERGY INDEPENDENCE',
          effects: { uranium: 0.16, lithium: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'ALTCOINS PULL BACK ON PROFIT TAKING',
          effects: { altcoins: -0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'NEVER AGAIN BETTING 100% ON ONE SHIPPING LANE',
    },
    {
      day: 27,
      news: [
        {
          headline: 'OIL FINDS HARD FLOOR ON ASIAN REOPENING BOOM',
          effects: { oil: 0.13, emerging: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'COMMODITY TRADERS REFUSING TO RETIRE EARLY',
    },
    {
      day: 28,
      news: [
        {
          headline: 'SEC APPROVES EXPANDED CRYPTO ETF STAKING — DIGITAL ASSETS JUMP',
          effects: { btc: 0.12, altcoins: 0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'BULLS BACK IN FULL COMMAND HEADING INTO THE BELL',
    },
    {
      day: 29,
      news: [
        {
          headline: 'CPI CRATERS TO 2.0% — GLOBAL RELIEF RALLY ACCELERATES',
          effects: { nasdaq: 0.09, emerging: 0.08, tesla: 0.08, gold: 0.04 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'FROM $125 OIL TO SOFT LANDING IN ONE WILD MONTH',
    },
    {
      day: 30,
      news: [
        {
          headline: 'HORMUZ SHOCK ENDS — NUCLEAR, GRID & TECH LEAD THE NEW CYCLE',
          effects: { uranium: 0.06, nasdaq: 0.05, btc: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SURVIVORS TOASTING TO VOLATILITY — WHAT A RIDE',
    },
  ],
}

// ============================================================================
// 9. THE $1T AI GAMBLE
// ============================================================================
const t1Deepseek = scriptedMarket('Open-source shock', 35, 'Benchmarks debunked') // Surprise 1
const t1Double = scriptedMarket('Hyperscalers double down', 39, 'Capex slashed') // Surprise 2
const t1Export = scriptedMarket('Strict chip curbs', 61, 'Export waiver')
const t1Optimus = scriptedMarket('Optimus demo wows', 40, 'Robot stalls') // Surprise 3
const t1Nvidia = scriptedMarket('Nvidia crushes Q4', 65, 'Guidance miss')
const t1Fed = scriptedMarket('Fed cuts 50bps', 60, 'Fed pauses')
const t1Antitrust = scriptedMarket('DOJ breakup suit', 36, 'Probe dropped') // Late Day 28 rugpull surprise

const TRILLION_DOLLAR_AI: ThemedScenarioDefinition = {
  id: 'trillion_dollar_ai',
  title: 'The $1T AI Gamble',
  description:
    'Big Tech bets $1 trillion on AI data centers, gets ambushed by a cheap open-source model shock, doubles down anyway, and sparks a nuclear, battery, and humanoid robot frenzy.',
  duration: 30,
  days: [
    {
      day: 1,
      news: [
        {
          headline: 'QUIET MONDAY BEFORE HYPERSCALER EARNINGS — VOLATILITY COMPRESSED',
          effects: { nasdaq: 0.03, uranium: 0.02, lithium: 0.02 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET: "SPEND A TRILLION FIRST, ASK ABOUT PROFITS LATER"',
    },
    {
      day: 2,
      news: [
        {
          headline: 'AI TOKENS AND BITCOIN MINERS DRIFT HIGHER IN CALM TRADE',
          effects: { btc: 0.04, altcoins: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DATA CENTERS NOW CONSUMING MORE POWER THAN SMALL NATIONS',
    },
    {
      day: 3,
      news: [
        {
          headline: 'BIG TECH CONFIRMS $1 TRILLION AI CAPEX — NASDAQ & POWER PLAYS EXPLODE!',
          effects: { nasdaq: 0.16, uranium: 0.15, lithium: 0.12, tesla: 0.09, gold: -0.05 },
          labelType: 'breaking',
        },
      ],
      flavorHeadline: '@NVDA_Maxi JUST PUT A DOWN PAYMENT ON A HELICOPTER',
    },
    {
      day: 4,
      news: [
        {
          headline: 'STATIONARY GRID BATTERY ORDERS DOUBLE FOR AI DATA CENTERS',
          effects: { lithium: 0.15, tesla: 0.09 },
          labelType: 'news',
        },
        {
          headline: 'EMERGING MARKET CHIP PACKAGING & COOLING FACTORIES BOOM',
          effects: { emerging: 0.10 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'LITHIUM TRADERS: "WHO EVEN CARES ABOUT CARS ANYMORE?"',
    },
    {
      day: 5,
      news: [
        {
          headline: 'OVERSEAS LAB CLAIMS FRONTIER AI MODEL BUILT FOR 5% OF US COST',
          effects: { nasdaq: -0.05, uranium: -0.03 },
          labelType: 'rumor',
          forecast: t1Deepseek.forecast,
          watch: 'NASDAQ / URANIUM / GOLD',
        },
        {
          headline: 'AI BIOTECH LAB ANNOUNCES BREAKTHROUGH PROTEIN TARGET',
          effects: { biotech: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SILICON VALLEY MOCKING THE PAPER — JUST LIKE LAST TIME',
    },
    {
      day: 6,
      news: [
        {
          headline: 'DEVELOPERS RUSH TO TEST CHEAP OPEN-SOURCE MODEL — SERVERS CRASH',
          effects: { nasdaq: -0.05, btc: -0.04 },
          labelType: 'rumor',
          forecast: t1Deepseek.forecast,
        },
        {
          headline: 'BRAZIL FROST LIFTS COFFEE FUTURES',
          effects: { coffee: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'FOUNDERS SECRETLY RUNNING THE CHEAP MODEL ON THEIR MACBOOKS',
    },
    {
      day: 7,
      news: [
        {
          headline: 'OPEN-SOURCE AI SHOCK VERIFIED! GPU, POWER, AND TECH STOCKS PLUNGE!',
          effects: { nasdaq: -0.21, uranium: -0.18, lithium: -0.12, btc: -0.13, altcoins: -0.18, gold: 0.11 },
          labelType: 'breaking',
          surprise: t1Deepseek.surprise,
        },
      ],
      flavorHeadline: 'MOST BRUTAL SINGLE-DAY TECH WIPEOUT SINCE 2020 — SCREENS BLEEDING RED',
    },
    {
      day: 8,
      news: [
        {
          headline: 'EMERGENCY BOARD MEETINGS AT HYPERSCALERS — WILL CAPEX GET SLASHED?',
          effects: { nasdaq: -0.04, emerging: -0.05 },
          labelType: 'rumor',
          forecast: t1Double.forecast,
          watch: 'NASDAQ / URANIUM / LITHIUM',
        },
        {
          headline: 'DEFENSE ETF RISES AS PENTAGON DEMANDS SOVEREIGN AI SECURITY',
          effects: { defense: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MOST OF WALL STREET BETTING THE $1T SPENDING PARTY IS DEAD',
    },
    {
      day: 9,
      news: [
        {
          headline: 'CHEAP AI USAGE EXPLODES 10X — UNEXPECTED COMPUTE BOTTLENECK EMERGES',
          effects: { nasdaq: 0.05, uranium: 0.04 },
          labelType: 'rumor',
          forecast: t1Double.forecast,
        },
        {
          headline: 'OPEC CUTS CRUDE OUTPUT — ENERGY INFLATION CREEPS UP',
          effects: { oil: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ECONOMISTS GOOGLING "JEVONS PARADOX" AT 3AM',
    },
    {
      day: 10,
      news: [
        {
          headline: 'PLOT TWIST: HYPERSCALERS DOUBLE DOWN — $1.3T AI BUDGET APPROVED!',
          effects: { nasdaq: 0.19, uranium: 0.21, lithium: 0.14, btc: 0.13, altcoins: 0.17, gold: -0.06 },
          labelType: 'breaking',
          surprise: t1Double.surprise,
        },
      ],
      flavorHeadline: 'EVERY PANIC SELLER JUST GOT ABSOLUTELY OBLITERATED',
    },
    {
      day: 11,
      news: [
        {
          headline: 'CPI PRINT COMES IN SLIGHTLY HOT ON POWER & SERVICE COSTS',
          effects: { nasdaq: -0.08, gold: 0.07, oil: 0.05 },
          labelType: 'news',
        },
        {
          headline: 'TESLA SHARES DUMP 10% ON RECALL HEADLINE — DIP BUYERS WATCH',
          effects: { tesla: -0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TESLA VOLATILITY HAS ITS OWN RICHTER SCALE',
      encounter: 'shitcoin',
    },
    {
      day: 12,
      news: [
        {
          headline: 'COMMERCE DEPT DRAFTS STRICT NEXT-GEN AI CHIP EXPORT CURBS',
          effects: { nasdaq: -0.05, emerging: -0.05 },
          labelType: 'rumor',
          forecast: t1Export.forecast,
          watch: 'NASDAQ / EMERGING MKT / DEFENSE ETF',
        },
        {
          headline: 'FDA GRANTS FAST-TRACK REVIEW TO AI-DISCOVERED ALZHEIMER\'S DRUG',
          effects: { biotech: 0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'SEMICONDUCTOR LOBBYISTS CAMPED OUTSIDE CAPITOL HILL',
    },
    {
      day: 13,
      news: [
        {
          headline: 'NATIONAL SECURITY HAWKS BACK FULL EXPORT BAN ON FRONTIER CHIPS',
          effects: { defense: 0.06, nasdaq: -0.04 },
          labelType: 'rumor',
          forecast: t1Export.forecast,
        },
        {
          headline: 'GOLD GAINS AS GEOPOLITICAL TECH SPLIT DEEPENS',
          effects: { gold: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TWO TECH ECOSYSTEMS, ZERO CHILL',
    },
    {
      day: 14,
      news: [
        {
          headline: 'STRICT CHIP EXPORT CURBS ENACTED — TECH & EMERGING SLUMP, DEFENSE JUMPS',
          effects: { nasdaq: -0.13, emerging: -0.14, defense: 0.14, gold: 0.07, oil: 0.06 },
          labelType: 'breaking',
          surprise: t1Export.surprise,
        },
      ],
      flavorHeadline: 'EMERGING MARKET INDEX JUST GOT HIT WITH A STEEL CHAIR',
    },
    {
      day: 15,
      news: [
        {
          headline: 'ELON SCHEDULES LIVE HUMANOID ROBOT FACTORY DEMO — SKEPTICS SHORT',
          effects: { tesla: 0.05, lithium: 0.04 },
          labelType: 'rumor',
          forecast: t1Optimus.forecast,
          watch: 'TESLA / LITHIUM / NASDAQ',
        },
        {
          headline: 'WHALE ACCUMULATES 35,000 BTC ON EXCHANGE DIP',
          effects: { btc: 0.11, altcoins: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET GIVES TESLA ONLY 40% CHANCE OF PULLING IT OFF LIVE',
    },
    {
      day: 16,
      news: [
        {
          headline: 'FACTORY LEAK SHOWS 500 HUMANOID ROBOTS ASSEMBLING BATTERY PACKS',
          effects: { tesla: 0.07, lithium: 0.06 },
          labelType: 'rumor',
          forecast: t1Optimus.forecast,
        },
        {
          headline: 'COFFEE SLIDES ON BUMPER COLOMBIAN EXPORT FORECAST',
          effects: { coffee: -0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'ROBOT MEMES FLOODING EVERY TRADING GROUP CHAT',
      startupOffer: { tier: 'vc' },
    },
    {
      day: 17,
      news: [
        {
          headline: 'OPTIMUS LIVE DEMO STUNS WORLD — TESLA & LITHIUM GO PARABOLIC!',
          effects: { tesla: 0.25, lithium: 0.18, nasdaq: 0.11, emerging: 0.08 },
          labelType: 'breaking',
          surprise: t1Optimus.surprise,
        },
      ],
      flavorHeadline: 'SCI-FI JUST TURNED INTO A 25% GREEN CANDLE',
    },
    {
      day: 18,
      news: [
        {
          headline: 'OPEC OPENS PRODUCTION TAPS — CRUDE PULLS BACK SHARPLY',
          effects: { oil: -0.14, nasdaq: 0.05, emerging: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'CRYPTO FACES FLASH LIQUIDATION ON OVERHEATED FUNDING RATES',
          effects: { btc: -0.11, altcoins: -0.16 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'HIGH LEVERAGE TAKETH AWAY',
    },
    {
      day: 19,
      news: [
        {
          headline: 'NVIDIA EARNINGS TOMORROW — ULTIMATE REFERENDUM ON $1T AI TRADE',
          effects: { nasdaq: 0.03, uranium: 0.03 },
          labelType: 'rumor',
          forecast: t1Nvidia.forecast,
          watch: 'NASDAQ / TESLA / URANIUM',
        },
        {
          headline: 'BIOTECH RALLIES ON AI-DESIGNED OBESITY & CANCER PIPELINE',
          effects: { biotech: 0.14 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'MORE OPTIONS VOLUME ON ONE STOCK THAN ENTIRE EUROPEAN EXCHANGES',
    },
    {
      day: 20,
      news: [
        {
          headline: 'CHANNEL CHECKS SHOW 2-YEAR BACKLOG FOR NEXT-GEN AI RACKS',
          effects: { nasdaq: 0.05, lithium: 0.05 },
          labelType: 'rumor',
          forecast: t1Nvidia.forecast,
        },
        {
          headline: 'GOLD FIRMS ON CENTRAL BANK DIVERSIFICATION',
          effects: { gold: 0.07 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'TRADING FLOORS FEELING LIKE THE SUPER BOWL FOURTH QUARTER',
    },
    {
      day: 21,
      news: [
        {
          headline: 'NVIDIA CRUSHES Q4 & RAISES GUIDANCE — AI SUPER-BOOM CONFIRMED!',
          effects: { nasdaq: 0.18, uranium: 0.14, tesla: 0.12, lithium: 0.10, emerging: 0.10 },
          labelType: 'breaking',
          surprise: t1Nvidia.surprise,
        },
      ],
      flavorHeadline: 'JACKET MAN DOES IT AGAIN — SHORTS IN COMPLETE DISBELIEF',
    },
    {
      day: 22,
      news: [
        {
          headline: 'AI PRODUCTIVITY SURGE CRUSHES UNIT LABOR COSTS — DISINFLATION HITS',
          effects: { nasdaq: 0.08, emerging: 0.07, biotech: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE DIPS ON ROTATION BACK INTO PURE GROWTH',
          effects: { defense: -0.09 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'WALL STREET FINALLY SEES THE ROI ON THAT TRILLION DOLLARS',
      encounter: 'sec',
    },
    {
      day: 23,
      news: [
        {
          headline: 'FED MEETING TOMORROW — TRADERS BET ON 50BPS PRODUCTIVITY CUT',
          effects: { nasdaq: 0.03, btc: 0.04 },
          labelType: 'rumor',
          forecast: t1Fed.forecast,
          watch: 'NASDAQ / BTC / GOLD',
        },
        {
          headline: 'OIL REBOUNDS ON SURGING GLOBAL MANUFACTURING OUTPUT',
          effects: { oil: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'POWELL PREPARING TO CUT INTO AN ALL-TIME HIGH — WILD TIMES',
    },
    {
      day: 24,
      news: [
        {
          headline: 'SOFT PCE & AI DEFLATION FUEL 50BPS CUT CONSENSUS',
          effects: { btc: 0.05, gold: 0.04, nasdaq: 0.04 },
          labelType: 'rumor',
          forecast: t1Fed.forecast,
        },
        {
          headline: 'COFFEE JUMPS ON LATE-NIGHT CODER DEMAND & SHIPPING DELAYS',
          effects: { coffee: 0.13 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'EVERY DATA CENTER NOW COMES WITH AN INDUSTRIAL ESPRESSO BAR',
    },
    {
      day: 25,
      news: [
        {
          headline: 'FED CUTS 50BPS — RISK ASSETS, CRYPTO & METALS IGNITE!',
          effects: { btc: 0.17, altcoins: 0.22, nasdaq: 0.13, gold: 0.09, emerging: 0.11 },
          labelType: 'breaking',
          surprise: t1Fed.surprise,
        },
      ],
      flavorHeadline: 'LIQUIDITY FIREHOSE AT FULL BLAST',
    },
    {
      day: 26,
      news: [
        {
          headline: 'ANTITRUST PROBE COOLS MEGA-CAP TECH FOR A BREATHER',
          effects: { nasdaq: -0.09, tesla: -0.07, gold: 0.06 },
          labelType: 'news',
        },
        {
          headline: 'DEFENSE RECOVERS ON AUTONOMOUS AI DRONE ORDERS',
          effects: { defense: 0.12 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'REGULATORS ALWAYS SHOW UP RIGHT WHEN THE CHAMPAGNE OPENS',
    },
    {
      day: 27,
      news: [
        {
          headline: 'NUCLEAR REACTORS FOR THREE NEW AI CITIES RECEIVE FINAL PERMITS',
          effects: { uranium: 0.14, lithium: 0.08 },
          labelType: 'news',
        },
        {
          headline: 'WHISPERS: DOJ READY TO DROP BREAKUP BOMBSHELL ON AI GIANTS',
          effects: { nasdaq: -0.04, gold: 0.04 },
          labelType: 'rumor',
          forecast: t1Antitrust.forecast,
          watch: 'NASDAQ / TESLA / GOLD',
        },
      ],
      flavorHeadline: 'THE ATOMIC ERA 2.0 — RIGHT BEFORE REGULATORS SHOW UP',
    },
    {
      day: 28,
      news: [
        {
          headline: 'SHOCK DOJ AI BREAKUP SUIT FILED — LATE TECH CRASH SLAMS MARKET!',
          effects: { nasdaq: -0.19, tesla: -0.15, altcoins: -0.14, gold: 0.11, defense: 0.10 },
          labelType: 'breaking',
          surprise: t1Antitrust.surprise,
        },
      ],
      flavorHeadline: 'GOTCHA! LATE-MONTH ANTITRUST HAMMER WIPED OUT GREEDY LONGS',
    },
    {
      day: 29,
      news: [
        {
          headline: 'GLOBAL GDP FORECAST RAISED SHARPLY ON AI & ROBOTICS ADOPTION',
          effects: { nasdaq: 0.09, tesla: 0.09, emerging: 0.08 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'DOOMERS HAVE LEFT THE BUILDING',
    },
    {
      day: 30,
      news: [
        {
          headline: 'THE $1T AI GAMBLE PAYS OFF — COMPUTE, POWER & ROBOTS RULE',
          effects: { nasdaq: 0.06, uranium: 0.06, tesla: 0.05 },
          labelType: 'news',
        },
      ],
      flavorHeadline: 'CLOSING BELL — BIGGEST BET IN CORPORATE HISTORY SEALED',
    },
  ],
}

export const THEMED_SCENARIOS_PART_3: ThemedScenarioDefinition[] = [
  TARIFF_WHIPLASH,
  HORMUZ_SHOCK,
  TRILLION_DOLLAR_AI,
]
