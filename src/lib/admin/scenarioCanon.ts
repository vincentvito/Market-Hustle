export interface CanonBeat {
  id: string
  name: string
  category:
    | 'fed'
    | 'crypto'
    | 'tech'
    | 'tesla'
    | 'energy'
    | 'geopolitical'
    | 'biotech'
    | 'commodities'
    | 'macro'
  watch: string
  rumorExample: string
  bullishExample: string
  bearishExample: string
  typicalOdds: [number, number] // [favorite%, underdog%]
  keyAssets: string[]
  keywords: string[] // Used by simulator to measure player familiarity
}

export const CANON_BEATS: CanonBeat[] = [
  // FED & MACRO
  {
    id: 'fed_rate_decision',
    name: 'Fed Rate Decision',
    category: 'fed',
    watch: 'NASDAQ / BTC / GOLD',
    rumorExample: 'FED MEETING TOMORROW — MARKETS HOLD BREATH ON RATE DECISION',
    bullishExample: 'FED DELIVERS SURPRISE 50BPS RATE CUT — RISK ASSETS RIP',
    bearishExample: 'FED HOLDS HIGHER FOR LONGER — POWELL CRUSHES CUT HOPES',
    typicalOdds: [60, 40],
    keyAssets: ['nasdaq', 'btc', 'tesla', 'gold', 'emerging'],
    keywords: ['fed', 'powell', 'rate cut', 'rates', 'hawkish', 'dovish', 'bps'],
  },
  {
    id: 'cpi_inflation_print',
    name: 'CPI Inflation Print',
    category: 'macro',
    watch: 'NASDAQ / GOLD',
    rumorExample: 'WHISPERS ON TRADING DESKS AHEAD OF TOMORROW\'S CPI INFLATION PRINT',
    bullishExample: 'CPI COMES IN ICE COLD — INFLATION OFFICIALLY BROKEN',
    bearishExample: 'INFLATION SHOCK: CPI SURGES WELL ABOVE ESTIMATES',
    typicalOdds: [58, 42],
    keyAssets: ['nasdaq', 'gold', 'btc', 'emerging'],
    keywords: ['cpi', 'inflation', 'stagflation'],
  },
  {
    id: 'bank_contagion',
    name: 'Regional Bank Run',
    category: 'macro',
    watch: 'GOLD / BTC / NASDAQ',
    rumorExample: 'DEPOSITORS LINE UP OUTSIDE MAJOR REGIONAL BANK — INSOLVENCY RUMORS',
    bullishExample: 'TREASURY ANNOUNCES WEEKEND BACKSTOP — BANK RUN CONTAINED',
    bearishExample: 'FDIC SEIZES MAJOR BANK — CONTAGION SPREADS ACROSS WALL STREET',
    typicalOdds: [62, 38],
    keyAssets: ['gold', 'btc', 'nasdaq', 'emerging', 'tesla'],
    keywords: ['bank', 'fdic', 'bailout', 'contagion', 'insolvency', 'depositors'],
  },
  {
    id: 'sovereign_bailout',
    name: 'Emergency Stimulus / Rebuilding Bill',
    category: 'macro',
    watch: 'NASDAQ / EMERGING MKT',
    rumorExample: 'CONGRESS ENTERS LATE-NIGHT TALKS ON EMERGENCY STIMULUS PACKAGE',
    bullishExample: 'HISTORIC $2T STIMULUS BILL PASSES — MARKETS CELEBRATE',
    bearishExample: 'STIMULUS TALKS COLLAPSE — GOVERNMENT SHUTDOWN LOOMS',
    typicalOdds: [65, 35],
    keyAssets: ['nasdaq', 'emerging', 'defense', 'btc'],
    keywords: ['stimulus', 'bill passes', 'shutdown', 'treasury', 'bailout', 'rebuilding'],
  },

  // CRYPTO
  {
    id: 'sec_crypto_etf',
    name: 'SEC Spot Crypto ETF',
    category: 'crypto',
    watch: 'BTC / ALTCOINS',
    rumorExample: 'SPOT CRYPTO ETF BACK ON THE SEC AGENDA — DECISION IMMINENT',
    bullishExample: 'SEC APPROVES SPOT ETF — INSTITUTIONAL FLOODGATES OPEN',
    bearishExample: 'SEC REJECTS SPOT ETF — CRYPTO REELS',
    typicalOdds: [62, 38],
    keyAssets: ['btc', 'altcoins', 'nasdaq'],
    keywords: ['etf', 'sec', 'spot bitcoin', 'altcoin etf'],
  },
  {
    id: 'crypto_whale_alert',
    name: 'Crypto Whale Movement',
    category: 'crypto',
    watch: 'BTC / ALTCOINS',
    rumorExample: 'WHALE MOVES 50,000 BTC TO EXCHANGE — MASSIVE DUMP INCOMING?',
    bullishExample: 'WHALE MOVE WAS OTC ACCUMULATION — SHORT SQUEEZE IGNITES',
    bearishExample: 'WHALE DUMPS ON OPEN MARKET — BTC AND ALTS CASCADE LOWER',
    typicalOdds: [65, 35],
    keyAssets: ['btc', 'altcoins'],
    keywords: ['whale', 'on-chain', 'sell wall', 'short squeeze'],
  },
  {
    id: 'exchange_collapse',
    name: 'Exchange Hack / Bankruptcy',
    category: 'crypto',
    watch: 'BTC / ALTCOINS / GOLD',
    rumorExample: 'MAJOR CRYPTO EXCHANGE PAUSES WITHDRAWALS FOR "MAINTENANCE"',
    bullishExample: 'EXCHANGE RESUMES WITHDRAWALS — PROOF OF RESERVES VERIFIED',
    bearishExample: 'MAJOR CRYPTO EXCHANGE FILES BANKRUPTCY — BILLIONS MISSING',
    typicalOdds: [64, 36],
    keyAssets: ['btc', 'altcoins', 'gold'],
    keywords: ['exchange', 'withdrawals', 'bankruptcy', 'hack', 'stablecoin', 'depeg', 'tether'],
  },
  {
    id: 'sovereign_btc',
    name: 'Sovereign BTC Adoption',
    category: 'crypto',
    watch: 'BTC / ALTCOINS',
    rumorExample: 'FINANCE MINISTER HINTS AT STRATEGIC BITCOIN RESERVE BILL',
    bullishExample: 'PARLIAMENT PASSES BITCOIN RESERVE BILL — SOVEREIGN FOMO BEGINS',
    bearishExample: 'BITCOIN RESERVE BILL REJECTED IN COMMITTEE',
    typicalOdds: [58, 42],
    keyAssets: ['btc', 'altcoins', 'gold'],
    keywords: ['legal tender', 'bitcoin reserve', 'sovereign', 'brics'],
  },

  // TECH & TESLA
  {
    id: 'nvidia_earnings',
    name: 'Nvidia / Mega-Cap AI Earnings',
    category: 'tech',
    watch: 'NASDAQ / LITHIUM',
    rumorExample: 'NVIDIA EARNINGS AFTER CLOSE — AI CHIP DEMAND IN THE SPOTLIGHT',
    bullishExample: 'NVIDIA EARNINGS OBLITERATE ESTIMATES — AI BOOM ACCELERATES',
    bearishExample: 'NVIDIA GUIDES LOWER ON EXPORT CURBS — TECH SELLS OFF',
    typicalOdds: [64, 36],
    keyAssets: ['nasdaq', 'tesla', 'btc', 'lithium'],
    keywords: ['nvidia', 'earnings', 'ai', 'gpu', 'semiconductor', 'chips'],
  },
  {
    id: 'tech_antitrust_whistleblower',
    name: 'Big Tech Antitrust / Whistleblower',
    category: 'tech',
    watch: 'NASDAQ / TESLA',
    rumorExample: 'WHISTLEBLOWER HANDS INTERNAL ACCOUNTING MEMOS TO DOJ',
    bullishExample: 'DOJ CLOSES PROBE WITH MINOR FINE — BIG TECH EXHALES',
    bearishExample: 'DOJ LAUNCHES BREAKUP LAWSUIT — TECH GIANTS PLUNGE',
    typicalOdds: [57, 43],
    keyAssets: ['nasdaq', 'tesla', 'gold'],
    keywords: ['whistleblower', 'doj', 'antitrust', 'probe', 'accounting', 'sec'],
  },
  {
    id: 'tesla_deliveries',
    name: 'Tesla Deliveries / Product Reveal',
    category: 'tesla',
    watch: 'TESLA / LITHIUM',
    rumorExample: 'TESLA DELIVERY LOTS REPORTEDLY EMPTY AHEAD OF QUARTERLY REPORT',
    bullishExample: 'TESLA REPORTS RECORD DELIVERIES — STOCK SURGES',
    bearishExample: 'TESLA MISSES DELIVERIES BY WIDE MARGIN — SHARES SLUMP',
    typicalOdds: [61, 39],
    keyAssets: ['tesla', 'lithium', 'nasdaq'],
    keywords: ['tesla', 'deliveries', 'robotaxi', 'cybertruck', 'budget model', 'elon'],
  },
  {
    id: 'tesla_recall',
    name: 'Tesla Recall / Autopilot Investigation',
    category: 'tesla',
    watch: 'TESLA / LITHIUM',
    rumorExample: 'REGULATORS OPEN URGENT REVIEW OF AUTOPILOT SAFETY DATA',
    bullishExample: 'REGULATORS CLEAR AUTOPILOT WITH OVER-THE-AIR PATCH',
    bearishExample: 'MANDATORY RECALL ORDERED ON 2 MILLION VEHICLES — TESLA TANKS',
    typicalOdds: [64, 36],
    keyAssets: ['tesla', 'lithium', 'nasdaq'],
    keywords: ['recall', 'autopilot', 'nhtsa', 'battery'],
  },

  // ENERGY & NUCLEAR
  {
    id: 'opec_meeting',
    name: 'OPEC Emergency Output Decision',
    category: 'energy',
    watch: 'OIL / GOLD',
    rumorExample: 'OPEC CALLS SURPRISE WEEKEND MEETING IN VIENNA',
    bullishExample: 'OPEC SLASHES OUTPUT BY 3M BARRELS/DAY — CRUDE EXPLODES',
    bearishExample: 'OPEC BREAKS RANKS AND FLOODS MARKET — OIL TUMBLES',
    typicalOdds: [62, 38],
    keyAssets: ['oil', 'gold', 'emerging', 'nasdaq'],
    keywords: ['opec', 'barrels', 'crude', 'output', 'oil'],
  },
  {
    id: 'pipeline_sabotage',
    name: 'Pipeline / Tanker Incident',
    category: 'energy',
    watch: 'OIL / DEFENSE ETF',
    rumorExample: 'REPORTS OF EXPLOSION AT MAJOR PIPELINE — INSPECTORS DISPATCHED',
    bullishExample: 'SABOTAGE CONFIRMED — PIPELINE OFFLINE FOR MONTHS, OIL SOARS',
    bearishExample: 'FALSE ALARM — PIPELINE DAMAGE MINIMAL AND BACK ONLINE',
    typicalOdds: [56, 44],
    keyAssets: ['oil', 'defense', 'gold'],
    keywords: ['pipeline', 'tanker', 'hormuz', 'sabotage', 'refinery', 'shipping'],
  },
  {
    id: 'nuclear_vote',
    name: 'Nuclear Power Approval / Restart',
    category: 'energy',
    watch: 'URANIUM / DEFENSE ETF',
    rumorExample: 'ENERGY MINISTERS CALL LATE VOTE ON NEW NUCLEAR REACTORS',
    bullishExample: 'NUCLEAR RENAISSANCE: 50 NEW REACTORS APPROVED GLOBALLY',
    bearishExample: 'NUCLEAR EXPANSION BILL DEFEATED IN PARLIAMENT',
    typicalOdds: [65, 35],
    keyAssets: ['uranium', 'defense', 'oil'],
    keywords: ['nuclear', 'reactor', 'uranium', 'power grid', 'data center'],
  },

  // GEOPOLITICAL
  {
    id: 'military_buildup',
    name: 'Border Mobilization / Strait Crisis',
    category: 'geopolitical',
    watch: 'DEFENSE ETF / OIL / GOLD',
    rumorExample: 'SATELLITE IMAGERY SHOWS UNUSUAL TROOP BUILDUP NEAR STRAIT',
    bullishExample: 'EMERGENCY DIPLOMATIC BREAKTHROUGH — TROOPS PULL BACK',
    bearishExample: 'FULL MOBILIZATION CONFIRMED — DEFENSE AND OIL SURGE AS TECH DROPS',
    typicalOdds: [58, 42],
    keyAssets: ['defense', 'oil', 'gold', 'nasdaq', 'emerging', 'tesla'],
    keywords: ['mobiliz', 'taiwan', 'baltic', 'strait', 'blockade', 'pentagon', 'nato', 'summit', 'ceasefire'],
  },
  {
    id: 'lithium_nationalization',
    name: 'Resource Nationalization / Export Ban',
    category: 'geopolitical',
    watch: 'LITHIUM / EMERGING MKT / TESLA',
    rumorExample: 'MINING MINISTER THREATENS STATE TAKEOVER OF LITHIUM DEPOSITS',
    bullishExample: 'COURTS BLOCK SEIZURES — MINING COMPANIES SIGN NEW DEAL',
    bearishExample: 'STATE LITHIUM MONOPOLY FORMED — LITHIUM SPIKES AS EMERGING DROPS',
    typicalOdds: [58, 42],
    keyAssets: ['lithium', 'emerging', 'tesla', 'gold'],
    keywords: ['nationaliz', 'rare earth', 'export ban', 'lithium', 'mines', 'tariffs'],
  },

  // BIOTECH
  {
    id: 'fda_drug_review',
    name: 'FDA Fast-Track / Clinical Trial Review',
    category: 'biotech',
    watch: 'BIOTECH ETF',
    rumorExample: 'FDA SAFETY PANEL CALLS URGENT REVIEW ON BLOCKBUSTER TRIAL',
    bullishExample: 'FDA GRANTS BREAKTHROUGH APPROVAL — BIOTECH GOES PARABOLIC',
    bearishExample: 'CLINICAL TRIAL HALTED OVER SIDE EFFECTS — BIOTECH CRASHES',
    typicalOdds: [64, 36],
    keyAssets: ['biotech', 'nasdaq'],
    keywords: ['fda', 'clinical trial', 'pharma', 'drug', 'biotech', 'merger', 'longevity'],
  },

  // COMMODITIES & BLACK SWANS
  {
    id: 'coffee_weather_shock',
    name: 'Brazil Coffee Frost / Drought',
    category: 'commodities',
    watch: 'COFFEE',
    rumorExample: 'METEOROLOGISTS WARN OF RECORD FROST HEADING FOR BRAZIL COFFEE BELT',
    bullishExample: 'BRAZIL HARVEST WIPED OUT — COFFEE FUTURES EXPLODE',
    bearishExample: 'STORM MISSES GROWING REGION — COFFEE PRICES NORMALIZE',
    typicalOdds: [60, 40],
    keyAssets: ['coffee', 'emerging'],
    keywords: ['coffee', 'brazil', 'frost', 'drought', 'harvest', 'crop'],
  },
  {
    id: 'gold_shock',
    name: 'Central Bank Gold Rush / Asteroid Gold Shock',
    category: 'commodities',
    watch: 'GOLD',
    rumorExample: 'NASA PROBE DETECTS MASSIVE METALLIC DEPOSIT ON NEAR-EARTH ASTEROID',
    bullishExample: 'CENTRAL BANKS ANNOUNCE RECORD GOLD BUYING — SAFE HAVEN SURGES',
    bearishExample: 'TRILLION-DOLLAR GOLD ASTEROID CONFIRMED — GOLD PLUNGES',
    typicalOdds: [59, 41],
    keyAssets: ['gold', 'defense', 'btc'],
    keywords: ['gold', 'asteroid', 'central bank', 'safe haven', 'bullion'],
  },
]

export const FLAVOR_STYLE_EXAMPLES = [
  'JIM CRAMER SAYS TO BUY — RETAIL IMMEDIATELY SHORTS',
  '@WolfOfMiami99 JUST MADE $4.2M ON BTC. SINGLE TRADE.',
  '@MoonMan_la JUST LOST $15M ON BIOTECH.',
  'JUST IN: BLACKROCK CEO CALLS BITCOIN "DIGITAL GOLD" ON LIVE TV',
  'HEDGE FUND MANAGER SEEN CRYING IN LAMBO',
  'ELON MUSK CLAIMS GDP WILL GROW 100X THANKS TO HUMANOID ROBOTS',
  'ROGAN SAYS HE\'S GOING ALL IN ON TECH — 4 HOUR EPISODE',
  'REPORT: CYBERTRUCK SPOTTED IN EVERY WHOLE FOODS PARKING LOT IN AMERICA',
]

export function formatCanonForPrompt(): string {
  const lines = CANON_BEATS.map(
    (b) =>
      `- ${b.id} (${b.category}, watch: "${b.watch}", assets: ${b.keyAssets.join(', ')}, odds ~${b.typicalOdds[0]}/${b.typicalOdds[1]}): rumor "${b.rumorExample}" -> bull "${b.bullishExample}" | bear "${b.bearishExample}"`
  )
  return [
    '## Familiar Market Hustle Canon Beats (USE 6-8 OF THESE SO PLAYERS RECOGNIZE THE SETUPS!)',
    ...lines,
    '',
    '## Market Hustle Flavor/Gossip Voice Examples (ALL CAPS, punchy, funny)',
    ...FLAVOR_STYLE_EXAMPLES.map((f) => `- "${f}"`),
  ].join('\n')
}
