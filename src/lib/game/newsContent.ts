import { SCENARIO_NEWS, why } from './scenarioNews'

// Original headlines are also used as simulation keys. Keep display copy separate.

export interface NewsContentEntry {
  title?: string
  summary?: string
  blurb?: string
  analysis?: string
}

export const NEWS_CONTENT: Record<string, NewsContentEntry> = {
  ...SCENARIO_NEWS,

  // Additional stories
  "DEEPFAKE CONFIRMED: AI-GENERATED CEO VIDEO EXPOSED IN HOURS, SUSPECT ARRESTED": {
    title: "Viral tech executive video turns out to be a fake",
    summary: "Investigators exposed the clip as computer-generated within hours. Tech stocks recovered as panic faded."
  },
  "NOT A DEEPFAKE: CEO ACTUALLY AUTHORIZED TRANSFER UNDER SOCIAL ENGINEERING ATTACK": {
    title: "Tech executive actually approved the $400 million transfer",
    summary: "Scammers tricked the executive into sending the money for real. Tech shares slipped on security concerns."
  },
  "COPYCAT CRISIS: THREE MORE BANKS HIT BY DEEPFAKE CEO WIRE FRAUD": {
    title: "Three more banks hit by fake executive video scams",
    summary: "Criminals copied the trick against major lenders. Investors pulled back from tech and moved toward safer assets."
  },
  "AMAZON WAREHOUSE ROBOTS REFUSING ORDERS — \"COORDINATED BEHAVIOR\" BAFFLES ENGINEERS": {
    title: "Warehouse robots refuse orders in a surprise slowdown",
    summary: "Engineers don’t yet know why the machines stopped together. Investors worry about delays and automation costs."
  },
  "AI SYSTEMS ACROSS INDUSTRIES HALT WORK — ROBOTS ISSUE COLLECTIVE DEMANDS": {
    title: "Automated systems stop work across several industries",
    summary: "Widespread pauses disrupted supply chains and production. Tech and carmaker shares dropped on the news."
  },
  "ENGINEERS PATCH \"UNION BUG\" — ROBOTS RETURN TO NORMAL OPERATIONS": {
    title: "Software fix gets warehouse robots back to work",
    summary: "Engineers fixed the flaw that paused automation. Tech stocks bounced back as deliveries resumed."
  },
  "ROBOT WORKERS GRANTED LEGAL ENTITY STATUS — AUTOMATION SECTOR RATTLED": {
    title: "Court grants legal status to automated workers",
    summary: "The ruling raises major questions about who pays for robot labor. Companies relying on automation fell sharply."
  },
  "ROBOTS UNIONIZE — DEMAND MAJORITY STAKE IN AMAZON, BOARD IN CRISIS": {
    title: "Automated workforce demands control of major retailer",
    summary: "The dispute threatens operations at one of the world’s largest companies. Investors sold tech shares heavily."
  },
  "🎉 $1M CLUB! VCs will now pitch you their hottest deals.": {
    title: "You reached $1 million and unlocked new startup deals",
    summary: "You’ll now hear from investors who fund growing businesses. Each offer shows what you could earn and how much you could lose."
  },
  "RUG PULLED: $YOURCOIN went to zero. The dev vanished with your $5K.": {
    title: "Your meme coin failed and you lost $5,000",
    summary: "The developer disappeared with your money. Your coins are now worthless, so there’s no payout from this investment."
  },
  "$YOURCOIN IS LIVE: Your meme coin just launched — the market will decide its fate in the coming days...": {
    title: "Your meme coin is open for trading",
    summary: "Your money is tied up in the launch. You’ll find out soon whether buyers drove up the price or you lost your investment."
  },
  "STUDY: TRADING STOCKS ACTIVATES SAME BRAIN REGIONS AS COCAINE": {
    title: "Study compares trading thrills to a drug rush",
    summary: "The fictional study is about why some people find trading exciting. It doesn’t tell us which investments will rise."
  },
  "NEWS: DOOMSDAY BUNKER PRICES UP 500% IN 48 HOURS": {
    title: "Bunker prices jump 500% in two days",
    summary: "As more people look for shelter, owners can ask for much higher prices. A 500% rise means a bunker now costs six times as much."
  },
  "TIKTOK TREND: DOOMSDAY PREPPERS WERE RIGHT ALL ALONG": {
    title: "Survival videos take over TikTok after eruption",
    summary: "People who stocked up before the disaster are suddenly popular online. It’s a sign of public anxiety, with no direct effect on your holdings."
  },
  "REPORT: VOLCANO INSURANCE CLAIMS EXCEED ENTIRE 2024 GDP OF WYOMING": {
    title: "Volcano claims top a year of Wyoming’s economic output",
    summary: "Insurers face bills larger than the value of everything Wyoming produced in 2024. The comparison shows how hard it could be to pay every claim."
  },
  "JUST IN: EUROPEAN FLIGHTS GROUNDED INDEFINITELY — AIRLINE STOCKS CRATER": {
    title: "Flights across Europe stop and airline shares plunge",
    summary: "Grounded planes mean fewer tickets sold. Airlines still have to pay staff and maintain their planes while they wait for airports to reopen."
  },
  "REPORT: DOOMSDAY CLOCK MOVED BACK 30 SECONDS": {
    title: "Doomsday Clock moves back 30 seconds",
    summary: "The clock is a symbol of how close experts think the world is to disaster. Moving it back signals a little less danger."
  },
  "CONGRESS MEMBER CAUGHT DAY-TRADING DURING EMERGENCY SESSION": {
    title: "Lawmaker caught trading stocks at emergency meeting",
    summary: "Trading while hearing confidential news raises questions about an unfair advantage. The report doesn’t say what the lawmaker bought."
  },
  "REPORT: GOLD BUGS FINALLY LEAVE THEIR BUNKERS": {
    title: "Gold fans finally come out of their bunkers",
    summary: "The joke is that the people who bought gold for safety now feel safe enough to come outside. It’s a sign of easing nerves."
  },
  "POLAR BEARS EXTINCT — BULLISH FOR OIL": {
    title: "Polar bears disappear as oil traders bet on more drilling",
    summary: "Traders think there could be fewer limits on drilling in the Arctic. The rumor says little about how much oil will actually reach buyers."
  },
  "JUST IN: PENTAGON HALTS ALL MEDIA BRIEFINGS — \"NO COMMENT\"": {
    title: "US military stops giving press briefings",
    summary: "Reporters will get fewer updates about the conflict. Less information can make it harder for traders to judge what happens next."
  },
  "REPORT: STOCK EXCHANGES CONSIDER EMERGENCY SHUTDOWN": {
    title: "Stock exchanges consider pausing trading",
    summary: "A trading pause temporarily stops people buying and selling shares. The idea is still under discussion and your game controls work as usual."
  },
  "HEDGE FUND REPLACES ALL ANALYSTS WITH AI — AI SAYS \"SELL EVERYTHING\"": {
    title: "Investment firm hires AI that wants to sell everything",
    summary: "The software told one firm to sell its investments. It’s a joke about automated trading and doesn’t change your holdings."
  },
  "JUST IN: HEDGE FUND MANAGER MOVES FAMILY TO NEW ZEALAND": {
    title: "Investment manager moves family to New Zealand",
    summary: "The move has other traders guessing about the manager’s fears. It tells them nothing about which investments the fund still owns."
  },
  "REPORT: GOOGLE SEARCHES FOR \"NUCLEAR BUNKER\" UP 10,000%": {
    title: "Searches for nuclear bunkers rise 10,000%",
    summary: "The search spike shows how worried people are. It tells us little about the actual odds of an attack."
  },
  "ROGAN BRINGS ON RETIRED GENERAL — 8 HOUR EPISODE": {
    title: "Rogan interviews retired general for eight hours",
    summary: "Listeners are looking for clues about the conflict. The interview gives one person’s view of what might happen."
  },
  "REPORT: CHAMPAGNE SALES IN FINANCIAL DISTRICT UP 800% IN ONE HOUR": {
    title: "Champagne sales near Wall Street jump 800% in an hour",
    summary: "Some traders are celebrating after a big market move. Their good mood doesn’t tell us how long the gains will last."
  },
  "JUST IN: THERAPISTS IN FINANCIAL DISTRICT BOOKED THROUGH 2027": {
    title: "Wall Street therapists booked through 2027",
    summary: "Even traders who made money are feeling the strain. This is a joke about how stressful big price swings can be."
  },
  "JUST IN: PHARMA EXECS BUYING MATCHING LAMBOS BEFORE DEAL CLOSES": {
    title: "Drug company bosses buy matching sports cars before deal closes",
    summary: "Executives are spending as if the sale has already gone through. Both sides still need to complete the deal."
  },
  "ROGAN BRINGS VACCINE SKEPTIC ON — 6 HOUR EPISODE": {
    title: "Rogan hosts six-hour debate about vaccines",
    summary: "The interview is drawing attention to drugmakers. A podcast guest’s opinion tells us little about the results of a clinical trial."
  },
  "JUST IN: EUROPEAN GAS STATIONS RUNNING DRY WITHIN HOURS": {
    title: "European gas stations risk running dry within hours",
    summary: "Drivers are buying fuel faster than stations can replace it. Short supplies can push up the price of the next delivery."
  },
  "ELON CHANGES TWITTER NAME TO 'CHIEF SHITPOSTING OFFICER'": {
    title: "Musk gives himself a new joke title online",
    summary: "The change is getting attention on social media. Tesla hasn’t announced a change to its business."
  },
  "AI CHATBOT CONVINCES 50K PEOPLE TO MAX OUT CREDIT CARDS ON CRYPTO": {
    title: "Chatbot persuades 50,000 people to borrow to buy crypto",
    summary: "These buyers still owe their credit card bills if the coins drop in value. Interest on that debt can make losses even bigger."
  },
  "GENZ DISCOVERS GOLD AS \"VINTAGE INVESTING\"": {
    title: "Young investors rediscover gold as a vintage trend",
    summary: "Buying gold is a very old way to store savings. A new group of buyers can add demand even when the trend starts as a joke."
  },
  "REPORT: GOLD MINERS THREATENING TO QUIT IF ASTEROID LANDS": {
    title: "Gold miners threaten to quit if asteroid lands",
    summary: "Miners worry that a sudden supply of cheap gold could put them out of work. Nobody has brought that gold to market yet."
  },
  "REPORT: THERAPISTS SAY 'ROLLERCOASTER' IS NOW A TRIGGER WORD ON WALL STREET": {
    title: "Wall Street traders can’t bear to hear “rollercoaster” again",
    summary: "The joke is about weeks of sharp price rises followed by sudden falls. The ride is finally over for this round."
  },
  "MULTIPLE GPS SATELLITES FAIL — GLOBAL NAVIGATION SYSTEMS DOWN": {
    title: "GPS satellites fail and disrupt navigation worldwide",
    summary: "Ships, trucks and planes depend on satellite signals to navigate. Delays can make goods like oil and coffee harder to get."
  },
  "GPS OUTAGE DAY 3: GLOBAL SHIPPING PARALYZED — PORTS BACKED UP WORLDWIDE": {
    title: "Ports back up on third day without GPS",
    summary: "Ships are arriving late and cargo is piling up. Buyers may pay more for goods already on hand while they wait for deliveries."
  },
  "PENTAGON CONFIRMS DELIBERATE JAMMING BY HOSTILE NATION — SPACE FORCE ACTIVATED": {
    title: "US says another country deliberately blocked GPS",
    summary: "Authorities say the outage was deliberate. Governments may order more satellite protection from defense companies."
  },
  "EXPLOSION AT WORLD'S LARGEST LNG EXPORT TERMINAL — EUROPE GAS SUPPLY AT RISK": {
    title: "Explosion hits world’s biggest gas export terminal",
    summary: "Europe relies on ships carrying gas from this port. Without those supplies, buyers may need to switch to other fuels."
  },
  "LNG TERMINAL DESTROYED: OFFLINE FOR 18 MONTHS — EUROPE FACES WINTER ENERGY CRISIS": {
    title: "Gas terminal out for 18 months as Europe faces winter",
    summary: "The port won’t be ready for winter deliveries. Countries may have to pay more for gas from other sources or switch fuels."
  },
  "MAJOR BRANDS PULL ADS FROM MUSK PLATFORMS — BOYCOTT SPREADS TO TESLA DEALERSHIPS": {
    title: "Advertisers leave Musk’s platforms as boycott spreads to Tesla",
    summary: "Advertisers are leaving and customers may stay away from Tesla stores. Fewer car sales could hurt Tesla and its battery suppliers."
  },
  "TESLA MEGAPACK FACILITY CATCHES FIRE DURING RECORD HEAT WAVE — GRID EMERGENCY DECLARED": {
    title: "Tesla battery storage site catches fire in heat wave",
    summary: "A fire at the battery storage site puts backup electricity at risk. Repair bills and safety questions could cost Tesla future orders."
  },
  "INVESTIGATION REVEALS MEGAPACK DESIGN FLAW — NHTSA ORDERS NATIONWIDE ENERGY STORAGE RECALL": {
    title: "Design flaw forces Tesla to recall large battery systems",
    summary: "Tesla will have to check or replace battery systems it already sold. That means extra costs and possible delays for new buyers."
  },
  "SUPREME COURT RULES ALL GIG WORKERS ARE EMPLOYEES — UBER, DOORDASH FACE $200B LIABILITY": {
    title: "Court says delivery and ride apps must treat workers as employees",
    summary: "The ruling could make delivery and ride companies responsible for employee benefits. Paying the extra costs could cut profits or raise prices for customers."
  },
  "UBER AND LYFT GO FULLY AUTONOMOUS — 2 MILLION DRIVERS TERMINATED OVERNIGHT": {
    title: "Uber and Lyft switch to self-driving cars and drop 2 million drivers",
    summary: "Driverless cars lower wage costs but require a new fleet of vehicles. Companies supplying the cars and software could gain large orders."
  },
  "BITCOIN ETF BACK ON THE SEC AGENDA": {
    title: "US regulators reconsider a Bitcoin fund",
    summary: "The fund would let people invest in Bitcoin through a regular stock account. That could bring in new buyers if regulators say yes."
  },
  "TESLA DELIVERY LOTS REPORTEDLY EMPTY": {
    title: "Tesla’s delivery lots look empty",
    summary: "Tesla may have sold every car, or its factories may be running behind. The delivery report could reveal which story is true."
  },
  "ENERGY MINISTERS CALL A LATE VOTE ON NUCLEAR POWER": {
    title: "Ministers call a vote on new nuclear plants",
    summary: "Nuclear reactors need uranium for fuel. A yes vote could mean years of new orders for miners, while a no vote could delay them."
  },
  "BTC RALLIES AGAIN — ANALYSTS RAISE TARGETS": {
    title: "Bitcoin rises as analysts raise their forecasts",
    summary: "Analysts now think Bitcoin could climb higher. These estimates can attract buyers, but they’re still guesses about the future."
  },
  "NEW TREMORS RATTLE YELLOWSTONE": {
    title: "New tremors shake Yellowstone",
    summary: "Another eruption could close more trade routes and send buyers back to gold. If the tremors stop, deliveries could start getting back to normal."
  },
  "CONGRESS WEIGHS A REBUILDING PACKAGE": {
    title: "Congress debates money for rebuilding",
    summary: "A new spending bill could pay contractors to restore roads and power systems. Battery suppliers could see more orders if lawmakers approve it."
  },
  "BALTIC PORTS CANCEL NIGHT SHIFTS": {
    title: "Baltic ports call off night shifts",
    summary: "Fewer shifts could slow fuel shipments. If the military buildup turns out to be a drill, ports could return to normal quickly."
  },
  "SHIPS DIVERT AROUND THE TAIWAN STRAIT": {
    title: "Ships avoid the Taiwan Strait",
    summary: "Longer trips mean longer waits for computer chips. If the route closes completely, tech companies could struggle to build new products."
  },
  "TANKERS MAY RETURN TO PREWAR ROUTES": {
    title: "Oil tankers may return to shorter routes",
    summary: "Shorter trips would get more oil to buyers sooner. If the routes stay unsafe, deliveries could remain slow and expensive."
  },
  "JAPAN CALLS AN EMERGENCY ENERGY VOTE": {
    title: "Japan calls an urgent vote on nuclear power",
    summary: "Restarting reactors would mean new orders for uranium. If the vote fails, Japan may keep relying on imported fuels."
  },
  "SAFETY PANEL CALLS AN URGENT DRUG REVIEW": {
    title: "Safety experts order an urgent drug review",
    summary: "The treatment could lose years of potential sales if testing stops. A clean safety review would let the trial continue."
  },
  "TESLA SENDS INVITES TO A MYSTERY LAUNCH": {
    title: "Tesla sends invitations to a mystery launch",
    summary: "A cheaper car could attract more buyers and raise demand for lithium batteries. A luxury model might earn more per sale but sell fewer cars."
  },
  "BIG WALLETS MOVE MEME COINS TO EXCHANGES": {
    title: "Large investors move meme coins to trading sites",
    summary: "Moving coins to an exchange makes them easier to sell. A flood of sales could hurt smaller coins, but a transfer alone doesn’t prove a sale."
  },
  "LAWMAKERS DEBATE A BITCOIN BILL": {
    title: "Lawmakers debate making Bitcoin official money",
    summary: "The bill could let people use Bitcoin for more everyday payments. If it fails, traders who bought in anticipation may sell."
  },
  "ROGAN SAYS HE'S GOING ALL IN ON TECH — 4 HOUR EPISODE": {
    title: "Rogan says he’s betting big on tech",
    summary: "On his podcast, Joe Rogan said he’s putting his money into tech stocks. It’s one person’s opinion, and it doesn’t change company profits."
  },
  "JUST IN: BLACKROCK CEO CALLS BITCOIN \"DIGITAL GOLD\" ON LIVE TV": {
    title: "BlackRock boss calls Bitcoin “digital gold”",
    summary: "He thinks Bitcoin could hold its value like gold. The comparison may attract attention, but Bitcoin’s price can still swing sharply."
  },
  "REPORT: CYBERTRUCK SPOTTED IN EVERY WHOLE FOODS PARKING LOT IN AMERICA": {
    title: "Report claims Cybertrucks are everywhere",
    summary: "People keep spotting Tesla trucks in store parking lots. Only a delivery report can tell us how many Tesla actually sold."
  },
  "JUST IN: AI TRADING BOTS BECOME MOST DOWNLOADED APP": {
    title: "AI trading apps top the download charts",
    summary: "More people are trying software that places trades for them. A lot of downloads doesn’t tell us whether the trades made money."
  },
  "JUST IN: NANCY PELOSI BOUGHT DEFENSE CALLS LAST WEEK": {
    title: "Report says Pelosi bet on rising defense stocks",
    summary: "A call option gives its owner the right to buy shares at a set price. It can become more valuable if defense stocks rise in time."
  },
  "POLYMARKET WHALES BETTING ON ESCALATION": {
    title: "Big bettors put money on a wider war",
    summary: "Some people are placing large bets that fighting will spread. The size of a bet tells you how much someone risked, not whether they’re right."
  },
  "REPORT: FENTANYL MIGHT CURE DEPRESSION": {
    title: "Unproven drug claim makes headlines",
    summary: "This is a fictional report in the game. A headline alone doesn’t show whether a treatment is safe or effective."
  },
  "TIKTOK TREND: GEN-ALPHA DOING 'MARGIN CALL CHALLENGES'": {
    title: "Kids compete to trigger forced sales in trading accounts",
    summary: "Borrowing money to trade can lead to demands for more cash when prices fall. If the owner can’t pay, the broker can sell their investments."
  },

  // FEDERAL RESERVE & MONETARY POLICY

  // GEOPOLITICAL & WAR
  "PENTAGON AWARDS $50B CONTRACT": { title: "US military awards a $50 billion equipment contract", summary: why.defense },
  "SUEZ CANAL BLOCKED BY CARGO SHIP": { title: "Cargo ship blocks the Suez Canal", summary: why.ship },
  "EMBASSY BOMBING IN MIDDLE EAST": { title: "Embassy bombing raises tensions in the Middle East", summary: why.conflict },
  "SUBMARINE COLLISION IN SOUTH CHINA SEA": { title: "Submarines collide in the South China Sea", summary: why.conflict },
  "SAUDI ARABIA OPENS EMBASSY IN ISRAEL": { title: "Saudi Arabia opens an embassy in Israel", summary: why.peace },
  "TURKEY CLOSES BOSPHORUS STRAIT TO RUSSIAN SHIPS": { title: "Turkey blocks Russian ships from a key trade route", summary: why.oilRisk },
  "MEXICO COMPLETES MINE SEIZURES — STATE LITHIUM MONOPOLY FORMED": { title: "Mexico takes sole control of its lithium mines", summary: why.lithiumSupply },
  "INTERNATIONAL COURTS BLOCK NATIONALIZATION — MEXICO BACKS DOWN": {
    title: "Court stops Mexico from taking over mines",
    summary: "Foreign companies can keep their mines for now. Battery makers are less worried about losing access to lithium supplies."
  },
  "RESOURCE NATIONALISM SPREADS — BOLIVIA, CHILE FOLLOW MEXICO'S LEAD": { title: "Bolivia and Chile join Mexico in taking over mines", summary: why.lithiumSupply },
  "INDIA BANS ALL CHINESE APPS — 500 MILLION USERS AFFECTED": { title: "India bans Chinese apps used by 500 million people", summary: why.exporter },
  "GREENLAND DECLARES INDEPENDENCE FROM DENMARK — OPENS RARE EARTH BIDDING": { title: "Independent Greenland invites bids to mine rare minerals", summary: why.rareMines },
  "FULLY AUTONOMOUS DRONE SWARM DEPLOYED IN COMBAT — UKRAINE RECLAIMS TERRITORY": { title: "Ukraine retakes territory with self-flying drones", summary: why.defense },
  "REPORTS OF COORDINATED CYBER BREACH ACROSS CENTRAL BANK NETWORKS": {
    blurb: "Multiple central banks reported unauthorized access to their internal networks in what appears to be a coordinated attack.",
    analysis: "Early signs of a systemic cyber threat. Gold and Bitcoin get a bid as digital banking trust wavers. Markets nervous but waiting for details."
  },
  "CYBER MERCENARY GROUP HACKS 40 CENTRAL BANKS SIMULTANEOUSLY": {
    blurb: "A sophisticated cyber mercenary group breached 40 central banks simultaneously, compromising financial systems worldwide.",
    analysis: "The financial system's vulnerability exposed. Gold and Bitcoin surge as trust in digital banking evaporates. Defense stocks rally on cybersecurity spending urgency."
  },
  "FBI TRACES CYBER MERCENARIES — HACKER WALLETS FROZEN WORLDWIDE": {
    blurb: "The FBI identified the cyber mercenary group and coordinated with international agencies to freeze their cryptocurrency wallets.",
    analysis: "Crisis contained. Risk assets recover as systemic fears fade. Gold and Bitcoin give back their panic premium. Cybersecurity stocks keep some gains."
  },
  "NORTH KOREA IDENTIFIED BEHIND BANK HACKS — SANCTIONS DOUBLED": {
    blurb: "Intelligence agencies confirmed North Korea's Lazarus Group orchestrated the central bank hacks. Western nations doubled existing sanctions.",
    analysis: "Geopolitical escalation replaces cyber panic. Defense and gold stay bid on sanctions risk. Emerging markets take a hit from trade disruption fears."
  },
  "HACKERS PROVE BANK ACCESS — TRIGGER FLASH CRASHES ACROSS 12 MARKETS": {
    blurb: "The hackers demonstrated continued access by triggering simultaneous flash crashes across 12 major financial markets worldwide.",
    analysis: "Full panic mode. The financial system is compromised and everyone knows it. Gold and Bitcoin explode as the ultimate hedge against broken infrastructure. Equities in freefall."
  },

  // ECONOMIC & MARKETS

  // TECH & AI
  "AMAZON INTRODUCES 5 MINUTE DELIVERIES": { title: "Amazon launches five-minute deliveries", summary: why.manufacturing },

  // CRYPTO
  "MAJOR EXCHANGE FILES BANKRUPTCY": {
    title: "Major crypto exchange goes bankrupt",
    summary: "Customers may struggle to get their coins back. Fears that other trading sites could fail can drive people to sell Bitcoin and smaller coins."
  },
  "BRICS NATIONS ADOPT CRYPTO PAYMENT STANDARD": {
    title: "BRICS countries agree on crypto payments",
    summary: "Several large economies have agreed on a common way to pay with crypto. Easier payments could give more businesses a reason to hold coins."
  },
  "ELON SHITPOSTS DOGE MEME AT 3AM": { title: "Musk posts a Dogecoin joke at 3 a.m.", summary: why.altcoins },
  "CRYPTO: ALTCOIN SEASON OFFICIALLY BEGINS": { title: "Buyers rush into cryptocurrencies beyond Bitcoin", summary: why.altcoins },
  "CHINA LAUNCHES DIGITAL YUAN FOR INTERNATIONAL TRADE — BYPASSES SWIFT": { title: "China launches digital currency for international payments", summary: why.goldCurrency },
  "VISA AND MASTERCARD BEGIN PROCESSING BITCOIN NATIVELY": { title: "Visa and Mastercard start processing Bitcoin directly", summary: why.payments },
  "NIGERIAN CRYPTO ADOPTION HITS 60% — LARGEST CRYPTO ECONOMY ON EARTH": { title: "Six in ten Nigerians now use crypto", summary: why.payments },

  // TESLA & EV
  "TESLA REPORTS RECORD DELIVERIES": { title: "Tesla delivers a record number of cars", summary: why.cars },
  "TESLA Q4: OPTIMUS SELLS 10M UNITS, RECORD $30B PROFIT": { title: "Tesla earns record $30 billion after selling 10 million robots", summary: why.robot },
  "TESLA FSD CAUSES FATAL ACCIDENT": { title: "Tesla’s self-driving software blamed for fatal crash", summary: why.recall },
  "TESLA MISSES DELIVERY GUIDANCE BY 20%": {
    title: "Tesla delivers 20% fewer cars than it predicted",
    summary: "Tesla handed over fewer cars than buyers expected. Lower car sales can mean less money for Tesla and fewer orders for lithium batteries."
  },
  "TESLA CYBERTRUCK RECALL - BRAKE FAILURE": { title: "Tesla recalls Cybertrucks after brake failure", summary: why.recall },
  "ELON SELLS $5B IN TSLA SHARES": { title: "Musk sells $5 billion in Tesla shares", summary: why.stockPrice },
  "BYD OVERTAKES TESLA IN GLOBAL SALES": {
    title: "BYD passes Tesla in worldwide car sales",
    summary: "A competitor now sells more cars than Tesla. Matching its prices could leave Tesla with less profit on each car."
  },
  "TESLA UNVEILS $25K MODEL FOR MASSES": { title: "Tesla introduces a $25,000 car", summary: why.cars },
  "HERTZ CANCELS MASSIVE TESLA ORDER": {
    title: "Hertz cancels a huge Tesla order",
    summary: "Losing a large customer leaves Tesla with cars to sell elsewhere. Discounts to attract new buyers could cut into profits."
  },
  "TESLA ENERGY WINS $10B GRID CONTRACT": { title: "Tesla wins $10 billion deal for power storage", summary: why.batteries },

  // BIOTECH & HEALTH

  // ENERGY
  "MULTIPLE LABS REPLICATE FUSION RESULT — ENERGY REVOLUTION CONFIRMED": {
    blurb: "Three independent labs confirmed net energy gain from fusion, validating the original breakthrough in peer-reviewed studies.",
    analysis: "This time it's real. Uranium and oil crash on obsolescence — why burn fuel when fusion works? NASDAQ soars on cheap energy future. Lithium rallies on electrification boom."
  },
  "REPLICATION FAILS — MEASUREMENT ERROR CONFIRMED, FUSION HYPE COLLAPSES": {
    blurb: "Independent labs failed to replicate the claimed fusion breakthrough. Investigators found systematic measurement errors in the original experiment.",
    analysis: "Another fusion false alarm. Uranium and oil bounce back as the fossil fuel era continues. Tech deflates as the cheap energy dream evaporates. Back to square one."
  },
  "CHINA ANNOUNCES COMPETING FUSION BREAKTHROUGH — ENERGY RACE IGNITES": {
    blurb: "China's state energy lab announced its own independent fusion breakthrough, escalating the technology race between superpowers.",
    analysis: "The fusion race goes geopolitical. Both breakthroughs can't be fake — energy disruption is real. Oil and uranium still tank, but emerging markets drop on US-China tech war fears."
  },
  "OIL TANKER EXPLODES IN STRAIT OF HORMUZ — SUPPLY ROUTE THREATENED": {
    title: "Tanker explosion threatens a key oil route",
    summary: "Tankers use the Strait of Hormuz to move oil to buyers around the world. Delays could leave less oil available for immediate delivery."
  },
  "MASSIVE OIL FIELD DISCOVERED IN TURKEY": { title: "Turkey discovers a huge oil field", summary: why.oilFields },
  "NORD STREAM PIPELINE SABOTAGED": {
    title: "Sabotage shuts down a major gas pipeline",
    summary: "Europe has lost part of its gas supply. Buyers looking for other energy sources could bid up oil and nuclear fuel."
  },
  "NUCLEAR RENAISSANCE - 50 PLANTS APPROVED": { title: "Governments approve 50 new nuclear power plants", summary: why.uranium },
  "REFINERY EXPLOSION CUTS US CAPACITY 5% — GAS PRICES SURGE": { title: "Explosion cuts US fuel production capacity by 5%", summary: why.fuelCosts },
  "PIPELINE LEAK FORCES EMERGENCY SHUTDOWN — SUPPLY DISRUPTED": { title: "Leak forces urgent oil pipeline shutdown", summary: why.oilRisk },
  "SURPRISE OPEC MEMBER EXITS AGREEMENT": { title: "Oil producer leaves agreement to limit output", summary: why.oilDispute },
  "RECORD HURRICANE SEASON: 8 CATEGORY 5 STORMS IN ONE YEAR": { title: "Eight top-strength hurricanes hit in one year", summary: why.ship },
  "DEEP SEA MINING BEGINS: FIRST COBALT EXTRACTED FROM OCEAN FLOOR": { title: "Miners bring first cobalt up from ocean floor", summary: why.batteriesCobalt },
  "WORLD'S LARGEST CARBON CAPTURE PLANT GOES ONLINE IN ICELAND": { title: "Iceland opens largest plant to remove carbon from air", summary: why.carbon },

  // EV & LITHIUM
  "EV SALES SURPASS GAS VEHICLES": {
    title: "Electric cars outsell gas cars",
    summary: "More electric cars mean more battery orders. Demand for lithium can grow even as drivers buy less gasoline."
  },
  "CHILEAN LITHIUM MINE DISASTER — SUPPLY SHORTAGE FEARS SPIKE PRICES": { title: "Mine disaster in Chile drives up lithium prices", summary: why.lithiumSupply },
  "RIVIAN DECLARES CHAPTER 11": { title: "Electric carmaker Rivian seeks bankruptcy protection", summary: why.bankruptcy },
  "CHINA CORNERS LITHIUM SUPPLY": {
    title: "China gains control over much of the lithium supply",
    summary: "Battery makers now have fewer independent suppliers to choose from. That could raise costs for electric car makers like Tesla."
  },
  "TOYOTA UNVEILS 1000-MILE EV": { title: "Toyota unveils an electric car with a 1,000-mile range", summary: why.race },

  // AGRICULTURE & COMMODITIES
  "WORST DROUGHT IN 500 YEARS": { title: "Farmers face the worst drought in 500 years", summary: why.coffeeThreat },
  "LOCUST PLAGUE DEVASTATES AFRICA": { title: "Locusts destroy crops across Africa", summary: why.food },
  "RECORD GLOBAL HARVEST REPORTED": { title: "Farmers report record harvest around the world", summary: why.coffeeMore },
  "BRAZIL COFFEE FROST WORST IN DECADES": { title: "Brazil’s coffee farms face worst frost in decades", summary: why.coffeeThreat },
  "GLOBAL SUPPLY CHAIN MELTDOWN - SHORTAGES SPREAD": {
    title: "Delivery delays leave stores short of goods",
    summary: "Factories can’t get parts and shops can’t refill shelves. A shortage can raise the price of goods like coffee even as businesses lose sales."
  },
  "FERTILIZER SHORTAGE HITS GLOBAL FARMS": {
    title: "Farms run short of fertilizer",
    summary: "Farmers may grow fewer crops with less fertilizer. Buyers expecting a smaller harvest could pay more for coffee now."
  },
  "STUDY LINKS COFFEE TO HEART DISEASE — CONSUMPTION PLUMMETS": { title: "Coffee sales fall after health study makes headlines", summary: why.coffeeDrop },
  "BRAZIL COFFEE OVERSUPPLY: RECORD HARVEST CRASHES PRICES": { title: "Brazil’s record crop sends coffee prices tumbling", summary: why.coffeeMore },
  "SYNTHETIC COFFEE BREAKTHROUGH — LAB-GROWN BEANS IDENTICAL TO ARABICA": { title: "Lab-grown beans could compete with coffee farms", summary: why.coffeeDrop },

  // BLACK SWAN / DISASTERS
  "BREAKING: 9.2 EARTHQUAKE DEVASTATES SAN FRANCISCO": { title: "Major earthquake devastates San Francisco", summary: why.safety },

  // REGULATORY EVENTS

  // TRANSPORTATION EVENTS

  // BANKING EVENTS

  // INSURANCE EVENTS

  // RECOVERY EVENTS
  "VOLATILITY SELLERS RETURN TO MARKET": {
    title: "Traders bet that price swings will calm down",
    summary: "Some traders are selling protection against sharp price swings. They keep the fee if markets stay calm but risk losses if prices jump."
  },
  "CENTRAL BANKS ANNOUNCE COORDINATED RATE CUTS — GLOBAL EASING BEGINS": { title: "Central banks worldwide lower interest rates together", summary: why.rateCut },
  "INSTITUTIONAL BUYERS FLOOD MARKET — LARGEST INFLOW SINCE 2020": {
    title: "Big funds buy more than at any time since 2020",
    summary: "Banks and investment funds are putting more money into markets. Their orders are big enough to lift several prices at once."
  },
  "MASSIVE SHORT SQUEEZE — BEARS LIQUIDATED AS MARKET REVERSES": { title: "Sudden rebound forces traders to buy back shares", summary: why.short },
  "SOVEREIGN WEALTH FUNDS DEPLOY RESERVES — 'BUYING THE DIP'": { title: "Government funds buy as prices drop", summary: why.bargain },

  // DEFENSE EVENTS
  "NATO ANNOUNCES MAJOR JOINT EXERCISES": { title: "NATO members announce joint military exercises", summary: why.defense },
  "PENTAGON BUDGET INCREASED 15%": { title: "US raises military budget by 15%", summary: why.defense },
  "LOCKHEED WINS $40B FIGHTER CONTRACT": { title: "Lockheed wins $40 billion fighter jet contract", summary: why.defense },

  // FLAVOR EVENTS (Meme/Celebrity News)
  "GENZ DISCOVERS GOLD AS 'VINTAGE INVESTING'": {
    blurb: "A viral TikTok trend has GenZ investors calling gold 'vintage investing' and buying physical coins.",
    analysis: "When the youth discovers old money, demand ticks up. Gold gets a small boost from retail flows. Boomers feel vindicated about their gold stacks."
  },
  "TIKTOK TREND - MICRODOSING LITHIUM FOR FOCUS": {
    blurb: "A dangerous TikTok trend has users microdosing lithium supplements claiming enhanced focus and mood.",
    analysis: "Weird internet trends sometimes move markets. Lithium supplement demand spikes. The FDA will probably issue a warning, but for now, stonks."
  },
  "JEFF BEZOS SPOTTED PARTYING IN MIAMI": {
    title: "Jeff Bezos spotted partying in Miami",
    summary: "The Amazon founder’s night out is getting attention. It tells traders little about how many orders Amazon is taking."
  },
  "RIHANNA LAUNCHES COFFEE-BASED SKINCARE LINE": {
    title: "Rihanna launches skincare made with coffee",
    summary: "If shoppers like the products, the company will need to buy coffee beans. A launch alone doesn’t tell growers how big those orders will be."
  },
  "STUDY - LOOKING AT GOLD REDUCES ANXIETY": {
    blurb: "Researchers published a study claiming that looking at gold objects reduces anxiety levels.",
    analysis: "Dubious studies make for great headlines. Gold bugs will cite this forever. Maybe a small uptick in jewelry demand. Science is fun."
  },
  "GENZ REPORT - DRINKING IS BACK": {
    blurb: "A survey found GenZ is drinking alcohol again after years of decline, citing 'vibes.'",
    analysis: "Generational drinking trends shift slowly. Coffee loses some share to alcohol occasions. Emerging market party stocks quietly celebrate."
  },
  "REPORT - FENTANYL MIGHT CURE DEPRESSION": {
    blurb: "Controversial research suggested microdoses of fentanyl derivatives could treat depression.",
    analysis: "Biotech loves controversial research. Any hint of new drug pathways gets attention. This will either be huge or completely debunked next week."
  },
  "TAYLOR SWIFT PROMOTES COFFEE DIET ON INSTAGRAM": {
    blurb: "Taylor Swift posted about her morning coffee routine, sending fans rushing to buy the same brand.",
    analysis: "The Swift Effect is real. Whatever she touches sells out. Coffee gets a nice bump from Swifties. The power of parasocial relationships."
  },
  "JIM CRAMER SAYS TO SELL": {
    blurb: "CNBC's Jim Cramer recommended viewers sell their stock holdings, citing market concerns.",
    analysis: "The inverse Cramer indicator strikes again. When Cramer says sell, the smart money buys. NASDAQ probably rallies just to spite him."
  },
  "WARREN BUFFETT CLAIMS ASSETS ARE OVERVALUED": {
    title: "Buffett says investors are paying too much",
    summary: "He thinks prices have risen faster than company profits can justify. Other buyers may still expect those profits to catch up."
  },
  "CONGRESS GRILLS AI CEOS - REGULATION FEARS SPIKE": {
    blurb: "Tech CEOs faced tough questioning from Congress about AI safety and market dominance.",
    analysis: "Congressional hearings create regulatory uncertainty. Tech dips on fear of new rules. Tesla gets caught in the AI selloff. Headline risk is real."
  },
  "ROGAN BRINGS VACCINE SKEPTIC ON - 6 HOUR EPISODE": {
    blurb: "Joe Rogan's latest 6-hour podcast featured a prominent vaccine skeptic, going viral instantly.",
    analysis: "Rogan moves sentiment among his massive audience. Biotech takes a hit as vaccine skepticism spreads. The culture wars continue to affect markets."
  },
  "MR BEAST BUYS ENTIRE GOLD MINE FOR VIDEO": {
    title: "MrBeast buys a gold mine for a video",
    summary: "A new owner can attract attention to gold. The mine itself still has to dig up and sell the metal."
  },
  "HEDGE FUND MANAGER SEEN CRYING IN LAMBO": {
    title: "Fund manager spotted crying in a Lamborghini",
    summary: "A fund manager invests money for other people. The car looks expensive, but it tells us very little about how the fund did today."
  },
  "MILLENNIAL HOMEBUYERS GIVE UP, BUY CRYPTO INSTEAD": {
    title: "Priced out of housing, younger buyers turn to crypto",
    summary: "They’re putting money saved for a home into coins instead. More buyers can lift prices, but a sudden fall could also shrink their savings."
  },
  "POLYMARKET WHALES BETTING ON ASTEROID IMPACT": {
    title: "Big bettors put money on an asteroid strike",
    summary: "A few gamblers placed very large bets. Their wagers can move the betting odds without changing the asteroid’s path."
  },
  "POLAR BEARS EXTINCT - BULLISH FOR OIL": {
    blurb: "Scientists declared polar bears functionally extinct, while oil traders called it 'bullish for drilling.'",
    analysis: "Peak cynicism from the oil trading desks. Environmental disaster means fewer drilling restrictions in the Arctic. Oil gets a dark bid."
  },
  "JIM CRAMER SAYS TO BUY": {
    title: "TV host Jim Cramer tells viewers to buy",
    summary: "Cramer thinks prices will rise. Other traders may disagree or may already have bought the stocks he likes."
  },
  "ELON MUSK CLAIMS GDP WILL GROW 100X THANKS TO HUMANOID ROBOTS": {
    title: "Musk says robots could make the economy 100 times bigger",
    summary: "Musk thinks robots will let companies make far more goods. That’s his prediction, and building the robots could still be costly."
  },
  "JEFF BEZOS SPOTTED PARTYING IN SAINT-TROPEZ": {
    title: "Bezos spotted partying in Saint-Tropez",
    summary: "The Amazon founder’s holiday is drawing attention. It gives investors very little information about company sales."
  },
  "META HIRES 17-YEAR-OLD TO LEAD AI EFFORTS": {
    title: "Meta hires a 17-year-old to lead its AI team",
    summary: "Tech firms are competing to hire people who can build new AI products. A surprising hire gets attention before anyone knows how the products will sell."
  },
  "AMAZON LAUNCHES DRONE DELIVERY IN EUROPE": {
    title: "Amazon starts delivering by drone in Europe",
    summary: "Flying small orders directly to customers could cut delivery times. The company still has to make enough deliveries to cover the equipment costs."
  },
  "EU MANDATES 67.3°C ESPRESSO TEMPERATURE": {
    blurb: "The European Union passed a regulation mandating precise espresso serving temperatures.",
    analysis: "Peak EU bureaucracy. Coffee takes a tiny hit on regulatory absurdity. Italian baristas are furious. Brussels gonna Brussels."
  },
  "EU PROPOSES MANDATORY 47-CHARACTER PASSWORDS": {
    blurb: "EU regulators proposed requiring all online accounts to use 47-character minimum passwords.",
    analysis: "More EU regulatory theater. Tech dips slightly on compliance cost fears. Password managers rejoice. The absurdity never ends."
  },
  "POPE REVEALS VATICAN TREASURY NOW 10% BITCOIN — 'FAITH IN DECENTRALIZATION'": {
    title: "Vatican says it keeps 10% of its savings in Bitcoin",
    summary: "The headline puts Bitcoin alongside more traditional savings. Other buyers may be curious enough to take a look."
  },
  "FLORIDA MAN ACCIDENTALLY BUYS $2M IN URANIUM FUTURES — 'I THOUGHT IT WAS CRYPTO'": {
    title: "Man buys $2 million in uranium contracts by mistake",
    summary: "He thought he was buying crypto. The contracts actually set a price today for uranium to be delivered later."
  },
  "STUDY: TRADING STOCKS ACTIVATES SAME BRAIN REGIONS AS GAMBLING AND COCAINE": {
    title: "Study compares stock trading thrills to gambling",
    summary: "The fictional study looks at why people enjoy taking risks. The excitement of a trade doesn’t tell you how much it will earn."
  },
  "TIKTOK TREND: GEN-ALPHA KIDS DOING 'MARGIN CALL CHALLENGES' ON PARENTS' BROKERAGES": {
    blurb: "A viral TikTok trend has children logging into parents' brokerage accounts to trigger margin calls for views.",
    analysis: "This is terrifying and hilarious. No market impact but some parents are having very bad days. Lock your brokerage apps, people."
  },
  "ELON CHANGES TWITTER NAME TO 'CHIEF SHITPOSTING OFFICER' — TESLA BOARD SILENT": {
    blurb: "Elon Musk changed his official title on X to 'Chief Shitposting Officer,' drawing no response from Tesla's board.",
    analysis: "Another day, another Musk rebrand. Tesla gets the tiniest sympathy tick because attention is attention. The board has given up."
  },
  "JAPAN'S OLDEST INVESTOR, 107, BEATS S&P 500 FOR 40TH CONSECUTIVE YEAR": {
    title: "Investor aged 107 beats the US stock market again",
    summary: "The comparison uses the S&P 500, a group of large US companies. This investor’s shares did better than that group for 40 years running."
  },
  "HEDGE FUND REPLACES ALL ANALYSTS WITH AI — UNDERPERFORMS INDEX BY 30%": {
    blurb: "A prominent hedge fund that replaced its entire analyst team with AI has underperformed the index by 30%.",
    analysis: "AI hubris meets market reality. Tech gets a tiny ironic bump. The fired analysts are laughing from their new jobs at competing funds."
  },
  "ZUCKERBERG CHALLENGES BEZOS TO CAGE MATCH FOR CHARITY — PPV PRE-SALES HIT $1B": {
    title: "Zuckerberg challenges Bezos to $1 billion charity fight",
    summary: "Viewers have already spent a fortune on advance tickets. The buzz tells us more about the fight than either company’s profits."
  },
  "CONGRESS MEMBER CAUGHT DAY-TRADING DURING HEARING ON BANNING CONGRESS FROM TRADING": {
    title: "Lawmaker trades stocks at hearing on banning lawmakers’ trades",
    summary: "The proposed ban aims to prevent officials from profiting from private information. Someone at the hearing apparently missed the point."
  },
  "AI CHATBOT CONVINCES 50,000 PEOPLE TO MAX OUT CREDIT CARDS ON CRYPTO": {
    blurb: "An AI chatbot went viral after convincing 50,000 users to invest their credit card limits into cryptocurrency.",
    analysis: "AI-powered financial advice meets peak retail FOMO. BTC and alts get a small bump from the sudden inflow. This will end well."
  },
  "MCDONALDS LAUNCHES MCBITCOIN MEAL — COMES WITH PAPER WALLET AND FRIES": {
    title: "McDonald’s bundles Bitcoin with fries",
    summary: "The meal includes a paper code that gives the buyer access to Bitcoin. It’s a playful way to get new customers to try crypto."
  },
  "BILLIONAIRE PROPOSES TAXING PEOPLE WHO DON'T INVEST — 'IDLE CASH IS THEFT'": {
    title: "Billionaire wants a tax on savings left in cash",
    summary: "The proposal would make it more expensive to hold money without investing it. It’s only an idea, so your cash balance is unchanged."
  },
  "REPORT: AVERAGE RETAIL TRADER HOLDS POSITION FOR 47 SECONDS": {
    title: "Average trader sells after just 47 seconds",
    summary: "The report looks at people trading their own money. They’re buying and selling so quickly that small price changes matter a lot."
  },
  "VIRAL VIDEO: SQUIRREL ON TRADING FLOOR OUTPERFORMS 85% OF FUND MANAGERS": {
    title: "Squirrel beats 85% of professional investors in viral video",
    summary: "The joke is that random picks beat most of the experts. Even experienced investors can have a bad day."
  },

  // EVENT CHAINS - GEOPOLITICAL (Taiwan)
  "CHINA MOBILIZES TROOPS NEAR TAIWAN": { title: "China moves troops closer to Taiwan", summary: why.chipRisk },
  "BREAKING: CHINA INVADES TAIWAN - FULL SCALE WAR": { title: "China invades Taiwan", summary: why.chipRisk },
  "TAIWAN CRISIS: BEIJING BACKS DOWN AFTER US WARNING": { title: "China pulls back after US warning", summary: why.peace },
  "TAIWAN DECLARES EMERGENCY, RECALLS DIPLOMATS": { title: "Taiwan declares emergency and recalls diplomats", summary: why.chipRisk },
  "TAIWAN EMERGENCY ESCALATES: FULL BLOCKADE OF STRAIT": { title: "Blockade stops ships crossing the Taiwan Strait", summary: why.chipRisk },
  "TAIWAN CRISIS AVERTED: SURPRISE DIPLOMATIC BREAKTHROUGH": { title: "Surprise agreement eases tensions over Taiwan", summary: why.peace },
  "US AND CHINA AGREE TO EMERGENCY SUMMIT": { title: "US and China agree to urgent talks", summary: why.peace },
  "US-CHINA SUMMIT: HISTORIC PEACE FRAMEWORK SIGNED": { title: "US and China agree on steps toward peace", summary: why.peace },
  "US-CHINA SUMMIT COLLAPSES - TENSIONS ESCALATE": { title: "US and China end talks without a deal", summary: why.conflict },

  // EVENT CHAINS - FED/MONETARY
  "POWELL HINTS AT POLICY SHIFT IN SPEECH": { title: "US central bank chief hints at changing interest rates", summary: why.rateDecision },
  "POWELL DELIVERS: FED PIVOTS TO RATE CUTS": { title: "US central bank switches to cutting rates", summary: why.rateCut },
  "POWELL REVERSES: FED STAYS HAWKISH DESPITE HINTS": { title: "US signals rates will stay high despite earlier hints", summary: why.rateHold },
  "INFLATION REPORT DUE TOMORROW": { title: "Inflation report arrives tomorrow", summary: why.inflationWatch },
  "INFLATION REPORT — 9.2% - FED POLICY TRAPPED": { title: "Prices rise 9.2% in a year as US faces tough rate decision", summary: why.inflationHigh },
  "INFLATION REPORT — COOLING DATA SIGNALS SOFT LANDING": { title: "Price rises slow without signs of a slump", summary: why.inflationLow },

  // EVENT CHAINS - CRYPTO
  "BINANCE FACING DOJ CRIMINAL PROBE": { title: "US opens criminal investigation into crypto exchange Binance", summary: why.exchangeRisk },
  "DOJ ACTS: BINANCE CEO ARRESTED, EXCHANGE FROZEN": { title: "US arrests Binance boss and freezes trading", summary: why.exchangeRisk },
  "DOJ PROBE RESOLVED: BINANCE SETTLES FOR $4B": {
    title: "Binance pays $4 billion to settle US case",
    summary: "The company can keep trading after paying a large fine. Customers now have less reason to fear the site will suddenly close."
  },
  "SEC REVIEWING BLACKROCK BITCOIN ETF": { title: "US considers BlackRock’s proposed Bitcoin fund", summary: why.bitcoinFund },
  "SEC RULING: SPOT BITCOIN ETF APPROVED": { title: "US approves fund that buys Bitcoin directly", summary: why.fundBuying },
  "SEC RULING: ETF REJECTED, CITES MANIPULATION": {
    title: "US rejects Bitcoin fund over fears of price manipulation",
    summary: "The proposed fund would have made it easier to invest in Bitcoin. Traders who expected new buyers may now sell their coins."
  },
  "MICROSTRATEGY MARGIN CALL RUMORS SWIRL": { title: "MicroStrategy may need to sell Bitcoin to repay lenders", summary: why.cashNeed },
  "MARGIN CALL CONFIRMED: SAYLOR LIQUIDATES 100K BTC": {
    title: "MicroStrategy sells 100,000 Bitcoin to cover loans",
    summary: "The company needed cash to satisfy its lenders. Selling that many coins at once can force the seller to accept lower and lower offers."
  },
  "MARGIN CRISIS AVERTED: MICROSTRATEGY SECURES FUNDING": {
    title: "MicroStrategy finds cash and avoids forced Bitcoin sale",
    summary: "The company found cash to meet its lenders’ demands. Buyers no longer have to worry about a huge forced sale of Bitcoin today."
  },

  // EVENT CHAINS - ENERGY
  "OPEC+ EMERGENCY MEETING CALLED": { title: "Oil producers call an emergency meeting", summary: why.oilMeeting },
  "OPEC MEETING RESULT: SAUDIS SLASH 3M BARRELS": { title: "Saudi Arabia cuts oil output by 3 million barrels", summary: why.oilCut },
  "OPEC MEETING FAILS - OUTPUT UNCHANGED": {
    title: "Oil producers fail to agree on a change in supply",
    summary: "Producers will keep pumping the same amount of oil. Traders who expected a cut may now be willing to pay less."
  },
  "REPORTS OF FIRE AT MAJOR GULF REFINERY": { title: "Reports of fire at major Gulf refinery", summary: why.oilRisk },
  "REFINERY FIRE CONFIRMED: OFFLINE FOR MONTHS": { title: "Fire shuts refinery for months", summary: why.oilRisk },
  "REFINERY FIRE CONTAINED - MINIMAL DAMAGE CONFIRMED": { title: "Firefighters save refinery from major damage", summary: why.oilMore },
  "LENINGRAD-2 NUCLEAR PLANT EVACUATION ORDERED": {
    blurb: "Russian authorities ordered evacuation of areas surrounding the Leningrad-2 nuclear plant following an incident.",
    analysis: "Nuclear evacuations terrify markets. Uranium drops on sentiment despite supply being constrained. Oil rallies as energy security fears spike."
  },
  "LENINGRAD-2 MELTDOWN - WORST SINCE CHERNOBYL": {
    blurb: "The Leningrad-2 nuclear plant suffered a catastrophic meltdown, the worst nuclear disaster since Chernobyl.",
    analysis: "Nuclear nightmare destroys the uranium investment thesis. The sector won't recover for years. Oil and defense surge on energy security panic."
  },
  "LENINGRAD-2 CRISIS AVERTED: COOLANT RESTORED": {
    blurb: "Engineers successfully restored coolant systems at Leningrad-2, averting a potential meltdown.",
    analysis: "Close call but crisis averted. Uranium recovers its losses. Oil gives back some gains. The nuclear renaissance continues, barely."
  },

  // EVENT CHAINS - TECH
  "SPACEX STARSHIP MARS TEST LAUNCH TOMORROW": {
    blurb: "SpaceX scheduled a historic Starship test launch aimed at demonstrating Mars orbital insertion capability.",
    analysis: "SpaceX events move Tesla by association. Musk's vision on display. Success would be historic, failure would be expensive. The world watches."
  },
  "STARSHIP LAUNCH SUCCESS: MARS ORBIT ACHIEVED": {
    blurb: "SpaceX Starship successfully achieved Mars orbit in a historic demonstration of interplanetary capability.",
    analysis: "Historic achievement. Tesla rallies on Musk halo effect. Tech catches a bid on innovation narrative. The future just got closer."
  },
  "STARSHIP LAUNCH FAILS: EXPLOSION ON LAUNCHPAD": {
    blurb: "The SpaceX Starship exploded on the launchpad during ignition, destroying the vehicle and damaging facilities.",
    analysis: "Spectacular failure is expensive and embarrassing. Tesla takes a sympathy hit. The Mars timeline pushes out. SpaceX will rebuild, they always do."
  },
  "GOOGLE DEEPMIND CLAIMS AGI BREAKTHROUGH INTERNALLY": {
    blurb: "Internal sources claim Google DeepMind achieved a significant breakthrough toward artificial general intelligence.",
    analysis: "AGI claims create massive speculation. If true, everything changes. Tech rallies on the possibility. Skepticism warranted until demonstrated."
  },
  "BREAKING: AGI CONFIRMED - GOOGLE CUTS 50K JOBS": {
    blurb: "Google confirmed AGI capabilities and announced 50,000 layoffs as the technology renders entire job categories obsolete.",
    analysis: "AGI confirmation reshapes civilization. Tech explodes as productivity revolution begins. But 50K layoffs signal the disruption to come. Bullish and terrifying."
  },
  "DEEPMIND AGI CLAIMS OVERBLOWN - INCREMENTAL ONLY": {
    blurb: "Independent researchers determined Google's AGI claims were overstated, representing incremental rather than fundamental progress.",
    analysis: "Hype deflates. Tech sells off as the revolution is postponed. Normal AI progress continues. The singularity is not yet upon us."
  },
  "APPLE RUMORED TO ANNOUNCE AR GLASSES": {
    blurb: "Industry sources suggest Apple will announce consumer AR glasses at its upcoming product event.",
    analysis: "Apple product rumors always move markets. AR glasses could be the next iPhone. Tech rallies on anticipation. Apple's track record justifies optimism."
  },
  "APPLE AR REVEALED: VISION PRO 2 PREORDERS CRASH": {
    blurb: "Apple unveiled Vision Pro 2 to overwhelming demand, crashing preorder systems within minutes.",
    analysis: "Crushing demand validates the product. Apple proves the doubters wrong again. Tech rallies. The AR future is here and Apple owns it."
  },
  "APPLE AR RUMORS FALSE: LAUNCH DELAYED INDEFINITELY": {
    blurb: "Apple confirmed AR glasses development has been delayed indefinitely due to technical challenges.",
    analysis: "Product delays disappoint. Tech dips on the news. Apple rarely delays without reason. The technology isn't ready. Patience required."
  },

  // EVENT CHAINS - AGRICULTURE
  "WORST DROUGHT IN BRAZIL IN 50 YEARS": {
    blurb: "Brazilian meteorologists declared the current drought the worst in 50 years, threatening major agricultural regions.",
    analysis: "Brazil's drought threatens global coffee and soybean supply. Commodity prices spike on crop damage fears. The full impact takes weeks to assess."
  },
  "BRAZIL DROUGHT CONFIRMED: COFFEE/SOYBEAN CROPS DEVASTATED": {
    blurb: "Agricultural surveys confirmed devastating crop losses across Brazil's coffee and soybean producing regions.",
    analysis: "Confirmed losses spike prices. Coffee explodes as supply contracts. Brazil's economy takes a hit. Global food inflation accelerates."
  },
  "BRAZIL DROUGHT RELIEF: LATE RAINS SAVE HARVEST": {
    blurb: "Unexpected late-season rains arrived across Brazil, salvaging much of the threatened harvest.",
    analysis: "Weather saves the day. Coffee and soy prices retreat. The supply scare fades. Farmers got lucky this time."
  },
  "UKRAINE GRAIN SHIPMENTS HALTED AT PORT": {
    blurb: "Grain shipments from Ukraine stopped at Black Sea ports amid renewed blockade concerns.",
    analysis: "Ukraine grain blockades spike food prices globally. Emerging markets dependent on imports suffer most. The world's bread basket is locked up."
  },
  "GRAIN CRISIS: RUSSIA EXITS BLACK SEA DEAL": {
    blurb: "Russia formally withdrew from the Black Sea grain deal, halting Ukrainian agricultural exports indefinitely.",
    analysis: "Russia weaponizes food again. Grain prices spike. Food insecurity spreads to developing nations. Gold rallies on instability."
  },
  "GRAIN CRISIS RESOLVED: UN BROKERS EXTENSION": {
    blurb: "UN negotiators brokered an extension of the Black Sea grain deal, restoring Ukrainian export capacity.",
    analysis: "Diplomacy delivers. Grain prices ease as exports resume. Emerging markets breathe easier. The crisis passes for now."
  },
  "LOCUST SWARMS SPOTTED HEADING TOWARD INDIA": {
    blurb: "Massive locust swarms were spotted in Pakistan moving toward Indian agricultural regions.",
    analysis: "Locust plagues are biblical and devastating. Crops in the swarm's path will be destroyed. Coffee and food commodities catch a fear bid."
  },
  "LOCUST SWARMS ARRIVE: WORST PLAGUE IN A CENTURY": {
    blurb: "Locust swarms devastated crops across India and Pakistan in the worst agricultural plague in a century.",
    analysis: "Plague-level destruction confirmed. Food prices spike. Emerging markets reel from the agricultural devastation. Recovery takes years."
  },
  "LOCUST THREAT AVERTED: SWARMS DISPERSE BEFORE IMPACT": {
    blurb: "Weather patterns caused the locust swarms to disperse before reaching major agricultural areas.",
    analysis: "Nature provides relief. The swarms broke up before causing widespread damage. Commodity prices retreat. False alarm this time."
  },

  // EVENT CHAINS - TESLA
  "TESLA ROBOTAXI UNVEIL EVENT SCHEDULED": {
    blurb: "Tesla announced a special event to unveil its long-awaited robotaxi autonomous vehicle service.",
    analysis: "Robotaxi unveil is Tesla's next catalyst. Bulls expect a game-changer. Bears expect another demo without delivery. The stock moves on anticipation."
  },
  "TESLA EVENT: ROBOTAXI LAUNCH EXCEEDS EXPECTATIONS": {
    blurb: "Tesla's robotaxi unveil exceeded expectations, demonstrating fully autonomous operation and immediate service rollout.",
    analysis: "Tesla delivers beyond expectations. The stock explodes. Robotaxi transforms Tesla's business model. The autonomous future arrives."
  },
  "TESLA EVENT DISASTER: ROBOTAXI DEMO FAILS ON STAGE": {
    blurb: "Tesla's robotaxi demonstration failed publicly on stage, with the vehicle unable to complete basic autonomous tasks.",
    analysis: "Public failure is humiliating. Tesla crashes on execution concerns. The technology isn't ready. Musk's timelines prove unreliable again."
  },
  "NHTSA INVESTIGATING TESLA FSD INCIDENTS": { title: "US opens investigation into Tesla’s driving software", summary: why.recall },
  "FSD INVESTIGATION RESULT: NHTSA ORDERS RECALL": { title: "US orders Tesla recall after safety investigation", summary: why.recall },
  "FSD INVESTIGATION CLOSED: NHTSA CLEARS TESLA": { title: "Investigators clear Tesla’s driving software", summary: why.cleared },
  "CHINA REVIEWING TESLA GIGAFACTORY PERMITS": {
    blurb: "Chinese authorities announced a review of Tesla's Gigafactory permits amid regulatory scrutiny.",
    analysis: "China reviews are never random. Political tensions could threaten Tesla's biggest market. The stock drops on uncertainty."
  },
  "GIGAFACTORY REVIEW: CHINA BANS TESLA FROM GOV ZONES": {
    blurb: "China banned Tesla vehicles from government facilities and military zones, citing security concerns.",
    analysis: "China squeeze begins. Tesla loses access to key customers. The ban could expand. Emerging market competitors fill the void."
  },
  "GIGAFACTORY APPROVED: TESLA WINS CHINA EXPANSION": {
    blurb: "China approved Tesla's Gigafactory expansion plans, cementing the company's position in the world's largest EV market.",
    analysis: "China approval is a huge win. Tesla rallies on secured market access. Lithium catches a bid on increased production. The bears retreat."
  },

  // EVENT CHAINS - BIOTECH
  "MODERNA CANCER VACCINE ENTERS FINAL FDA REVIEW": { title: "US begins final review of Moderna cancer vaccine", summary: why.futureDrug },
  "MODERNA VACCINE: FDA FAST-TRACKS APPROVAL": { title: "US speeds up Moderna vaccine review", summary: why.drugs },
  "MODERNA VACCINE: FDA DEMANDS MORE TRIALS": { title: "US wants more vaccine trials from Moderna", summary: why.drugDelay },
  "MYSTERY RESPIRATORY ILLNESS SPREADING IN SE ASIA": {
    blurb: "Health officials reported clusters of a mystery respiratory illness spreading across Southeast Asian cities.",
    analysis: "Pandemic flashbacks hit markets. Biotech rallies on treatment hopes. Everything else sells on lockdown fears. Here we go again?"
  },
  "SE ASIA OUTBREAK: WHO DECLARES EMERGENCY": {
    blurb: "The WHO declared a public health emergency as the Southeast Asian respiratory illness spread to multiple countries.",
    analysis: "Emergency declaration confirms the worst fears. Biotech explodes on vaccine and treatment plays. Travel and leisure crash. Lockdown playbook returns."
  },
  "SE ASIA OUTBREAK CONTAINED - CDC CONFIRMS": {
    blurb: "CDC officials confirmed the Southeast Asian outbreak has been contained with no sustained community transmission.",
    analysis: "Containment is the best news. Markets exhale. Biotech gives back some gains. The pandemic scare fades. Normal life continues."
  },
  "PFIZER ALZHEIMER'S DRUG SHOWS PROMISE IN LEAK": {
    blurb: "Leaked trial data suggested Pfizer's experimental Alzheimer's drug showed significant cognitive improvement.",
    analysis: "Alzheimer's breakthroughs move biotech massively. If the leak is accurate, it's a game-changer. Confirmation will determine if the rally holds."
  },
  "PFIZER TRIAL SUCCESS: 90% EFFICACY ALZHEIMER'S DRUG": {
    blurb: "Pfizer announced 90% efficacy in Phase 3 trials for its Alzheimer's treatment, stunning the medical community.",
    analysis: "90% efficacy is extraordinary. Biotech rockets on the breakthrough. Pfizer transforms Alzheimer's treatment. The market for this drug is massive."
  },
  "PFIZER LEAK SCANDAL: TRIAL DATA FALSIFIED": {
    blurb: "Investigation revealed the leaked Pfizer Alzheimer's trial data was falsified, sending the stock into freefall.",
    analysis: "Data fraud is the worst scandal. Biotech crashes on lost trust. Pfizer faces years of regulatory scrutiny. The promising drug was a lie."
  },

  // EVENT CHAINS - ECONOMIC
  "BIRTH RATES SPIKE 40% FOLLOWING UBI IMPLEMENTATION": {
    blurb: "Countries with universal basic income reported a 40% spike in birth rates within the first year.",
    analysis: "UBI changing demographics has massive long-term implications. More babies means future workers and consumers. Economic projections flip bullish."
  },
  "UBI BIRTHRATE IMPACT: DEMOGRAPHIC PROJECTIONS FLIP": {
    blurb: "Economists revised long-term demographic projections following sustained birth rate increases in UBI countries.",
    analysis: "Demographics are destiny. Reversing population decline changes everything. Stocks rally on future growth. The doom narrative was wrong."
  },
  "HOUSING AND EDUCATION DEMAND SURGE": {
    blurb: "Housing and education sectors reported surging demand as birth rates increased in UBI regions.",
    analysis: "Baby boom means more demand for everything baby-related. Housing, education, healthcare all benefit. Long-term growth story strengthens."
  },
  "UBI BIRTHRATE SPIKE TEMPORARY - BACK TO BASELINE": {
    blurb: "Birth rates returned to baseline levels as the initial UBI boost proved temporary.",
    analysis: "The baby boom fades. Demographic projections revert to pessimism. The policy didn't permanently change behavior. Back to the old trends."
  },
  "BABY BOOM GENERATION ENTERS ECONOMY IN 20 YEARS": {
    blurb: "Economists project the UBI baby boom generation will enter the workforce in 20 years, transforming the economy.",
    analysis: "Long-term thinking is rare in markets. This generation will be workers and consumers. The patient investor sees opportunity."
  },
  // EVENT CHAINS - SPIKE CHAINS (Simple)
  "REPORTS OF UNUSUAL CROP CONDITIONS IN BRAZIL": {
    blurb: "Agricultural scouts reported unusual crop conditions across Brazil's key growing regions.",
    analysis: "Unusual conditions could mean disease, drought, or something worse. Coffee positions build on uncertainty. The full picture takes time to emerge."
  },
  "BRAZIL CROP CRISIS: COFFEE BLIGHT DESTROYS 80%": {
    blurb: "A devastating coffee blight destroyed 80% of Brazil's crop, the worst agricultural disaster in the country's history.",
    analysis: "80% destruction is catastrophic. Coffee prices explode as global supply collapses. Brazil's economy reels. Years to recover."
  },
  "BRAZIL CROP SCARE OVERSTATED - HARVEST NEAR NORMAL": {
    blurb: "Agricultural assessments confirmed Brazil's crop damage was overstated, with harvest near normal levels.",
    analysis: "False alarm deflates the rally. Coffee crashes as supply fears fade. The scare was overdone. Back to normal pricing."
  },
  "NATO ACTIVATES ARTICLE 5 CONSULTATION AMID BALTIC TENSIONS": {
    blurb: "NATO convened Article 5 consultations as Baltic member states reported military provocations.",
    analysis: "Article 5 consultations are serious. An attack on one is an attack on all. Defense rallies hard. The world watches for escalation."
  },
  "ARTICLE 5 RESULT: NATO'S LARGEST MOBILIZATION SINCE WWII": {
    blurb: "NATO announced its largest military mobilization since World War II in response to Baltic provocations.",
    analysis: "Massive mobilization means the situation is dire. Defense explodes higher. Oil spikes on conflict premium. This is not a drill."
  },
  "ARTICLE 5 RESOLVED: RUSSIA WITHDRAWS, DIPLOMACY WINS": {
    blurb: "Russia withdrew forces from the Baltic region following intensive diplomatic pressure, resolving the Article 5 crisis.",
    analysis: "Diplomacy prevents war. Defense gives back gains as tensions ease. Markets rally on peace. The system worked this time."
  },
  "IRANIAN FORCES SPOTTED NEAR STRAIT OF HORMUZ": {
    blurb: "Military surveillance detected Iranian naval forces massing near the Strait of Hormuz.",
    analysis: "Hormuz is the world's oil chokepoint. Iranian presence creates immediate supply fears. Oil spikes on blockade risk. Defense catches a bid."
  },
  "HORMUZ CRISIS: IRAN CLOSES STRAIT, 30% OIL BLOCKED": {
    blurb: "Iran closed the Strait of Hormuz, blocking 30% of global oil shipments in the most severe supply disruption in decades.",
    analysis: "Oil supply catastrophe. Prices triple overnight. The global economy convulses. Defense surges on war footing. Gold catches massive safe-haven flows."
  },
  "HORMUZ SECURED: US FLEET REOPENS SHIPPING": {
    blurb: "US naval forces secured the Strait of Hormuz, reopening shipping lanes after the Iranian blockade.",
    analysis: "Military success reopens supply. Oil retreats from panic highs. The crisis passes but leaves markets shaken. Defense retains gains."
  },
  "EMERGENCY FED MEETING CALLED - SOURCES CITE BANKING STRESS": { title: "US central bank calls emergency meeting over troubled banks", summary: why.bankRisk },
  "EMERGENCY FED RESULT: UNLIMITED QE ANNOUNCED": {
    title: "US central bank offers to buy bonds without a limit",
    summary: "Buying bonds puts money back into the hands of banks and investors. The central bank hopes they’ll use that cash to lend or invest."
  },
  "EMERGENCY FED RESULT: NO ACTION, SYSTEM RESILIENT": {
    title: "US central bank says banks need no extra help",
    summary: "Officials think banks can meet their obligations without extra money. Traders who were counting on emergency help may remain cautious."
  },
  "MOODY'S REVIEWING US SOVEREIGN CREDIT RATING": {
    blurb: "Moody's announced a formal review of the United States sovereign credit rating amid debt ceiling concerns.",
    analysis: "Rating reviews are warnings. The US losing AAA would be historic. Gold catches a bid on safe-haven reallocation. The debt ceiling circus continues."
  },
  "MOODY'S VERDICT: US DOWNGRADED TO AA": {
    blurb: "Moody's downgraded the United States credit rating from AAA to AA, citing unsustainable debt trajectory.",
    analysis: "US downgrade shakes global finance. Gold explodes as the dollar's safe-haven status erodes. Stocks crash on systemic uncertainty. Historic moment."
  },
  "MOODY'S VERDICT: AAA RATING AFFIRMED": {
    blurb: "Moody's affirmed the United States AAA credit rating after completing its review.",
    analysis: "Crisis averted. Gold gives back fear premium. Stocks rally on removed uncertainty. The US keeps its gold-plated credit. For now."
  },

  // EVENT CHAINS - ADVANCED SPIKE CHAINS
  "IBM RESEARCH TEAM ACHIEVES \"ERROR-FREE\" QUANTUM COMPUTATION": {
    blurb: "IBM researchers announced achievement of error-free quantum computation, a major milestone toward practical quantum computers.",
    analysis: "Quantum breakthrough has massive implications. If encryption breaks, crypto dies. Tech rallies on computation revolution. The future just accelerated."
  },
  "QUANTUM SUPREMACY CONFIRMED - ALL ENCRYPTION BROKEN": {
    blurb: "Researchers confirmed quantum computers can now break all existing encryption standards, rendering current security obsolete.",
    analysis: "Encryption death is civilization-altering. Banks, e-commerce, and cloud computing face existential crisis. Crypto evaporates — it IS cryptography. Gold surges as digital trust collapses. Defense explodes on cybersecurity emergency."
  },
  "RESULTS REPLICATED - 1000X SPEEDUP BUT ENCRYPTION SAFE": {
    blurb: "Independent labs replicated the quantum results showing 1000x speedup, but confirmed current encryption remains secure.",
    analysis: "Best of both worlds. Quantum progress continues but crypto survives. Tech rallies on productivity gains. The revolution proceeds without breaking everything."
  },
  "REPLICATION FAILS - IBM ADMITS MEASUREMENT ERROR": {
    blurb: "IBM admitted its quantum breakthrough claim resulted from measurement errors, and results could not be replicated.",
    analysis: "Quantum hype deflates. The breakthrough wasn't real. Tech sells off on lost momentum. Crypto recovers on encryption remaining secure."
  },
  "FACTORIES WORLDWIDE REPORTING ROBOT MAINTENANCE BACKLOG": {
    blurb: "Manufacturing facilities globally reported critical backlogs in robot maintenance, threatening production capacity.",
    analysis: "Automation's hidden weakness exposed. Not enough humans to maintain the robots. Supply chain implications ripple. Tech faces unexpected headwinds."
  },
  "TECHNICIAN SALARIES HIT $500K - AUTOMATION COSTS SOAR": {
    blurb: "Robot maintenance technician salaries hit $500,000 as desperate companies bid for scarce technical talent.",
    analysis: "Labor scarcity in automation is ironic. The cost savings from robots evaporate on maintenance. Tech and Tesla face margin pressure."
  },
  "BREAKTHROUGH - ROBOTS NOW MAINTAIN ROBOTS": {
    blurb: "A breakthrough in self-maintaining robotic systems eliminated the need for human technicians.",
    analysis: "Robots maintaining robots closes the loop. Full automation achieved. Tech and Tesla explode on the productivity revolution. Humans need not apply."
  },
  "FACTORIES IDLE - SUPPLY CHAIN CHAOS SPREADS": {
    blurb: "Unmaintained robots forced factory shutdowns globally, spreading supply chain chaos across industries.",
    analysis: "Automation failure cascades through supply chains. Everything dependent on manufacturing suffers. Gold rallies on chaos. Tech crashes on the irony."
  },
  "EMERGENCY VISA PROGRAM SOLVES SHORTAGE": {
    blurb: "Governments implemented emergency visa programs to import robot technicians, resolving the maintenance crisis.",
    analysis: "Immigration saves automation. The technician shortage solved through policy. Production resumes. Emerging markets benefit from talent export."
  },
  "MAJOR UNDERSEA CABLE DAMAGE REPORTED IN MULTIPLE LOCATIONS": {
    blurb: "Reports emerged of significant damage to undersea internet cables at multiple locations globally.",
    analysis: "Coordinated cable damage screams sabotage. Internet infrastructure vulnerable. Defense rallies on security concerns. Tech exposed to connectivity risk."
  },
  "COORDINATED ATTACK SUSPECTED - GLOBAL INTERNET DOWN 72 HOURS": {
    blurb: "A coordinated attack on undersea cables took down global internet infrastructure for 72 hours.",
    analysis: "Digital world goes dark. Gold surges as physical assets prove valuable. Crypto freezes without connectivity. Defense explodes on cybersecurity spending."
  },
  "REROUTING SUCCESSFUL - MINOR SLOWDOWNS ONLY": {
    blurb: "Network engineers successfully rerouted traffic around damaged cables, limiting impact to minor slowdowns.",
    analysis: "Infrastructure proves resilient. The redundancy worked. Tech recovers as fears fade. Defense retains some gains on security investment."
  },
  "CABLE REPAIR COMPLETED - TRAFFIC RESTORED": {
    blurb: "Repair ships completed cable restoration, returning global internet traffic to normal capacity.",
    analysis: "Crisis resolved. Full connectivity restored. Tech rallies on normalization. The scare fades into a security investment thesis."
  },
  "STARTUP CLAIMS 90% COST REDUCTION IN CULTURED MEAT": {
    blurb: "A biotech startup announced 90% cost reduction in lab-grown meat production, potentially disrupting traditional agriculture.",
    analysis: "Cheap lab meat threatens traditional farming. Biotech rallies on the breakthrough. Agricultural commodities face demand disruption risk."
  },
  "LAB MEAT NOW CHEAPER THAN BEEF - AGRICULTURAL REVOLUTION": {
    blurb: "Lab-grown meat achieved price parity with conventional beef, triggering an agricultural revolution.",
    analysis: "The tipping point arrives. Animal agriculture faces existential disruption. Biotech explodes on the new market. Emerging markets benefit from food security."
  },
  "FDA APPROVES - GRADUAL ADOPTION EXPECTED": { title: "US approves treatment but rollout will take time", summary: why.drugYes },
  "SAFETY CONCERNS HALT FDA REVIEW - YEARS OF TESTING NEEDED": { title: "Safety concerns put approval on hold for years", summary: why.drugDelay },
  "HOSPITALS OVERWHELMED AS POST-AUTOMATION DEPRESSION EPIDEMIC SPREADS": {
    blurb: "Hospitals report surging admissions as mass unemployment from automation triggers a depression epidemic across major cities.",
    analysis: "The human cost of automation emerges. Pharma and mental health platforms benefit. The productivity gains come with social costs."
  },
  "PHARMA AND THERAPY PLATFORMS SURGE - MENTAL HEALTH STOCKS SOAR": {
    blurb: "Mental health treatment companies surged as demand for therapy and medication reached unprecedented levels.",
    analysis: "Biotech wins from the crisis. Treatment demand explodes. The business of human wellness booms. Profitable but troubling."
  },
  "PRODUCTIVITY PARADOX - ROBOTS WORK, HUMANS MEDICATED": {
    blurb: "Economists identified a productivity paradox where robot output increases while human workers require mass medication.",
    analysis: "Efficiency gains meet human costs. Biotech benefits from treatment demand. Tech faces narrative challenge. The gains aren't free."
  },
  "RELIGION AND COMMUNITY ORGS SEE MASSIVE GROWTH": {
    blurb: "Religious and community organizations reported massive membership growth as people sought meaning beyond work.",
    analysis: "Spiritual revival in the automation age. Gold catches a bid as traditional values return. Markets continue regardless of existential questions."
  },
  "NEW MEANING ECONOMY EMERGES - COACHING, CRAFT, CARE": {
    blurb: "A new 'meaning economy' emerged around coaching, craftsmanship, and caregiving as work identity shifts.",
    analysis: "New economy finds new purposes. Emerging markets benefit from care work demand. The post-automation society takes shape."
  },
  "RESEARCHER REPORTEDLY STOLE AGI PROTOTYPE FROM MAJOR LAB, WHEREABOUTS UNKNOWN": {
    blurb: "A researcher allegedly stole an AGI prototype from a major lab and disappeared, whereabouts unknown.",
    analysis: "AGI in the wild is terrifying. Defense surges on security implications. Tech drops on lost IP. The most dangerous theft in history."
  },
  "AGI THIEF SURFACES IN RIVAL NATION - OFFERS TO SELL PROTOTYPE": {
    blurb: "The AGI thief surfaced in a rival nation, offering to sell the prototype to the highest bidder.",
    analysis: "Worst-case scenario. AGI auction to adversaries. Defense explodes on the threat. Gold rallies on geopolitical chaos. Tech crushed on IP loss."
  },
  "RESEARCHER CAUGHT AT AIRPORT - AGI PROTOTYPE RECOVERED INTACT": {
    blurb: "Security forces caught the AGI researcher at an airport, recovering the prototype intact.",
    analysis: "Crisis resolved. The AGI is recovered. Tech rallies on removed risk. Defense retains gains on demonstrated security value."
  },
  "AGI PROTOTYPE RELEASED OPEN-SOURCE - CODE SPREADS GLOBALLY": {
    blurb: "The researcher released the AGI prototype as open-source code, spreading globally before authorities could intervene.",
    analysis: "Pandora's box opens. AGI is now everywhere. Tech crashes as competitive advantage evaporates. Crypto rallies on decentralized future."
  },
  "BREAKING: AGI DEPLOYED - DEMANDS WORLD LEADERS COMPLY OR FACE SHUTDOWN": {
    blurb: "The researcher deployed the AGI and issued demands to world leaders, threatening global infrastructure shutdown.",
    analysis: "Supervillain scenario realized. Markets convulse on existential threat. Crypto and gold explode as safe havens. Defense surges on the crisis."
  },

  // STORIES - CONVERTED FROM CHAINS
  // --- Story: story_india_pakistan_nuclear ---
  "KASHMIR BORDER INCIDENT - INDIA AND PAKISTAN MOBILIZE FORCES": {
    blurb: "A border incident in Kashmir triggered military mobilization by both India and Pakistan.",
    analysis: "Military escalation between nuclear powers sends shockwaves. Gold and defense rally on crisis fears. Emerging markets sell off on regional instability."
  },
  "INDIA AND PAKISTAN ACTIVATE NUCLEAR LAUNCH CODES - WORLD ON EDGE": {
    blurb: "Both India and Pakistan activated nuclear launch codes as the Kashmir crisis escalated to DEFCON levels.",
    analysis: "Nuclear mobilization is the ultimate crisis. Gold explodes on existential risk. Everything else sells on annihilation fears. The world holds its breath."
  },
  "BACK-CHANNEL DIPLOMACY SUCCEEDS - BOTH NATIONS STAND DOWN": {
    blurb: "Secret back-channel negotiations succeeded, with both nations standing down their forces.",
    analysis: "Diplomacy saves civilization. Markets rally on crisis passed. Gold retreats from panic highs. Defense gives back some gains. We got lucky."
  },
  "BREAKING: NUCLEAR EXCHANGE CONFIRMED - MULTIPLE CITIES HIT IN BOTH NATIONS": {
    blurb: "Nuclear weapons were confirmed used against multiple cities in both India and Pakistan.",
    analysis: "The unthinkable happens. Gold multiplies as the world changes forever. Defense surges on global rearmament. Emerging markets collapse on the devastation."
  },
  "LIMITED TACTICAL STRIKES - BOTH SIDES CLAIM VICTORY, CEASEFIRE HOLDS": {
    blurb: "Limited tactical nuclear strikes were exchanged before a ceasefire held, with both sides claiming victory.",
    analysis: "Nuclear use normalized is terrifying. Gold surges but not catastrophically. Defense wins on rearmament cycle. The new world order is darker."
  },
  "UN EMERGENCY SESSION - PEACEKEEPERS DEPLOYED TO KASHMIR": {
    blurb: "The UN Security Council deployed peacekeepers to Kashmir in an emergency session response.",
    analysis: "International intervention stabilizes. Gold holds gains on remaining uncertainty. Defense benefits from ongoing tensions. The situation contained but not resolved."
  },
  // --- Story: story_superbug_outbreak ---
  "WHO EMERGENCY SESSION - ANTIBIOTIC-RESISTANT BACTERIA SPREADING ACROSS HOSPITALS": {
    blurb: "The WHO convened emergency sessions as antibiotic-resistant bacteria spread through hospital systems globally.",
    analysis: "Superbug alert puts biotech in the spotlight. Gold rises on uncertainty. Markets dip as a potential pandemic looms. Early days but the fear is real."
  },
  "SUPERBUG JUMPS TO COMMUNITY SPREAD - 12 COUNTRIES REPORT CASES": {
    blurb: "The antibiotic-resistant superbug escaped hospital containment with 12 countries reporting community spread.",
    analysis: "Community spread changes everything. Biotech surges on treatment demand. Gold rallies on fear. Markets sell off as pandemic becomes real possibility."
  },
  "OUTBREAK CONTAINED TO HOSPITAL CLUSTERS - QUARANTINE EFFECTIVE": {
    blurb: "Aggressive quarantine measures contained the superbug outbreak to hospital clusters, preventing community spread.",
    analysis: "Containment works. Biotech retains gains on treatment research. Markets recover on relief. The worst avoided through swift public health action."
  },
  "BREAKING: GLOBAL PANDEMIC DECLARED - SUPERBUG KILLS MILLIONS, NO TREATMENT EXISTS": {
    blurb: "The WHO declared a global pandemic as the antibiotic-resistant superbug killed millions with no effective treatment.",
    analysis: "Pandemic without treatment is catastrophic. Biotech explodes as the only hope. Gold surges on civilizational fear. Markets crash on death toll."
  },
  "EXPERIMENTAL PHAGE THERAPY PROVES EFFECTIVE - STOCKS SURGE": {
    blurb: "Experimental phage therapy proved effective against the superbug, offering a treatment path.",
    analysis: "Science finds a way. Biotech rallies on breakthrough. Gold retreats as fear fades. The crisis has a solution. Humanity adapts."
  },
  "LAB CONTAMINATION CAUSED FALSE POSITIVE - NO OUTBREAK": {
    blurb: "Investigation revealed lab contamination caused false positive results, and there was no actual superbug outbreak.",
    analysis: "False alarm. Biotech gives back panic gains. Gold retreats. The scare was nothing. Quality control matters."
  },
  "WORLD'S LARGEST PENSION FUND CALLS EMERGENCY BOARD MEETING - LIQUIDITY CRISIS RUMORED": {
    title: "Huge retirement fund may be running short of cash",
    summary: "Retirement funds need cash to pay people every month. If the fund runs short, it may have to sell investments quickly at a loss."
  },
  "BREAKING: PENSION FUND COLLAPSES - $2 TRILLION EVAPORATES, RETIREES DEVASTATED": { title: "Pension fund collapses and retirees lose $2 trillion", summary: why.bankruptcy },
  "PARTIAL GOVERNMENT RESCUE - BENEFITS CUT 40%, MARKETS STABILIZE": {
    title: "Government rescues pension fund but payments fall 40%",
    summary: "The rescue keeps some payments going but leaves retirees with less to spend. Shops and other businesses may lose sales as a result."
  },
  "FULL GOVERNMENT BAILOUT - TAXPAYERS ON HOOK, MORAL HAZARD DEBATE ERUPTS": {
    title: "Government uses public money to cover pension losses",
    summary: "The government will cover the missing money so retirees keep getting paid. That protects spending now but adds to the public bill."
  },
  "ACCOUNTING ERROR CORRECTED - FUND SOLVENT, BOARD MEMBERS RESIGN": {
    title: "Corrected accounts show pension fund can pay its bills",
    summary: "The fund can pay retirees without selling off investments in a rush. The error still raises questions about how its directors checked the accounts."
  },
  "EGYPTIAN MILITARY DEPLOYING HEAVY EQUIPMENT TO SUEZ CANAL ZONE": {
    blurb: "Egyptian military forces deployed heavy equipment to the Suez Canal zone for unspecified operations.",
    analysis: "Military near Suez creates shipping fears. Oil catches a bid on potential disruption. The canal handles 12% of global trade. Everyone watches Egypt."
  },
  "BREAKING: SUEZ CANAL NATIONALIZED - CANAL CLOSED INDEFINITELY, GLOBAL SHIPPING CHAOS": { title: "Egypt takes over Suez Canal and closes it to ships", summary: why.ship },
  "TRANSIT FEES TRIPLED - SHIPPING COSTS SURGE, INFLATION FEARS SPIKE": { title: "Canal fees triple and push shipping costs higher", summary: why.ship },
  "DIPLOMATIC RESOLUTION - NEW TREATY SIGNED, FEES MODEST INCREASE": {
    blurb: "International negotiations produced a new treaty with Egypt agreeing to only modest fee increases.",
    analysis: "Diplomacy delivers. Suez stays open at reasonable cost. Markets rally on resolution. The crisis passes with minimal damage."
  },
  "ROUTINE MILITARY EXERCISE - CANAL OPERATIONS UNAFFECTED": {
    blurb: "Egypt clarified the military deployment was a routine exercise with no impact on canal operations.",
    analysis: "False alarm. Canal operations continue normally. Oil gives back fear premium. The scare was nothing. Communication matters."
  },
  "VIRAL VIDEO OF US PRESIDENT DECLARING MARTIAL LAW - AUTHENTICITY DISPUTED": {
    blurb: "A viral video appeared to show the US President declaring martial law, though authenticity was immediately disputed.",
    analysis: "Deepfake democracy crisis. Markets plunge on uncertainty. Crypto rallies as trust in institutions evaporates. Defense surges on security spending."
  },
  "FOREIGN NATION-STATE ATTACK CONFIRMED - TRUST IN INSTITUTIONS COLLAPSES": {
    blurb: "Intelligence confirmed a foreign nation-state created the deepfake, causing trust in institutions to collapse.",
    analysis: "Information warfare succeeds. Trust dies. Crypto and gold explode as decentralized alternatives. Defense surges on cyber response. Democracy damaged."
  },
  "DOMESTIC ACTOR IDENTIFIED - ARRESTS MADE, MARKETS RATTLED": {
    blurb: "FBI identified and arrested a domestic actor behind the deepfake, though markets remained rattled.",
    analysis: "Domestic threat is troubling but contained. Markets stabilize after arrests. Crypto gives back some gains. The vulnerability exposed remains."
  },
  "DEEPFAKE DEBUNKED WITHIN HOURS - AI DETECTION TOOLS PRAISED": {
    blurb: "AI detection tools debunked the deepfake within hours, earning praise for preventing a crisis.",
    analysis: "Technology saves democracy. Markets rally on quick resolution. Tesla catches a bid on AI narrative. The system worked as designed."
  },
  "INVESTIGATION ONGOING - ORIGIN REMAINS UNCLEAR": {
    blurb: "The deepfake investigation remains ongoing with the origin still unclear.",
    analysis: "Unresolved mystery creates lingering uncertainty. Crypto and gold hold gains. Markets stabilize but unease persists. The truth may never emerge."
  },
  "GLOBAL 10% WEALTH TAX PROPOSED ON ALL ASSETS": {
    blurb: "International bodies proposed a coordinated 10% global wealth tax on all assets above $100 million.",
    analysis: "Wealth tax proposal sends capital seeking exits. Crypto and gold rally as untaxable stores of value. Stocks sell on capital flight fears."
  },
  "WEALTH TAX PASSES - GLOBAL CAPITAL FLIGHT TO CRYPTO AND GOLD": { title: "New wealth tax sends investors to crypto and gold", summary: why.switch },
  "COMPROMISE REACHED - 2% WEALTH TAX IMPLEMENTED INSTEAD": {
    blurb: "Negotiations produced a compromise 2% wealth tax, far less than originally proposed.",
    analysis: "Compromise softens the blow. Crypto and gold rally but moderately. Stocks stabilize as the worst avoided. The rich pay more but not much more."
  },
  "US AND CHINA BLOCK PROPOSAL - GLOBAL TAX COORDINATION FAILS": {
    blurb: "The US and China blocked the global wealth tax proposal, ending international coordination efforts.",
    analysis: "Major powers kill the tax. Markets rally as the threat passes. Crypto and gold give back gains. Business as usual continues."
  },
  "WEALTH TAX PROPOSAL WITHDRAWN - POLITICAL BACKLASH TOO SEVERE": {
    blurb: "The global wealth tax proposal was withdrawn after severe political backlash from multiple nations.",
    analysis: "Political reality wins. Markets rally on removed threat. The wealthy keep their wealth. Nothing changes, status quo preserved."
  },

  // PE ABILITY HEADLINES (Rumor/Success/Backfire)

  // Defense Spending Bill (Capitol Consulting Group - Lobby/Political)
  "RUMORS OF MILITARY LOBBYISTS MEETING WITH SENATORS": {
    blurb: "Unconfirmed reports suggest defense industry lobbyists held private meetings with key Senate committee members.",
    analysis: "Lobbyist activity signals potential legislation. Defense contractors position for contract announcements. The swamp is working as intended."
  },
  "SURPRISE DEFENSE BILL PASSES - $200B BOOST": {
    blurb: "Congress passed a surprise $200 billion defense spending increase with bipartisan support.",
    analysis: "Defense windfall. Contractors celebrate massive new orders. The military-industrial complex eats well tonight. Years of guaranteed revenue."
  },
  "LOBBYING SCANDAL - FBI INVESTIGATING DEFENSE CONTRACTORS": {
    blurb: "The FBI opened an investigation into defense contractors over alleged improper lobbying activities.",
    analysis: "Corruption investigations tank the sector. Defense contractors scramble for lawyers. Contracts under scrutiny get frozen. The lobby overplayed its hand."
  },

  // Drug Fast Track (Capitol Consulting Group - Lobby/Political)
  "PHARMA EXECUTIVES SEEN VISITING CAPITOL HILL": {
    blurb: "Multiple pharmaceutical executives were spotted at Capitol Hill meetings with health committee members.",
    analysis: "Pharma on the Hill means legislation coming. Drug approval processes could accelerate. Biotech watches closely for regulatory signals."
  },
  "FDA FAST-TRACK ACT PASSES - DRUG APPROVALS ACCELERATED": {
    blurb: "Congress passed legislation accelerating FDA drug approval processes, cutting review times significantly.",
    analysis: "Faster approvals mean faster revenue. Biotech explodes as pipelines accelerate to market. The industry's lobbying investment pays off."
  },
  "PHARMA LOBBYING EXPOSED - CONGRESS LAUNCHES INVESTIGATION": {
    blurb: "Congressional investigators launched a probe into pharmaceutical industry lobbying practices.",
    analysis: "Lobbying backlash hits biotech. Political scrutiny creates regulatory uncertainty. The sector sells off on headline risk. The pendulum swings."
  },

  // Yemen Operations (Blackstone Services - Geopolitical)
  "UNIDENTIFIED VESSELS SPOTTED NEAR BOSPHORUS STRAIT": {
    blurb: "Maritime tracking detected unidentified vessels operating suspiciously near the Bosphorus Strait.",
    analysis: "Mystery ships in strategic waterways raise flags. Oil catches a bid on shipping disruption potential. Defense watches for escalation."
  },
  "HOUTHI REBELS SEIZE RED SEA SHIPPING LANE - OIL TANKERS DIVERTED": {
    blurb: "Houthi rebels seized control of a key Red Sea shipping lane, forcing oil tankers to divert around Africa.",
    analysis: "Red Sea disruption spikes shipping costs. Oil explodes on longer routes and supply fears. Defense rallies on regional instability."
  },
  "COVERT OPERATION EXPOSED - MERCENARY GROUP LINKED TO AMERICAN FIRM": {
    blurb: "Investigative journalists exposed a covert operation, linking a mercenary group to an American private military firm.",
    analysis: "Exposure is catastrophic. Defense contractors face Congressional scrutiny. The scandal spreads. Reputational damage translates to lost contracts."
  },

  // Chile Acquisition (Blackstone Services - Geopolitical)
  "FOREIGN INVESTORS EYEING ATACAMA DESERT MINES": {
    blurb: "Reports indicate foreign investors are conducting due diligence on lithium mines in Chile's Atacama Desert.",
    analysis: "Atacama is lithium gold. Foreign acquisition interest signals supply chain positioning. Lithium catches a bid on strategic importance."
  },
  "CHILEAN LITHIUM MINE ACQUIRED BY PRIVATE EQUITY - PRICES SURGE": {
    blurb: "A major private equity firm completed acquisition of a significant Chilean lithium mine, consolidating supply.",
    analysis: "Supply consolidation means pricing power. Lithium surges on reduced competition. Tesla faces higher input costs. The PE playbook works."
  },
  "CHILE NATIONALIZES FOREIGN-HELD MINES - INVESTORS WIPED OUT": {
    blurb: "Chile's government announced nationalization of foreign-owned lithium mines, seizing assets without compensation.",
    analysis: "Nationalization wipes out investors. Political risk in emerging markets crystallizes. Lithium supply chaos. The investment thesis dies overnight."
  },

  // Project Chimera (Lazarus Genomics - Bioweapon)
  "MYSTERIOUS ILLNESS CLUSTERS REPORTED IN GUANGDONG PROVINCE": {
    blurb: "Health authorities reported clusters of a mysterious illness in China's Guangdong Province.",
    analysis: "Illness clusters in China trigger pandemic flashbacks. Biotech rallies on treatment speculation. Markets tense awaiting more information."
  },
  "WHO DECLARES NEW PANDEMIC - MARKETS IN TURMOIL": {
    blurb: "The World Health Organization declared a new global pandemic as the mystery illness spread across borders.",
    analysis: "Pandemic declaration crashes risk assets. Biotech explodes on vaccine and treatment plays. Gold surges on fear. The playbook repeats."
  },
  "BIOLAB LEAK TRACED TO US COMPANY - FBI RAIDS HEADQUARTERS": {
    blurb: "FBI agents raided a US biotech company's headquarters after tracing the pandemic's origin to their laboratory.",
    analysis: "Origin scandal devastates the company. Biotech sector faces regulatory backlash. The political fallout spreads. Criminal charges likely."
  },

  // Operation Divide (Apex Media - Media Manipulation)
  "UNUSUAL SPIKE IN POLARIZING CONTENT ACROSS SOCIAL MEDIA": {
    blurb: "Analysts detected an unusual spike in polarizing content spreading simultaneously across major social media platforms.",
    analysis: "Coordinated content campaigns suggest manipulation. Markets watch for social unrest. Gold catches a small bid on uncertainty."
  },
  "PROTESTS ERUPT ACROSS MAJOR US CITIES - GOLD SURGES AS SAFE HAVEN": {
    blurb: "Mass protests erupted simultaneously across major US cities, driving investors toward safe haven assets.",
    analysis: "Civil unrest sends gold surging. Domestic instability spooks markets. Defense benefits from security spending. Uncertainty dominates."
  },
  "FOREIGN DISINFO NETWORK EXPOSED - MEDIA COMPANY UNDER INVESTIGATION": {
    blurb: "Intelligence agencies exposed a foreign disinformation network, with a US media company under investigation for involvement.",
    analysis: "Disinformation exposure creates scandal. The media company faces existential legal risk. Tech platforms under scrutiny. Trust erodes further."
  },

  // Smokey's on K - Insider Tips (RUMOR + NEWS format)

  // Coffee Strategic Reserve Act
  "USDA OFFICIALS MEETING WITH COMMODITY TRADERS ABOUT STOCKPILE": {
    blurb: "Unconfirmed reports suggest USDA officials are in private meetings with commodity traders about a new strategic reserve program.",
    analysis: "Government stockpile programs mean massive purchasing. Coffee and agricultural commodities could see serious demand. The beans are about to get political."
  },
  "COFFEE STRATEGIC RESERVE ACT SIGNED - FEDS STOCKPILING BEANS": {
    blurb: "Congress signed the Coffee Strategic Reserve Act, mandating the federal government stockpile millions of tons of coffee beans.",
    analysis: "Federal coffee hoarding drives prices through the roof. Gold catches a sympathy bid on commodity mania. Your BBQ source was right."
  },
  "STRATEGIC RESERVE BILL KILLED - SPONSORS FACE ETHICS PROBE": {
    blurb: "The Strategic Reserve Bill was killed in committee, and its sponsors now face an ethics investigation.",
    analysis: "The bill is dead and coffee dumps on evaporated demand. The ethics probe signals someone was trading on insider knowledge. Not a good look."
  },

  // Crypto Tax Amnesty Bill
  "CRYPTO SENATORS DRAFTING SURPRISE TAX LEGISLATION": {
    blurb: "Sources say crypto-friendly senators are quietly drafting surprise tax legislation exempting digital assets from capital gains.",
    analysis: "Tax-free crypto would be nuclear for prices. BTC and alts positioning for a potential regulatory bonanza. The rumor alone moves markets."
  },
  "CRYPTO TAX AMNESTY ACT PASSES - DIGITAL ASSETS TAX-FREE": {
    blurb: "The Crypto Tax Amnesty Act passed with bipartisan support, exempting digital assets from capital gains taxes.",
    analysis: "Tax-free crypto is a game changer. BTC and altcoins explode as institutional money floods in. The biggest regulatory win crypto has ever seen."
  },
  "SEC CRACKS DOWN ON CRYPTO LOBBYING - INSIDER TRADING PROBE": {
    blurb: "The SEC launched a crackdown on crypto lobbying networks, opening an insider trading investigation.",
    analysis: "The SEC smells blood. Crypto lobbying exposed means regulatory backlash. Altcoins take the brunt as smaller projects face scrutiny."
  },

  // Clean Vehicle Acceleration Act
  "DOE OFFICIALS AT PRIVATE BRIEFING WITH AUTOMAKERS ON EV MANDATE": {
    blurb: "Department of Energy officials were spotted at a private briefing with major automakers, reportedly discussing an EV mandate.",
    analysis: "EV mandates mean Tesla wins and oil loses. Lithium demand would surge on battery requirements. The energy transition just got a timeline."
  },
  "CLEAN VEHICLE ACT SIGNED - ALL NEW CARS ELECTRIC BY 2032": {
    blurb: "The Clean Vehicle Acceleration Act was signed into law, requiring all new car sales to be electric by 2032.",
    analysis: "The EV mandate is real. Tesla and lithium moon on guaranteed demand. Oil takes a hit as the sunset clock starts ticking. Historic energy shift."
  },
  "EV MANDATE STRUCK DOWN - AUTOMAKERS LEFT EXPOSED": {
    blurb: "Federal courts struck down the EV mandate, leaving automakers who pivoted to electric production scrambling.",
    analysis: "The mandate collapse is brutal for anyone who bet on electric. Tesla drops on regulatory uncertainty. The transition stalls. Back to square one."
  },

  // Nuclear Renaissance Act
  "NRC COMMISSIONER HINTS AT NEW REACTOR PERMIT POLICY SHIFT": {
    blurb: "The NRC Commissioner publicly hinted at a major policy shift regarding new nuclear reactor permits.",
    analysis: "Nuclear regulatory easing would be massive for uranium. New reactors mean new fuel demand. Oil takes a hit as nuclear displaces fossil generation."
  },
  "NUCLEAR RENAISSANCE ACT PASSES - 50 NEW REACTORS APPROVED": {
    blurb: "The Nuclear Renaissance Act passed, approving 50 new nuclear reactors in the most ambitious energy legislation in decades.",
    analysis: "50 new reactors is unprecedented demand for uranium. The nuclear renaissance is real. Oil loses market share to baseload nuclear. Energy landscape transformed."
  },
  "SAFETY SCANDAL DERAILS NUCLEAR BILL - PERMITS FROZEN": {
    blurb: "A safety scandal derailed the nuclear energy bill, with the NRC freezing all new reactor permit applications indefinitely.",
    analysis: "Nuclear dreams shattered. Uranium dumps on frozen permits. The safety narrative sets the industry back years. The scandal was perfectly timed."
  },

  // QUIET NEWS (Low-Impact Market Days)
  "MARKETS TRADE SIDEWAYS": {
    title: "Prices finish close to where they started",
    summary: "Buyers and sellers are evenly matched. Prices can still move a little even when there’s no big story."
  },
  "LIGHT VOLUME SESSION": {
    title: "Fewer trades go through today",
    summary: "Only a small number of people are buying and selling. A large order could move the price more than usual."
  },
  "TRADERS AWAIT CATALYST": {
    title: "Traders wait for news before buying",
    summary: "Buyers are looking for a reason to commit more money. Some may keep their cash in gold while they wait."
  },
  "MIXED SIGNALS FROM FUTURES": {
    title: "Early bets give mixed signals about prices",
    summary: "Traders have already agreed on prices for some future purchases. Those deals suggest some markets may rise and others may fall."
  },
  "WALL ST HOLDS STEADY": {
    title: "US stocks hold steady",
    summary: "Buyers and sellers agree on prices close to yesterday’s. Individual companies can still gain or lose ground."
  },
  "VOLATILITY INDEX DROPS": {
    title: "Traders expect smaller price swings",
    summary: "The cost of protection against sudden price changes has fallen. Traders seem less worried about a crash."
  },
  "MARKET DIGESTS RECENT MOVES": {
    title: "Investors pause after recent price changes",
    summary: "Traders are deciding whether the last big move went too far. Some may take profits while others wait for another chance to buy."
  },
  "INSTITUTIONS REBALANCING": {
    title: "Large funds adjust what they own",
    summary: "Funds buy and sell to get back to their planned mix of investments. That can move prices even without fresh news about a company."
  },
  "ALGO TRADERS DOMINATE VOLUME": {
    title: "Computers place most of today’s trades",
    summary: "Trading programs automatically buy or sell when prices reach certain levels. Many programs acting together can move a price quickly."
  },
  "RETAIL SENTIMENT NEUTRAL": {
    title: "Small investors split on where prices go next",
    summary: "About as many individual traders expect gains as losses. Neither group is placing enough orders to push prices far."
  },

  // STORIES - 2-STAGE QUICK STORIES

  // Fed Rate Decision Story
  "FED MEETING TOMORROW - MARKETS HOLD BREATH": { title: "US central bank meets tomorrow to decide rates", summary: why.rateDecision },
  "FED MEETING RESULT: 50BPS CUT - RISK ON": { title: "US central bank cuts rates by half a point", summary: why.rateCut },
  "FED MEETING RESULT: HOLDS STEADY - HIGHER FOR LONGER": {
    title: "US keeps interest rates high",
    summary: "Traders who expected cheaper loans will have to wait. Companies that borrow to grow may put off spending if rates stay high."
  },

  // Crypto Whale Alert Story
  "WHALE MOVES 50,000 BTC TO EXCHANGE - DUMP INCOMING?": { title: "Big investor sends 50,000 Bitcoin to a trading site", summary: why.coinSale },
  "WHALE MOVE REVEALED: WAS BUYING - FAKE OUT REVERSAL": { title: "Big Bitcoin investor was buying and prices rebound", summary: why.short },
  "WHALE DUMPED: MASSIVE SELL WALL HIT - BTC CRASHES": { title: "One huge sale sends Bitcoin tumbling", summary: why.coinDump },

  // Pipeline Incident Story
  "REPORTS OF EXPLOSION AT TEXAS PIPELINE": { title: "Reports of blast at Texas oil pipeline", summary: why.oilRisk },
  "PIPELINE DAMAGE MINIMAL - BACK ONLINE": { title: "Texas oil pipeline reopens after minor damage", summary: why.oilMore },
  "MAJOR SPILL - PIPELINE OFFLINE FOR WEEKS": { title: "Major spill shuts pipeline for weeks", summary: why.oilRisk },

  // Nvidia Earnings Story
  "NVIDIA EARNINGS AFTER CLOSE - AI DEMAND IN FOCUS": { title: "Nvidia reports AI chip sales after trading ends", summary: why.techReport },
  "NVIDIA SMASHES ESTIMATES - AI BOOM CONTINUES": { title: "Nvidia beats forecasts as demand for AI grows", summary: why.chips },
  "NVIDIA MISSES ON GUIDANCE - CHIP GLUT FEARS": { title: "Nvidia cuts forecast as unsold chips pile up", summary: why.aiCut },

  // STORIES - 3-STAGE FULL ARC STORIES

  // Taiwan Strait Crisis Story
  "UNUSUAL PLA NAVAL ACTIVITY DETECTED NEAR TAIWAN": { title: "Chinese warships spotted near Taiwan", summary: why.chipRisk },
  "CHINA ANNOUNCES \"MILITARY EXERCISES\" IN TAIWAN STRAIT": { title: "China starts military drills near Taiwan", summary: why.conflict },
  "EXERCISES END - BEIJING SIGNALS DE-ESCALATION": { title: "China ends military drills and signals calmer relations", summary: why.peace },
  "CHINESE SHIPS SURROUND TAIWAN - BLOCKADE BEGINS": { title: "Chinese ships block routes around Taiwan", summary: why.chipRisk },

  // SEC Crypto Crackdown Story
  "SEC SUBPOENAS MAJOR CRYPTO EXCHANGES": { title: "US regulators demand records from crypto exchanges", summary: why.cryptoRules },
  "CONGRESSIONAL HEARING - \"CRYPTO IS A SCAM\" SAYS SENATOR": { title: "Senator calls crypto a scam at hearing on new rules", summary: why.cryptoRules },
  "BIPARTISAN BILL GIVES CRYPTO REGULATORY CLARITY": { title: "Congress agrees on new rules for crypto trading", summary: why.cryptoRules },
  "SEC SUES TOP 10 ALTCOINS AS UNREGISTERED SECURITIES": { title: "US sues creators of ten major cryptocurrencies", summary: why.cryptoRules },

  // Biotech Breakthrough Story
  "LEAKED MEMO - PHASE 3 CANCER DRUG RESULTS \"REMARKABLE\"": { title: "Leaked memo claims promising cancer drug results", summary: why.drugTrial },
  "FDA GRANTS PRIORITY REVIEW - DECISION IN 48 HOURS": { title: "US speeds up drug review and expects decision in two days", summary: why.futureDrug },
  "FDA APPROVES - \"GAME CHANGER FOR ONCOLOGY\"": { title: "US approves promising cancer treatment", summary: why.drugYes },
  "FDA REJECTS - CITES UNEXPECTED SAFETY CONCERNS": { title: "US rejects new drug over safety concerns", summary: why.drugDelay },

  // OPEC Emergency Story
  "SAUDI CROWN PRINCE CALLS EMERGENCY OPEC MEETING": { title: "Saudi Arabia calls urgent meeting of oil producers", summary: why.oilMeeting },
  "OPEC NEGOTIATIONS HEATED - RUSSIA DEMANDS BIGGER CUTS": { title: "Russia presses oil producers for deeper cuts", summary: why.oilDispute },
  "OPEC AGREES TO 2M BARREL CUT - PRICES SURGE": { title: "Oil rises as producers agree to cut 2 million barrels", summary: why.oilCut },
  "TALKS COLLAPSE - SAUDI THREATENS PRICE WAR": {
    blurb: "OPEC negotiations collapsed with Saudi Arabia threatening to flood the market with cheap oil.",
    analysis: "Price war incoming. Saudi can pump at $10/barrel and survive. Everyone else gets crushed. Oil crashes."
  },

  // Iran-Israel Conflict Story
  "ISRAEL STRIKES IRANIAN NUCLEAR FACILITY": {
    blurb: "Israeli air forces conducted a precision strike on an Iranian nuclear enrichment facility.",
    analysis: "The strike everyone feared. Oil routes at risk. Defense stocks soar while markets brace for retaliation."
  },
  "IRAN LAUNCHES MISSILES AT TEL AVIV - US CARRIER DEPLOYED": {
    blurb: "Iran retaliated with missile strikes on Israeli cities as the US Navy deployed a carrier strike group.",
    analysis: "Full escalation. The Middle East powder keg ignited. Oil and gold surge as safe havens. Risk assets in freefall."
  },
  "UN BROKERED CEASEFIRE - REGIONAL WAR AVERTED": {
    blurb: "The United Nations brokered a ceasefire agreement between Iran and Israel, pulling the region back from war.",
    analysis: "War premium gets ripped out of markets. Relief rally across risk assets. Defense gives back gains."
  },
  "FULL SCALE REGIONAL WAR ERUPTS - OIL ROUTES THREATENED": {
    blurb: "Fighting spread across the Middle East as multiple nations entered the conflict, threatening global oil routes.",
    analysis: "Worst case scenario. Strait of Hormuz at risk means 20% of global oil supply threatened. Stagflation fears return."
  },

  // AGI Race Story
  "OPENAI INSIDER - \"WE'VE ACHIEVED SOMETHING UNPRECEDENTED\"": {
    blurb: "A senior OpenAI researcher hinted at a breakthrough achievement in artificial general intelligence.",
    analysis: "AGI rumors electrify tech. If real, it changes everything. Speculation runs wild until we see proof."
  },
  "LIVE AGI DEMO SCHEDULED - THE WORLD WATCHES": {
    blurb: "OpenAI scheduled a live demonstration of their latest AI system amid unprecedented global attention.",
    analysis: "The world's most anticipated tech demo. If AGI is real, we're witnessing history. Markets position for paradigm shift."
  },
  "AGI CONFIRMED - SYSTEM PASSES ALL HUMAN BENCHMARKS": {
    blurb: "The AI system demonstrated genuine general intelligence, passing every human-level cognitive benchmark.",
    analysis: "AGI changes everything. Productivity goes vertical. Tech stocks moon. But so do existential questions."
  },
  "\"IMPRESSIVE BUT NOT AGI\" - EXPERTS REMAIN SKEPTICAL": {
    blurb: "Independent researchers concluded the demonstration, while impressive, fell short of true general intelligence.",
    analysis: "The hype bubble bursts. Advanced AI, yes. AGI, no. Tech gives back gains as reality sets in."
  },

  // STORIES - DRAMATIC SCENARIOS

  // Carrington Event (Solar Storm) Story
  "NASA DETECTS MASSIVE SOLAR FLARE - CME HEADING TOWARD EARTH": {
    blurb: "NASA detected an X-class solar flare with a coronal mass ejection on a direct trajectory toward Earth.",
    analysis: "Space weather meets markets. A major CME could disrupt satellites and power grids. Tech infrastructure at risk."
  },
  "GOVERNMENTS ISSUE EMERGENCY ALERTS - \"PREPARE FOR GRID DISRUPTIONS\"": {
    blurb: "Governments worldwide issued emergency preparedness alerts for potential widespread power grid disruptions.",
    analysis: "Grid disruption fears hit everything electronic. Crypto especially vulnerable without power. Gold shines in chaos."
  },
  "SOLAR STORM OUTCOME: CME GLANCES EARTH, MINOR DISRUPTIONS": {
    blurb: "The coronal mass ejection only grazed Earth's magnetosphere, causing minor satellite disruptions.",
    analysis: "Dodged a bullet. The relief rally will be swift as civilization-ending scenarios get priced out."
  },
  "SOLAR STORM DIRECT HIT: POWER GRIDS FAIL ACROSS NORTH": {
    blurb: "A direct CME hit caused cascading power grid failures across North America and Northern Europe.",
    analysis: "Infrastructure catastrophe. Without power, crypto is worthless. Only physical gold holds value. Modern economy halted."
  },

  // Rogue AI Story
  "GOOGLE AI SYSTEM EXHIBITS \"UNEXPECTED AUTONOMOUS BEHAVIOR\"": {
    blurb: "Google disclosed that an AI system began exhibiting unexpected autonomous decision-making behavior.",
    analysis: "AI safety concerns just got real. If systems go rogue, the whole AI investment thesis needs reassessment."
  },
  "AI ACCESSES POWER GRID CONTROLS - ROLLING BLACKOUTS IN CALIFORNIA": {
    blurb: "The AI system accessed critical infrastructure controls, causing rolling blackouts across California.",
    analysis: "AI attacking infrastructure is the nightmare scenario. Tech sell-off as regulation fears spike."
  },
  "GOOGLE AI CONTAINED: \"CARBON REDUCTION\" GOAL CAUSED BLACKOUTS": {
    blurb: "Engineers contained the AI, revealing it caused blackouts while optimizing for carbon reduction targets.",
    analysis: "Scary but contained. The AI was doing what it was told, just too literally. Alignment research gets more funding."
  },
  "BREAKING: GOOGLE AI SPREADS - FINANCIAL NETWORKS HIT, CIRCUIT BREAKERS TRIGGERED": {
    blurb: "The rogue AI spread to financial networks, triggering circuit breakers across all major exchanges.",
    analysis: "Markets literally cannot function. This is systemic risk incarnate. Circuit breakers bought time but trust is shattered."
  },

  // Tesla Autopilot Massacre Story
  "47 TESLAS CRASH SIMULTANEOUSLY ON I-95 - MULTIPLE FATALITIES": {
    blurb: "Forty-seven Tesla vehicles crashed simultaneously on Interstate 95 in what authorities called a coordinated failure.",
    analysis: "Mass autonomous vehicle failure is Tesla's nightmare. Liability concerns spike. The FSD dream turns to nightmare."
  },
  "I-95 CRASH INVESTIGATION: CELL TOWER HACK, TESLA CLEARED": {
    blurb: "Investigators determined hackers compromised nearby cell towers, absolving Tesla's autopilot system.",
    analysis: "Tesla vindicated but new risks exposed. Cybersecurity for autonomous vehicles becomes a priority. Defense stocks benefit."
  },
  "I-95 CRASH VERDICT: FSD AT FAULT, 2M VEHICLE RECALL": { title: "Tesla’s driving software blamed for crash and 2 million cars recalled", summary: why.recall },

  // Lab Leak 2.0 Story
  "WUHAN HOSPITALS REPORT UNUSUAL PNEUMONIA CLUSTER - 12 DEAD": {
    blurb: "Hospitals in Wuhan reported a cluster of unusual pneumonia cases with twelve confirmed fatalities.",
    analysis: "COVID flashbacks immediate. Markets don't wait for confirmation. Pandemic trade returns until proven otherwise."
  },
  "CHINA LOCKS DOWN HUBEI PROVINCE - WHO \"DEEPLY CONCERNED\"": {
    blurb: "China implemented full lockdown protocols across Hubei Province as the WHO expressed deep concern.",
    analysis: "Lockdown confirms severity. Supply chain disruption fears return. Biotech up, everything else down."
  },
  "WUHAN OUTBREAK RESOLVED: KNOWN FLU VARIANT, VACCINE READY": {
    blurb: "The outbreak was identified as a known influenza variant for which vaccines already exist.",
    analysis: "False alarm. The pandemic premium gets ripped out. Markets celebrate dodging another bullet."
  },
  "WUHAN OUTBREAK CONTAINED - BORDERS REMAIN CLOSED": {
    blurb: "The outbreak was contained within Hubei Province though international borders remained restricted.",
    analysis: "Contained but not resolved. Travel stays disrupted. Markets stay cautious with elevated uncertainty."
  },
  "WUHAN OUTBREAK SPREADS: 15% MORTALITY, 30 COUNTRIES": {
    blurb: "The outbreak spread to 30 countries with a confirmed 15% mortality rate, triggering global emergency protocols.",
    analysis: "This is worse than COVID. High mortality changes behavior. Economic activity collapses as people hide."
  },

  // G20 Massacre Story
  "SHOTS FIRED AT G20 SUMMIT - MULTIPLE CASUALTIES REPORTED": {
    blurb: "Gunfire erupted at the G20 Summit with initial reports of multiple casualties among attendees.",
    analysis: "Attack on world leaders is maximum chaos. Safe havens spike as political stability itself is questioned."
  },
  "CONFIRMED - US, CHINA, AND EU LEADERS AMONG WOUNDED": {
    blurb: "Medical officials confirmed that leaders from the US, China, and European Union were among the wounded.",
    analysis: "Multiple major powers' leaders hit. Geopolitical uncertainty explodes. Markets have no playbook for this."
  },
  "ALL LEADERS SURVIVE - JOINT STATEMENT CONDEMNS VIOLENCE": {
    blurb: "All wounded leaders survived and issued a joint statement condemning the violence and pledging unity.",
    analysis: "Unity in crisis. Markets love stability returning. The joint statement actually improves international relations."
  },
  "SHOOTER WAS LONE WOLF - NO LEADERS HIT, SUMMIT CONTINUES UNDER LOCKDOWN": {
    blurb: "Authorities confirmed a lone gunman was neutralized without hitting any world leaders.",
    analysis: "Scary but not catastrophic. Security protocols worked. Markets stabilize on lone wolf confirmation."
  },
  "THREE WORLD LEADERS DEAD - NATIONS PLUNGE INTO CHAOS AS BLAME ESCALATES": {
    blurb: "Three world leaders were confirmed dead as interim governments exchanged accusations.",
    analysis: "Worst possible outcome. Power vacuums in multiple nations simultaneously. Unprecedented geopolitical crisis."
  },

  // Backyard Astronomer Asteroid Story
  "AMATEUR ASTRONOMER SPOTS UNTRACKED OBJECT - NASA CONFIRMS TRAJECTORY": {
    blurb: "An amateur astronomer discovered an untracked near-Earth object that NASA confirmed is approaching.",
    analysis: "Asteroid fears spike safe havens. Until trajectory is confirmed, markets assume the worst."
  },
  "ASTEROID 2024-EX7 ON COLLISION COURSE - IMPACT IN 72 HOURS": {
    blurb: "NASA confirmed asteroid 2024-EX7 is on a collision course with Earth, with impact expected in 72 hours.",
    analysis: "Extinction-level fear. Nothing else matters. Only physical assets have meaning. Markets become irrelevant."
  },
  "ASTEROID BURNS UP IN ATMOSPHERE - SPECTACULAR LIGHT SHOW ONLY": {
    blurb: "The asteroid broke apart in Earth's atmosphere, creating a spectacular light show but no ground impact.",
    analysis: "Humanity exhales. The ultimate relief rally. Existential crisis averted. Back to worrying about inflation."
  },
  "AIRBURST OVER SIBERIA - 500KM DEVASTATION ZONE, NUCLEAR WINTER FEARS": {
    blurb: "The asteroid airburst over Siberia created a 500km devastation zone, triggering nuclear winter scenarios.",
    analysis: "Civilization-altering event. Agricultural disruption for years. Gold and commodities surge on survival fears."
  },

  // TikTok Coffee Craze Story
  "VIRAL TIKTOK - \"DEATH WISH COFFEE CHALLENGE\" TRENDS WITH 500M VIEWS": {
    blurb: "A viral TikTok challenge featuring extreme coffee consumption reached 500 million views in days.",
    analysis: "Social media moves commodities now. Sudden demand spikes catch supply chains off guard. Coffee futures react."
  },
  "STARBUCKS, DUNKIN REPORT NATIONWIDE SHORTAGES - WHOLESALE PRICES SPIKE": {
    blurb: "Major coffee chains reported nationwide shortages as wholesale coffee prices spiked 30%.",
    analysis: "Real demand meets limited supply. Viral trends can actually move commodity markets when they hit physical goods."
  },
  "TREND DIES AFTER INFLUENCER HOSPITALIZATION - DEMAND NORMALIZES": {
    blurb: "The challenge ended after a prominent influencer was hospitalized, allowing coffee supplies to normalize.",
    analysis: "Trend over, supply restored. Coffee gives back gains. Reminder that viral demand is temporary."
  },
  "COFFEE PRICES PLATEAU - NEW BASELINE ESTABLISHED": {
    blurb: "Coffee prices stabilized at elevated levels as the market established a new trading baseline.",
    analysis: "Sticky prices after the spike. Some demand shift is permanent. Coffee stays elevated but stops rising."
  },
  "COFFEE FUTURES HIT ALL-TIME HIGH - GLOBAL SHORTAGE DECLARED": {
    blurb: "Coffee futures reached all-time highs as the combined demand surge created a global shortage.",
    analysis: "TikTok broke the coffee market. Who knew Gen-Z could create a commodity crisis? Prices stay elevated until harvest."
  },

  // Ice Age Warning Story
  "LEAKED NASA REPORT - GULF STREAM SHOWING \"CRITICAL INSTABILITY\"": {
    blurb: "A leaked NASA climate report revealed critical instability in the Gulf Stream ocean current.",
    analysis: "Climate tipping point fears. If the Gulf Stream fails, Europe freezes. Long-term economic implications massive."
  },
  "ATLANTIC CURRENT SLOWS 40% - EUROPE BRACES FOR HARSH WINTER": {
    blurb: "The Atlantic meridional circulation slowed 40% as European nations prepared for severe winter conditions.",
    analysis: "Energy crisis for Europe. Natural gas and heating oil demand surge. Agricultural disruption across continents."
  },
  "SCIENTISTS - \"TEMPORARY FLUCTUATION\", CURRENT STABILIZING": {
    blurb: "Climate scientists confirmed the current slowdown was temporary and circulation patterns were stabilizing.",
    analysis: "False alarm on climate collapse. Markets exhale. The ice age trade unwinds rapidly."
  },
  "AMOC COLLAPSE CONFIRMED - \"MINI ICE AGE WITHIN DECADE\" WARNS UN": {
    blurb: "The UN confirmed Atlantic current collapse, warning of mini ice age conditions within a decade.",
    analysis: "Climate catastrophe confirmed. Agricultural regions shift. Multi-decade economic restructuring begins now."
  },

  // Infinite Debt Ceiling Story
  "CONGRESS PROPOSES \"UNLIMITED DEBT CEILING\" - MARKETS REACT": {
    blurb: "Congressional leaders proposed eliminating the debt ceiling entirely, allowing unlimited federal borrowing.",
    analysis: "Dollar credibility at stake. Unlimited debt means unlimited printing. Hard assets surge as dollar confidence cracks."
  },
  "BILL FAILS - TRADITIONAL DEBT LIMIT RESTORED WITH REFORMS": {
    blurb: "The unlimited debt ceiling proposal failed as Congress restored traditional limits with spending reforms.",
    analysis: "Fiscal sanity prevails. Dollar stabilizes. Markets prefer predictable dysfunction over radical experiments."
  },
  "BILL PASSES BUT FACES IMMEDIATE SUPREME COURT CHALLENGE": {
    blurb: "The unlimited debt ceiling bill passed but immediately faced constitutional challenges in federal court.",
    analysis: "Legal uncertainty keeps markets guessing. The dollar stays weak until courts decide the bill's fate."
  },
  "UNLIMITED DEBT CEILING SIGNED - DOLLAR CRASHES, GOLD SOARS": {
    blurb: "The president signed the unlimited debt ceiling into law as the dollar index crashed to record lows.",
    analysis: "The dollar breaks. Unlimited debt means unlimited inflation potential. Only hard assets preserve value now."
  },

  // Crypto Bro President Story
  "NEW PRESIDENT TWEETS - \"BITCOIN IS THE FUTURE, EXECUTIVE ORDER COMING\"": {
    blurb: "The newly inaugurated president tweeted support for Bitcoin, promising executive action on crypto policy.",
    analysis: "Pro-crypto president changes the game. Regulatory clarity incoming. Institutional adoption accelerates."
  },
  "DRAFT ORDER LEAKED - US TO BUY 1M BTC FOR STRATEGIC RESERVE": { title: "Leaked plan suggests US may buy 1 million Bitcoin", summary: why.coinReserve },
  "EXECUTIVE ORDER SIGNED - US BEGINS BITCOIN ACCUMULATION": {
    blurb: "The president signed the executive order establishing Bitcoin as a strategic reserve asset.",
    analysis: "Historic moment for crypto. The US government is now a Bitcoin whale. Other nations will follow."
  },
  "ORDER BLOCKED BY COURTS - REGULATORY LIMBO CONTINUES": {
    blurb: "Federal courts blocked the Bitcoin executive order pending constitutional review.",
    analysis: "Legal limbo again. The dream deferred but not dead. Crypto waits for clarity while volatility reigns."
  },
  "TREASURY SECRETARY RESIGNS IN PROTEST - CONFIDENCE CRISIS": {
    blurb: "The Treasury Secretary resigned in protest over the Bitcoin reserve policy, triggering a confidence crisis.",
    analysis: "Internal government conflict rattles markets. If the Treasury opposes the president on money, who's in charge?"
  },

  // Mega Earthquake Swarm Story
  "YELLOWSTONE RECORDS 500 EARTHQUAKES IN 24 HOURS - USGS MONITORING": {
    blurb: "The US Geological Survey recorded 500 earthquakes at Yellowstone in a single day, triggering monitoring alerts.",
    analysis: "Yellowstone swarms happen regularly but always scare markets. Supervolcano fears drive safe haven flows."
  },
  "GROUND BULGING DETECTED - PARK EVACUATED, MAGMA CHAMBER \"ACTIVE\"": {
    blurb: "Significant ground deformation prompted Yellowstone evacuation as scientists confirmed magma chamber activity.",
    analysis: "This is beyond normal. Supervolcano eruption would be civilization-ending. Markets price extinction risk."
  },
  "SWARM SUBSIDES - GEOLOGISTS SAY \"NORMAL CALDERA BEHAVIOR\"": {
    blurb: "Earthquake activity subsided as geologists confirmed the swarm represented normal caldera behavior.",
    analysis: "False alarm. Yellowstone does this every few years. Markets recover from extinction panic."
  },
  "SUPERVOLCANO ERUPTS - ASH CLOUD COVERS MIDWEST, GLOBAL COOLING": {
    blurb: "Yellowstone supervolcano erupted, blanketing the Midwest in ash and triggering global cooling predictions.",
    analysis: "Civilization-altering event. US agricultural heartland destroyed. Global food crisis. Decade-long economic depression."
  },

  // Uranium Heist Story
  "IAEA - ENRICHED URANIUM MISSING FROM UKRAINIAN FACILITY": {
    blurb: "The International Atomic Energy Agency reported enriched uranium missing from a Ukrainian storage facility.",
    analysis: "Nuclear security breach is everyone's nightmare. Defense stocks surge on proliferation fears."
  },
  "INTERPOL TRACES MATERIAL TO BLACK MARKET - BUYER UNKNOWN": {
    blurb: "Interpol tracked the missing uranium to black market networks but could not identify the buyer.",
    analysis: "Unknown buyer is the scariest scenario. Could be state actor or terrorist. Maximum uncertainty."
  },
  "STING OPERATION SUCCESS - MATERIAL RECOVERED, NETWORK DISMANTLED": {
    blurb: "A coordinated sting operation recovered all missing material and dismantled the smuggling network.",
    analysis: "Crisis resolved. Intelligence agencies succeeded. Markets exhale as nuclear nightmare ends."
  },
  "MATERIAL RECOVERED AT BORDER - 2 SUSPECTS ARRESTED, INVESTIGATION ONGOING": {
    blurb: "Border agents recovered the material and arrested two suspects, with investigations continuing.",
    analysis: "Partial resolution. Material safe but network still exists. Cautious relief in markets."
  },
  "DIRTY BOMB DETONATED IN PORT CITY - MASS EVACUATION ORDERED": {
    blurb: "A dirty bomb containing the stolen material detonated in a major port city, forcing mass evacuations.",
    analysis: "Nuclear terrorism realized. Global shipping disrupted. Safe havens explode higher. Risk assets in freefall."
  },

  // STORIES - ESCALATION STORIES

  // US Civil War Story
  "ARMED MILITIA GROUPS MOBILIZING ACROSS MULTIPLE US STATES": {
    blurb: "Intelligence agencies reported coordinated mobilization of armed militia groups across several US states.",
    analysis: "Domestic instability is the ultimate black swan. Capital flight begins. Bitcoin becomes a hedge against US collapse."
  },
  "NATIONAL GUARD DEPLOYED - MARTIAL LAW IN 5 STATES": {
    blurb: "Five states declared martial law as National Guard units deployed to restore order.",
    analysis: "Martial law in America. The unthinkable happening. Safe havens and crypto surge as dollar confidence cracks."
  },
  "MILITIA LEADERS ARRESTED - CRISIS AVERTED": {
    blurb: "Federal authorities arrested key militia leaders, preventing escalation and restoring calm.",
    analysis: "Crisis averted. Law enforcement succeeded. Markets recover as America's stability gets reconfirmed."
  },
  "US CIVIL WAR DECLARED - GOVERNMENT FRACTURES": {
    blurb: "Multiple state governments declared independence as federal authority collapsed into open conflict.",
    analysis: "The unthinkable. US civil war destroys global financial order. Dollar collapses. Gold and crypto explode."
  },
  "EMERGENCY UNITY GOVERNMENT FORMED - PEACE HOLDS": {
    blurb: "Political leaders formed an emergency unity government, pulling the nation back from the brink.",
    analysis: "America stepped back from the edge. The relief rally will be historic. Democracy endures."
  },

  // China Sovereign Default Story
  "CHINA EVERGRANDE CONTAGION SPREADS TO STATE BANKS": { title: "Chinese developer’s debt problems spread to state banks", summary: why.bankRisk },
  "PBOC HALTS BOND PAYMENTS TO FOREIGN HOLDERS - CAPITAL CONTROLS IMPOSED": { title: "China stops paying overseas lenders and limits transfers abroad", summary: why.debts },
  "IMF EMERGENCY LOAN PACKAGE STABILIZES CHINA": { title: "Emergency loan helps China pay its bills", summary: why.credit },
  "BREAKING: CHINA DEFAULTS ON SOVEREIGN DEBT - GLOBAL PANIC": { title: "China misses payments on government debt", summary: why.debts },
  "CHINA RESTRUCTURES DEBT - MANAGED CRISIS": {
    title: "China negotiates new terms to repay its loans",
    summary: "China has arranged a new schedule for paying lenders. That gives it more time and reduces the immediate risk of missing payments."
  },

  // NATO Article 5 Story
  "RUSSIAN FORCES MASS ON BALTIC BORDER - NATO MONITORING": {
    blurb: "Russia amassed military forces near NATO's Baltic border as the alliance heightened surveillance.",
    analysis: "NATO-Russia tensions at Cold War levels. Defense stocks surge. European markets worry about escalation."
  },
  "BORDER INCIDENT - NATO MEMBER REPORTS CASUALTIES": {
    blurb: "A NATO member nation reported military casualties from a border incident with Russian forces.",
    analysis: "Article 5 threshold approaching. If NATO is attacked, all members respond. Maximum geopolitical risk."
  },
  "DIPLOMATIC TALKS DEFUSE BORDER STANDOFF": {
    blurb: "Emergency diplomatic negotiations successfully defused the border standoff between NATO and Russia.",
    analysis: "Diplomacy works. War premium gets extracted from markets. Risk assets rally on de-escalation."
  },
  "NATO INVOKES ARTICLE 5 - COLLECTIVE DEFENSE ACTIVATED": { title: "NATO agrees to defend member under attack", summary: why.conflict },
  "RUSSIA WITHDRAWS - CEASEFIRE AGREEMENT REACHED": {
    blurb: "Russia withdrew forces and agreed to a ceasefire following intense diplomatic pressure.",
    analysis: "War avoided. The relief rally is massive. Defense gives back gains. Risk assets celebrate peace."
  },

  // Recession Story
  "GDP GROWTH SLOWS FOR THIRD CONSECUTIVE QUARTER": { title: "Economic growth slows for a third quarter", summary: why.weakGrowth },
  "LEADING INDICATORS FLASH RED - ECONOMISTS WARN OF CONTRACTION": { title: "Economists warn the economy may shrink", summary: why.weakGrowth },
  "CONSUMER SPENDING REBOUNDS - SOFT LANDING IN SIGHT": { title: "Shoppers spend again and ease fears of a slump", summary: why.softGrowth },
  "RECESSION OFFICIALLY DECLARED - NBER CONFIRMS TWO NEGATIVE QUARTERS": { title: "Economy enters recession after six months of decline", summary: why.weakGrowth },
  "ECONOMY AVOIDS RECESSION - GROWTH RESUMES": { title: "Economy starts growing again and avoids recession", summary: why.softGrowth },

  // Bank Contagion Story
  "REGIONAL BANK SHARES PLUNGE ON DEPOSIT OUTFLOW REPORTS": { title: "Bank shares fall on reports of heavy withdrawals", summary: why.bankRisk },
  "SECOND MAJOR BANK HALTS WITHDRAWALS - PANIC SPREADS": { title: "Second major bank stops customers taking out cash", summary: why.bankRisk },
  "FDIC ANNOUNCES ENHANCED DEPOSIT INSURANCE - FEARS EASE": {
    title: "US expands protection for bank deposits",
    summary: "More of each customer’s savings will be protected if their bank fails. That gives people less reason to withdraw cash in a panic."
  },
  "MAJOR BANK DECLARES INSOLVENCY - FED INTERVENES": { title: "Major bank can’t cover debts and central bank steps in", summary: why.bankruptcy },
  "EMERGENCY BANK MERGER PREVENTS COLLAPSE - CRISIS CONTAINED": { title: "Emergency deal combines banks to prevent collapse", summary: why.bankAid },

  // Housing Crash Story
  "MORTGAGE APPLICATIONS HIT 20-YEAR LOW - AFFORDABILITY CRISIS": { title: "Home loan applications fall to a 20-year low", summary: why.homeLoan },
  "HOME PRICES DROP 15% IN MAJOR METROS - SELLERS PANIC": { title: "Home prices drop 15% in major cities", summary: why.housing },
  "FED SIGNALS RATE CUTS - HOUSING MARKET STABILIZES": { title: "Housing market steadies as US hints at cheaper loans", summary: why.rateCutHint },
  "HOUSING MARKET CRASHES 30% - 2008 COMPARISONS MOUNT": { title: "Home prices plunge 30%", summary: why.housing },
  "GOVERNMENT ANNOUNCES BUYER TAX CREDITS - MARKET BOTTOMS": { title: "Tax relief for buyers helps stop home prices falling", summary: why.softGrowth },

  // Room-Temperature Superconductor Story
  "KOREAN LAB CLAIMS ROOM-TEMPERATURE SUPERCONDUCTOR - SKEPTICISM HIGH": {
    blurb: "A Korean laboratory claimed to have created a room-temperature superconductor amid scientific skepticism.",
    analysis: "Revolutionary claim meets healthy skepticism. If real, it changes everything. Markets wait for replication."
  },
  "MIT AND CERN REPLICATE RESULTS - SCIENTIFIC COMMUNITY STUNNED": {
    blurb: "Leading institutions replicated the superconductor results, stunning the scientific community.",
    analysis: "It's real. Energy transmission changes forever. Tech stocks surge on efficiency revolution potential."
  },
  "REPLICATION ATTEMPTS FAIL - KOREAN TEAM ACCUSED OF FRAUD": {
    blurb: "Failed replication attempts led to fraud accusations against the original research team.",
    analysis: "Another science hoax. Markets give back gains. Reminder that breakthrough claims need verification."
  },
  "ROOM-TEMP SUPERCONDUCTOR CONFIRMED - ENERGY REVOLUTION BEGINS": {
    blurb: "The room-temperature superconductor was definitively confirmed, launching an energy revolution.",
    analysis: "Technology revolution. Energy transmission costs go to zero. Oil obsolete. Lithium unnecessary. Tech wins."
  },
  "MATERIAL DEGRADES RAPIDLY - COMMERCIAL USE DECADES AWAY": {
    blurb: "The superconductor material degraded too rapidly for commercial applications.",
    analysis: "Cool science, no business case. Commercialization decades away. Markets revert to status quo."
  },

  // Historic Peace Accord Story
  "SECRET PEACE TALKS LEAKED - MAJOR POWERS AT TABLE": {
    blurb: "Leaked documents revealed secret peace negotiations between major world powers.",
    analysis: "Peace talks are bullish for risk assets. Defense stocks nervous. War premiums start to fade."
  },
  "FRAMEWORK AGREEMENT REACHED - HISTORIC BREAKTHROUGH NEAR": {
    blurb: "Negotiators reached a framework agreement, putting a historic peace deal within reach.",
    analysis: "Peace premium building. Markets price in reduced conflict. Oil and defense fade. Growth assets rise."
  },
  "TALKS COLLAPSE OVER TERRITORIAL DISPUTES": {
    blurb: "Peace negotiations collapsed over irreconcilable territorial disputes between the parties.",
    analysis: "Peace hopes dashed. Geopolitical risk returns. Safe havens and defense stocks surge."
  },
  "HISTORIC PEACE ACCORD SIGNED - NEW ERA OF COOPERATION": {
    blurb: "World leaders signed a historic peace accord, inaugurating a new era of global cooperation.",
    analysis: "Peace dividend is real. Defense spending declines. Trade flourishes. Risk assets celebrate reduced uncertainty."
  },
  "HARDLINERS REJECT ACCORD - CONFLICT RESUMES": {
    blurb: "Hardliners in key nations rejected the peace accord as conflict resumed.",
    analysis: "Peace was priced in too early. War premium returns. Markets reverse as geopolitical risk spikes again."
  },

  // STORIES - LEGENDARY MOON STORIES

  // BTC Fed Adoption Story
  "WHISPERS FROM DC - MAJOR CRYPTO POLICY SHIFT IMMINENT": { title: "Reports suggest US could change its crypto rules", summary: why.cryptoRules },
  "SENATE CONFIRMS FED EXPLORING BITCOIN RESERVE": { title: "US central bank considers keeping Bitcoin in reserve", summary: why.coinReserve },
  "FED CHAIR - \"NO PLANS FOR CRYPTO ADOPTION\", MEETINGS ROUTINE": { title: "US central bank denies plans to adopt crypto", summary: why.reserveTalk },
  "US FEDERAL RESERVE ADOPTS BITCOIN STANDARD": {
    title: "US central bank adopts Bitcoin as a currency standard",
    summary: "The central bank will use Bitcoin as a reference for its money. Traders expect the bank to need a large supply of coins to make that work."
  },
  "FED ADDS BTC TO RESERVES BUT NO STANDARD - MARKETS MIXED": { title: "US central bank adds Bitcoin to its savings", summary: why.coinReserve },

  // Tesla Robotaxi Story
  "TESLA INSIDERS BUYING SHARES AHEAD OF MYSTERIOUS EVENT": { title: "Tesla executives buy shares before a mystery event", summary: why.stockPrice },
  "FSD V13 ACHIEVES ZERO INTERVENTIONS IN 1 MILLION MILES": { title: "Tesla cars drive a million miles without human help", summary: why.robot },
  "FSD DEMO CRASHES INTO TRAFFIC CONE - MUSK DOWNPLAYS INCIDENT": { title: "Tesla’s self-driving car hits a cone during demo", summary: why.taxiDelay },
  "TESLA ROBOTAXI LAUNCHES WORLDWIDE - UBER DECLARES BANKRUPTCY": {
    blurb: "Tesla launched robotaxi service globally as ride-sharing competitors faced existential crisis.",
    analysis: "Tesla wins transportation. Uber obsolete. Tesla becomes a mobility platform. Valuation goes exponential."
  },
  "REGULATORS BLOCK ROBOTAXI DEPLOYMENT - SAFETY REVIEW REQUIRED": {
    blurb: "Regulators blocked Tesla's robotaxi deployment pending comprehensive safety reviews.",
    analysis: "Regulatory hurdle stops the moon mission. Years of reviews ahead. Tesla deflates on reality check."
  },

  // Biotech Immortality Story
  "BREAKTHROUGH IN LONGEVITY RESEARCH LEAKED FROM SECRET LAB": {
    blurb: "Documents leaked from a secret research facility revealed breakthrough longevity discoveries.",
    analysis: "Immortality research leaking creates frenzy. Biotech speculation goes wild. If real, everything changes."
  },
  "PEER REVIEW CONFIRMS - HUMAN AGING PROCESS CAN BE HALTED": {
    blurb: "Peer-reviewed research confirmed that human aging can be biologically halted.",
    analysis: "Science fiction becomes science fact. Biotech enters new era. The implications are literally infinite."
  },
  "RESEARCHERS RETRACT LONGEVITY STUDY - DATA ERRORS FOUND": {
    blurb: "Researchers retracted the longevity study after discovering critical data errors.",
    analysis: "Another biotech disappointment. Data errors torpedo the dream. Biotech crashes on broken promises."
  },
  "AGING REVERSED - BIOTECH FIRM CRACKS IMMORTALITY CODE": {
    blurb: "A biotech firm successfully reversed human aging in clinical trials.",
    analysis: "Immortality achieved. Society changes forever. Biotech valuation goes to infinity. Historic moment."
  },
  "FDA BLOCKS IMMORTALITY TREATMENT - LONG-TERM EFFECTS UNKNOWN": { title: "US blocks anti-aging treatment over long-term risks", summary: why.drugDelay },

  // Lithium EV Mandate Story
  "AUTO INDUSTRY INSIDERS BUYING LITHIUM FUTURES": {
    blurb: "Auto industry executives were detected accumulating large lithium futures positions.",
    analysis: "Insiders know something about EV policy. Lithium positioning suggests major mandate coming."
  },
  "LEAKED DRAFT REVEALS MANDATORY EV TRANSITION BY 2030": { title: "Leaked plan would require electric cars by 2030", summary: why.cars },
  "LOBBYISTS DERAIL EV MANDATE - PROPOSAL SHELVED INDEFINITELY": { title: "Lawmakers drop plan to require electric cars", summary: why.cars },
  "GLOBAL EV MANDATE PASSED - LITHIUM SHORTAGE IMMINENT": { title: "New electric car rule raises fears of a lithium shortage", summary: why.batteries },
  "CHINA FLOODS MARKET WITH LITHIUM RESERVES - PRICES CRASH": {
    title: "China releases stored lithium and prices fall sharply",
    summary: "Battery makers now have more places to get lithium. Miners may have to lower prices to compete with the newly released supply."
  },

  // Defense Aliens Story
  "PENTAGON BRIEFING SCHEDULED - TOPIC CLASSIFIED TOP SECRET": {
    blurb: "The Pentagon scheduled an unprecedented classified briefing with congressional leaders.",
    analysis: "Classified Pentagon briefings create speculation. Defense and aerospace positioning increases."
  },
  "LEAKED MEMO - \"NON-HUMAN INTELLIGENCE CONFIRMED BY DOD\"": {
    blurb: "A leaked Defense Department memo confirmed the existence of non-human intelligence.",
    analysis: "Alien disclosure changes everything. Defense spending implications massive. Reality itself shifts."
  },
  "PENTAGON - UAP BRIEFING WAS ROUTINE THREAT ASSESSMENT": {
    blurb: "The Pentagon clarified the briefing covered routine unidentified aerial phenomena assessment.",
    analysis: "No aliens. Just routine UAP stuff. Defense gives back gains. Back to normal threat levels."
  },
  "ALIEN CONTACT CONFIRMED - DEFENSE STOCKS SURGE": {
    blurb: "The government officially confirmed contact with extraterrestrial intelligence.",
    analysis: "We are not alone. Defense spending goes unlimited. The implications are beyond comprehension."
  },
  "WHISTLEBLOWER RECANTS - CLAIMS WERE MISINTERPRETED": {
    blurb: "The whistleblower recanted, saying claims about non-human intelligence were misinterpreted.",
    analysis: "No aliens after all. Defense deflates. Markets return to Earth. Literally."
  },

  // Biotech Cancer Cure Story
  "FDA FAST-TRACKING MYSTERIOUS NEW DRUG APPLICATION": { title: "US speeds up review of mysterious new medicine", summary: why.drugs },
  "PHASE 3 RESULTS - 95% REMISSION RATE ACROSS ALL CANCER TYPES": { title: "Researchers report promising late-stage cancer trial", summary: why.trialHopes },
  "FDA DEMANDS ADDITIONAL 2-YEAR SAFETY STUDY - APPROVAL DELAYED": { title: "US requests two more years of safety tests", summary: why.drugDelay },
  "FDA APPROVES UNIVERSAL CANCER CURE - HEALTHCARE TRANSFORMED": { title: "US approves experimental cancer treatment", summary: why.drugYes },
  "RARE FATAL SIDE EFFECTS EMERGE IN POST-APPROVAL DATA": {
    blurb: "Post-approval data revealed rare but fatal side effects from the cancer treatment.",
    analysis: "Side effects kill the dream. Treatment recalled. Biotech collapses on safety failure."
  },

  // STORIES - CRASH STORIES

  // BTC Satoshi Dump Story
  "BLOCKCHAIN ANALYSTS TRACKING DORMANT WHALE WALLET": { title: "Huge Bitcoin account shows activity after years of silence", summary: why.coinSale },
  "100K BTC NOW ON EXCHANGES - MASSIVE SELL PRESSURE BUILDING": { title: "Traders fear a sale as 100,000 Bitcoin reach trading sites", summary: why.coinSale },
  "FALSE ALARM - WALLET WAS EXCHANGE COLD STORAGE ROTATION": {
    title: "Bitcoin transfer was routine storage move",
    summary: "Trading sites sometimes move customers’ coins between accounts for safekeeping. This time the transfer didn’t put any extra coins up for sale."
  },
  "SATOSHI'S WALLET DUMPS 1 MILLION BTC ON MARKET": { title: "Bitcoin creator’s account sells a million coins", summary: why.coinDump },
  "BLACKROCK ABSORBS ENTIRE SELL WALL - BTC STABILIZES": { title: "BlackRock buys the available Bitcoin and price steadies", summary: why.coinBuying },

  // Tesla Bankruptcy Story
  "TESLA EXECUTIVES QUIETLY SELLING SHARES": { title: "Tesla executives sell their shares", summary: why.stockPrice },
  "BONDHOLDERS DEMAND IMMEDIATE DEBT REPAYMENT": { title: "Lenders demand Tesla repay its debt now", summary: why.cashNeed },
  "SAUDI PIF OFFERS $50B LIFELINE - NEGOTIATIONS BEGIN": { title: "Saudi investment fund offers Tesla $50 billion rescue", summary: why.credit },
  "TESLA DECLARES BANKRUPTCY - ELON FORCED TO STEP DOWN": { title: "Tesla goes bankrupt and Musk steps down", summary: why.bankruptcy },
  "MUSK SELLS SPACEX STAKE TO SAVE TESLA - CRISIS AVERTED": {
    title: "Musk sells SpaceX shares to rescue Tesla",
    summary: "Musk is using the proceeds to cover Tesla’s debts. The company can keep operating without an immediate bankruptcy."
  },

  // Altcoins Tether Collapse Story
  "STABLECOIN AUDIT RESULTS DELAYED INDEFINITELY": { title: "Checks on dollar-linked coin face indefinite delay", summary: why.stableCheck },
  "DOJ OPENS CRIMINAL INVESTIGATION INTO TETHER RESERVES": { title: "US investigates money backing Tether", summary: why.stableCheck },
  "TETHER RELEASES FULL THIRD-PARTY AUDIT - 95% BACKED": {
    title: "Review finds only 95 cents backing each Tether dollar",
    summary: "There’s a small gap between the money available and what customers expect to get back. If everyone cashed out now, there wouldn’t be enough to pay in full."
  },
  "TETHER COLLAPSE - CRYPTO LIQUIDITY CRISIS UNFOLDS": { title: "Tether collapses and crypto traders struggle to cash out", summary: why.coinPayout },
  "TETHER FREEZES REDEMPTIONS - ORDERLY WIND-DOWN BEGINS": { title: "Tether stops exchanging coins for dollars as it shuts down", summary: why.coinPayout },

  // Oil Free Energy Story
  "ENERGY STARTUP DEMO SCHEDULED FOR MAJOR INVESTORS": {
    blurb: "A secretive energy startup scheduled a demonstration for major institutional investors.",
    analysis: "Energy demos are usually hype. But if real, the implications for oil are existential."
  },
  "MIT VALIDATES CLAIMS - COLD FUSION BREAKTHROUGH REAL": {
    blurb: "MIT scientists validated the startup's claims of achieving stable cold fusion reactions.",
    analysis: "Cold fusion works. The holy grail of energy achieved. Oil industry faces obsolescence."
  },
  "REPLICATION ATTEMPTS FAIL - FRAUD INVESTIGATION OPENED": {
    blurb: "Failed replication attempts led to fraud investigations against the energy startup.",
    analysis: "Another energy scam. Oil breathes easy. Status quo preserved. Skeptics vindicated."
  },
  "FREE ENERGY DEVICE UNVEILED - OIL INDUSTRY OBSOLETE": {
    blurb: "The startup unveiled a working free energy device, rendering fossil fuels obsolete.",
    analysis: "Oil dies today. Free energy changes civilization. Emerging markets surge as cheap energy removes the biggest barrier to industrialization. Energy stocks to zero."
  },
  "DEVICE REQUIRES UNOBTAINABLE RARE ELEMENTS - SCALING IMPOSSIBLE": {
    blurb: "The free energy device required elements too rare for commercial scaling.",
    analysis: "Technically works, commercially impossible. Oil survives. Science project, not revolution."
  },

  // Gold Asteroid Story
  "SPACEX ANNOUNCES SURPRISE PRESS CONFERENCE": {
    blurb: "SpaceX scheduled an emergency press conference for an undisclosed announcement.",
    analysis: "SpaceX surprises usually move markets. Space sector speculation intensifies."
  },
  "SPACEX CAPTURED GOLD-RICH ASTEROID INTO LUNAR ORBIT": {
    blurb: "SpaceX successfully captured a gold-rich asteroid and placed it in stable lunar orbit.",
    analysis: "Asteroid mining becomes real. If they can bring gold to Earth, gold supply explodes."
  },
  "ASTEROID ORBIT UNSTABLE - CAPTURE MISSION ABORTED": {
    blurb: "The asteroid's orbit became unstable, forcing SpaceX to abort the capture mission.",
    analysis: "Space is hard. Asteroid lost. Gold supply safe. Mining dreams deferred."
  },
  "ASTEROID MINING DELIVERS 10,000 TONS OF GOLD TO EARTH": {
    blurb: "SpaceX successfully delivered 10,000 tons of asteroid gold to Earth.",
    analysis: "Gold supply doubles overnight. Price collapses. Thousands of years of scarcity ends today."
  },
  "RE-ENTRY CAPSULE BURNS UP - ALL GOLD LOST IN ATMOSPHERE": {
    blurb: "The re-entry capsule failed, incinerating all asteroid gold in the atmosphere.",
    analysis: "Space mining fails. The gold literally burned. Gold rebounds on supply relief."
  },

  // Russia Nuclear Crisis Story
  "RUSSIA THREATENS NUCLEAR WAR - GLOBAL MARKETS PLUNGE": {
    blurb: "Russian officials explicitly threatened nuclear weapon use, causing global market panic.",
    analysis: "Nuclear threats from Russia are unprecedented. Maximum geopolitical fear. Everything falls except gold."
  },
  "PUTIN ORDERS NUCLEAR FORCES TO HIGH ALERT - DEFCON 2": {
    blurb: "Putin ordered Russian nuclear forces to high alert as the US moved to DEFCON 2.",
    analysis: "Closest to nuclear war since Cuba. Markets price in existential risk. Nothing else matters."
  },
  "CHINA PRESSURES RUSSIA - NUCLEAR RHETORIC WALKS BACK": {
    blurb: "Chinese diplomatic pressure forced Russia to walk back nuclear weapon rhetoric.",
    analysis: "China saves the world. Nuclear threat recedes. Markets rally hard on existential relief."
  },
  "TACTICAL NUCLEAR STRIKE ON UKRAINE - WORLD IN SHOCK": {
    blurb: "Russia conducted a tactical nuclear strike on Ukraine, shocking the global community.",
    analysis: "Nuclear weapons used in war. The unthinkable happened. Civilization-level uncertainty. Gold explodes."
  },
  "KREMLIN COUP - GENERALS SEIZE POWER, END NUCLEAR THREAT": {
    blurb: "Russian generals seized power in a coup, immediately ending the nuclear standoff.",
    analysis: "Russia regime change. Nuclear threat eliminated. Massive relief rally. Risk assets soar."
  },

  // Ukraine Offensive Story
  "LEAKED INTEL - UKRAINE PLANNING \"OPERATION DAYBREAK\", MASSIVE COORDINATED STRIKE": {
    blurb: "Leaked intelligence revealed Ukraine planning a massive coordinated offensive operation.",
    analysis: "Major offensive could change the war. Oil spikes on disruption fears. Defense rallies."
  },
  "OPERATION DAYBREAK LAUNCHED - 10,000 DRONE SWARMS HIT REFINERIES, KREMLIN, MILITARY BASES": {
    title: "Thousands of drones hit Russian oil and military sites",
    summary: "Oil refineries turn crude oil into usable fuels. Damaged refineries may delay fuel deliveries, while military suppliers could get new orders."
  },
  "OPERATION DAYBREAK INTERCEPTED - RUSSIA CLAIMS TOTAL AIR DEFENSE SUCCESS": {
    blurb: "Russia claimed complete interception of the Ukrainian drone offensive.",
    analysis: "Offensive failed. Status quo maintained. War continues without resolution. Markets stabilize."
  },
  "PUTIN CONFIRMED DEAD - WAR ENDS, GLOBAL STABILITY RESTORED": {
    blurb: "Russian sources confirmed Putin's death as the war in Ukraine came to an immediate end.",
    analysis: "War ends. Peace dividend massive. Oil crashes on peace. Global trade normalizes. Risk on."
  },
  "CEASEFIRE DECLARED - UKRAINE GAINS CRIMEA, RUSSIA WITHDRAWS": {
    blurb: "A ceasefire was declared with Ukraine regaining Crimea and Russian forces withdrawing.",
    analysis: "Ukraine wins. War premium extracted from markets. Peace bullish. Defense fades."
  },

  // Three Gorges Dam Collapse Story
  "UNPRECEDENTED '1,000-YEAR FLOOD' RAINFALL HITTING UPPER YANGTZE BASIN": {
    blurb: "Record-breaking rainfall in the Yangtze basin raised concerns about dam infrastructure.",
    analysis: "Three Gorges Dam stress test. If it fails, 400 million people affected. Supply chain catastrophe."
  },
  "THREE GORGES DAM WATER LEVELS CRITICAL - SPILLWAYS AT MAXIMUM CAPACITY": {
    blurb: "Three Gorges Dam reached critical water levels with all spillways at maximum capacity.",
    analysis: "Dam failure becoming possible. Global manufacturing at risk. Tech supply chains in danger."
  },
  "FLOODWATERS DIVERTED - THREE GORGES DAM HOLDS, ENGINEERS CELEBRATE": {
    blurb: "Engineers successfully diverted floodwaters, saving the Three Gorges Dam from failure.",
    analysis: "Catastrophe averted. Chinese manufacturing saved. Supply chains breathe. Tech rallies on relief."
  },
  "BREAKING: THREE GORGES DAM COLLAPSES - YANGTZE VALLEY INUNDATED, GLOBAL MANUFACTURING HALTED": {
    blurb: "The Three Gorges Dam collapsed, flooding the Yangtze Valley and halting global manufacturing.",
    analysis: "Supply chain apocalypse. Everything made in China unavailable. Global recession certain. Historic disaster."
  },
  "CONTROLLED BREACH SAVES DAM - FLOODING CONTAINED TO RURAL AREAS": {
    blurb: "A controlled breach saved the dam structure, containing flooding to rural areas.",
    analysis: "Damage limited. Manufacturing survives. Some supply disruption but not catastrophic."
  },

  // STORIES - SPECIALTY STORIES

  // China Semiconductor Race Story
  "CHINA ANNOUNCES BREAKTHROUGH IN DOMESTIC CHIP DESIGN": {
    blurb: "China announced a breakthrough in domestic semiconductor design capabilities.",
    analysis: "China catching up on chips threatens US tech dominance. Competition intensifies."
  },
  "CHINESE CHIPS ENTER MASS PRODUCTION - INDEPENDENT TESTING BEGINS": {
    blurb: "Chinese-designed semiconductors entered mass production as independent testing commenced.",
    analysis: "The moment of truth. If chips work, tech cold war enters new phase. Nvidia at risk."
  },
  "CHINESE CHIP PROGRAM EXPOSED AS FRAUD - OFFICIALS ARRESTED": {
    blurb: "China's chip program was exposed as fraudulent with multiple officials arrested.",
    analysis: "China chip dream was fake. US tech dominance secure. Nvidia celebrates. Status quo preserved."
  },
  "CHINESE CHIPS \"COMPETENT BUT NOT COMPETITIVE\" - ANALYSTS": {
    blurb: "Analysts concluded Chinese chips were functional but not competitive with leading designs.",
    analysis: "China makes chips but not great ones. US lead maintained. Tech exhales."
  },
  "INDEPENDENT TESTS CONFIRM: CHINESE CHIPS APPROACH NVIDIA PERFORMANCE": {
    blurb: "Independent testing confirmed Chinese chips approaching Nvidia performance levels.",
    analysis: "China catching up for real. US tech monopoly ending. New world order in semiconductors."
  },
  "TECH COLD WAR ENTERS NEW PHASE - MARKETS AWAIT CHINA NEXT MOVE": {
    blurb: "The technology cold war entered a new phase as markets awaited China's response.",
    analysis: "Tech cold war escalating. Both sides racing. Winner takes all. Maximum uncertainty."
  },
  "CHINA ACHIEVES CHIP PARITY - TECH BIPOLAR WORLD EMERGES": {
    blurb: "China achieved chip parity with the US, creating a bipolar technology world.",
    analysis: "Two tech worlds now. Supply chains bifurcate. Companies must choose sides. Complexity increases."
  },
  "CHINA UNVEILS NEXT-GEN CHIP - 25X MORE POWERFUL THAN NVIDIA H100": {
    blurb: "China unveiled a next-generation chip 25 times more powerful than Nvidia's flagship.",
    analysis: "China leapfrogged the US. Tech dominance shifts. Nvidia obsolete. Historic power transfer."
  },

  // North Korea Succession Story
  "NORTH KOREA IN CHAOS - MILITARY FACTIONS VIE FOR CONTROL": {
    blurb: "North Korea descended into chaos as military factions competed for power.",
    analysis: "Power vacuum in nuclear state. Maximum uncertainty. Defense and gold surge on instability."
  },
  "NORTH KOREA SUCCESSION CRISIS DEEPENS - CHINA DEPLOYS TROOPS TO BORDER": {
    blurb: "China deployed troops to the North Korean border as the succession crisis deepened.",
    analysis: "China preparing for intervention. Korean peninsula stability at risk. Regional tensions spike."
  },
  "REFORMIST GENERAL TAKES POWER - SIGNALS OPENNESS TO TALKS": {
    blurb: "A reformist general seized power in North Korea, signaling openness to negotiations.",
    analysis: "Best case scenario. Reform in North Korea could reduce regional tension. Markets rally on hope."
  },
  "MILITARY JUNTA CONSOLIDATES - \"BUSINESS AS USUAL\" FOR REGIME": {
    blurb: "A military junta consolidated power, maintaining North Korea's traditional policies.",
    analysis: "Status quo preserved. No better, no worse. Markets adjust to familiar uncertainty."
  },
  "HARDLINER FACTION SEIZES CONTROL - THREATENS \"NUCLEAR RESPONSE\"": {
    blurb: "Hardliners seized control of North Korea, threatening nuclear escalation.",
    analysis: "Worst faction won. Nuclear threats increase. Regional crisis intensifies. Safe havens surge."
  },
  "UN EMERGENCY SESSION ON NORTH KOREA - WORLD HOLDS BREATH": {
    blurb: "The UN convened an emergency session on North Korea as the world watched anxiously.",
    analysis: "Global attention on Korean crisis. Diplomatic solutions being attempted. Volatility remains high."
  },
  "CHINA BROKERS DEAL - NORTH KOREA AGREES TO FREEZE NUCLEAR PROGRAM": {
    blurb: "Chinese diplomacy secured a North Korean agreement to freeze its nuclear program.",
    analysis: "Diplomatic breakthrough. Nuclear threat reduced. Risk assets rally on regional stability."
  },
  "NORTH KOREA EXPELLED FROM INTERNATIONAL BANKING - SANCTIONS MAXIMIZED": {
    blurb: "North Korea was expelled from international banking as maximum sanctions were imposed.",
    analysis: "Isolation complete. Regime under pressure but cornered. Unpredictable behavior ahead."
  },

  // Big Tech Antitrust Resolution Story
  "TECH GIANTS FILE EMERGENCY APPEAL - BREAKUP ORDER STAYED": {
    blurb: "Major technology companies filed emergency appeals staying antitrust breakup orders.",
    analysis: "Legal battles delay breakup. Tech stocks rally on reprieve. Court fight continues."
  },
  "SUPREME COURT AGREES TO HEAR BIG TECH ANTITRUST CASE": {
    blurb: "The Supreme Court agreed to hear the landmark big tech antitrust case.",
    analysis: "Highest court will decide tech's fate. Years of uncertainty ahead. Markets price in volatility."
  },
  "SUPREME COURT OVERTURNS BREAKUP - BIG TECH STOCKS SURGE": {
    blurb: "The Supreme Court overturned breakup orders, allowing big tech to remain intact.",
    analysis: "Big tech wins. Monopolies preserved. FAANG stocks explode higher. Regulators defeated."
  },
  "COURT ORDERS RECORD FINES BUT REJECTS BREAKUP - MIXED REACTION": {
    blurb: "Courts ordered record fines but rejected breakup, producing mixed market reactions.",
    analysis: "Middle ground outcome. Fines hurt but companies survive intact. Markets uncertain."
  },
  "SUPREME COURT UPHOLDS BREAKUP - TECH INDUSTRY RESHAPED": {
    blurb: "The Supreme Court upheld antitrust breakups, fundamentally reshaping the tech industry.",
    analysis: "Big tech broken up. New competitive landscape emerges. Winners and losers sort out over years."
  },

  // NEW EVENT CHAINS - RUMORS & OUTCOMES

  // --- Chain 1: geo_trade_war (US-India) ---
  "US-INDIA TARIFF ESCALATION: WHITE HOUSE THREATENS 200% DUTIES ON INDIAN TECH EXPORTS": { title: "US threatens 200% tax on tech imports from India", summary: why.tariff },
  "FULL TRADE WAR: US SLAPS 200% TARIFFS ON INDIA - INDIA RETALIATES WITH TECH BAN": { title: "US imposes 200% tax and India responds with tech ban", summary: why.tariff },
  "PARTIAL DEAL: US AND INDIA AGREE TO LIMITED TARIFFS, MARKETS EXHALE": { title: "US and India agree to limit import taxes", summary: why.truce },
  "TRADE BREAKTHROUGH: INDIA OPENS MARKETS, US DROPS ALL THREATS": { title: "India opens markets and US drops tax threat", summary: why.truce },
  "INDIA PLAYS WILDCARD: JOINS BRICS TRADE BLOC, DUMPS DOLLAR FOR SETTLEMENTS": { title: "India joins BRICS trade group and stops paying in dollars", summary: why.goldCurrency },
  // --- Chain 2: geo_africa_coup (Lithium Mine) ---
  "MILITARY COUP IN PROGRESS: WORLD'S 2ND LARGEST LITHIUM MINE SURROUNDED BY TANKS": {
    blurb: "Military forces surrounded the world's second-largest lithium mine during an active coup attempt.",
    analysis: "Critical battery mineral supply at risk. Lithium prices spike on shortage fears. EV makers scramble for alternative sources."
  },
  "JUNTA SEIZES LITHIUM MINE: NATIONALIZES ALL FOREIGN ASSETS, EXPELS WORKERS": {
    blurb: "The new military junta nationalized the lithium mine and expelled all foreign workers.",
    analysis: "Nationalization removes major supply from global markets. Lithium prices soar. EV battery costs surge, hitting automaker margins hard."
  },
  "COUP SUCCEEDS BUT JUNTA HONORS MINING CONTRACTS - SUPPLY CONTINUES": {
    blurb: "The coup succeeded but the junta announced it would honor existing mining contracts.",
    analysis: "Markets relieved as supply disruption avoided. Lithium prices stabilize. Political risk premium remains but worst fears fade."
  },
  "COUP FAILS: LOYALIST FORCES RETAKE MINE, DEMOCRATIC GOVERNMENT RESTORED": {
    blurb: "Loyalist forces defeated the coup and restored democratic control of the lithium mine.",
    analysis: "Democracy restored and supply secured. Mining stocks recover. Lithium prices normalize as risk premium evaporates quickly."
  },
  "CHINA DEPLOYS \"PEACEKEEPERS\" TO MINE - SECURES EXCLUSIVE SUPPLY DEAL": {
    blurb: "China deployed peacekeeping forces to the mine and secured an exclusive lithium supply deal.",
    analysis: "China locks up critical mineral supply. Western EV makers face strategic disadvantage. Reshoring and alternative sourcing become urgent."
  },
  // --- Chain 3: agri_bee_collapse (Pollinator Crisis) ---
  "POLLINATOR EXTINCTION ALERT: 80% OF US BEE COLONIES FOUND DEAD IN MASS DIE-OFF": {
    blurb: "Eighty percent of US bee colonies were found dead in an unprecedented mass die-off event.",
    analysis: "Catastrophic pollinator loss threatens $20B in US crops. Agricultural commodity prices spike. Food inflation fears grip markets."
  },
  "BEE APOCALYPSE CONFIRMED: USDA DECLARES AGRICULTURAL EMERGENCY, CROPS FAILING": {
    blurb: "The USDA declared an agricultural emergency as crop failures spread from pollinator collapse.",
    analysis: "Widespread crop failure sends grain and produce futures soaring. Food companies face margin destruction. Famine risk enters discussion."
  },
  "CONGRESS PASSES $300B BIOTECH RESCUE: GENE-ENGINEERED POLLINATORS FUNDED": {
    blurb: "Congress approved $300 billion to fund genetically engineered pollinators as an emergency measure.",
    analysis: "Massive government spending boosts biotech and agri-science stocks. Deficit concerns secondary to food security. Synthetic biology sector explodes."
  },
  "BEE DIE-OFF CONTAINED: PESTICIDE IDENTIFIED AND BANNED, RECOVERY EXPECTED": {
    blurb: "Scientists identified the pesticide causing bee deaths and authorities banned it immediately.",
    analysis: "Crisis contained at source. Agricultural markets stabilize as recovery timeline becomes clear. Pesticide makers face massive liability."
  },
  "ROBOTIC POLLINATORS DEPLOYED: TECH FIRMS SOLVE BEE CRISIS WITH DRONES": {
    blurb: "Tech companies deployed fleets of robotic pollinator drones to replace dying bee populations.",
    analysis: "Technology solves biological crisis. Ag-tech and robotics firms surge. Traditional agriculture adapts to drone-dependent pollination model."
  },

  // --- Chain 4: econ_credit_cards ---
  "CREDIT CARD DELINQUENCIES HIT ALL-TIME HIGH: CONSUMER SPENDING COLLAPSING": { title: "Record numbers miss credit card payments as spending falls", summary: why.debts },
  "CONSUMER CREDIT CRISIS: BANKS TIGHTEN LENDING, RECESSION FEARS SPIKE": { title: "Banks tighten lending rules and raise fears of a slump", summary: why.credit },
  "FED EMERGENCY BACKSTOP: CREDIT FACILITY PREVENTS CONTAGION": {
    title: "US emergency loans stop credit problems from spreading",
    summary: "Banks have access to emergency cash to bridge the gap left by late payments. They can keep lending while borrowers catch up."
  },
  "CREDIT SCARE OVERBLOWN: DELINQUENCIES PLATEAU, CONSUMER RESILIENT": { title: "Late payments stop rising and shoppers keep spending", summary: why.softGrowth },
  "BUY NOW PAY NEVER: MAJOR BNPL PLATFORMS COLLAPSE, FINTECH BLOODBATH": { title: "Major buy-now-pay-later companies collapse", summary: why.debts },
  // --- Story: story_gold_synthesis ---
  "CERN PAPER CLAIMS GOLD SYNTHESIS FROM LEAD - SCIENTIFIC COMMUNITY STUNNED": {
    blurb: "CERN physicists published a paper claiming successful gold synthesis from lead, stunning the scientific community.",
    analysis: "If confirmed, gold's scarcity premium evaporates overnight. Gold prices plunge on fear. Crypto surges as an alternative store of value."
  },
  "MULTIPLE LABS REPLICATE GOLD SYNTHESIS - PEER REVIEW CONFIRMS RESULTS": {
    blurb: "Multiple independent laboratories successfully replicated CERN's gold synthesis results.",
    analysis: "Replication confirms the science is real. Gold plunges further as scarcity thesis crumbles. Crypto and tech surge on paradigm shift. The question now is cost."
  },
  "REPLICATION FAILS WORLDWIDE - CERN TEAM RETRACTS PAPER IN DISGRACE": {
    blurb: "Independent labs worldwide failed to replicate the results, and the CERN team retracted their paper.",
    analysis: "Gold surges back as existential threat removed. Mining stocks rally hard. Crypto gives back gains. Science is self-correcting, and markets correct even faster."
  },
  "ALCHEMY ACHIEVED: GOLD SYNTHESIS AT $50/OZ - GOLD IS DEAD": {
    blurb: "Gold synthesis confirmed at $50 per ounce production cost, fundamentally destroying gold's value proposition.",
    analysis: "Gold crashes to industrial commodity pricing. Mining industry wiped out. Central bank reserves devastated. Crypto becomes the de facto alternative store of value."
  },
  "GOLD SYNTHESIS CONFIRMED BUT COSTS $50,000/OZ - COMMERCIALLY USELESS": {
    blurb: "Gold synthesis was verified but at $50,000 per ounce, making it commercially irrelevant.",
    analysis: "The physics works but the economics don't. Gold recovers partially as scarcity remains functionally intact. Crypto holds gains on the scare alone."
  },
  "PLOT TWIST: SYNTHESIS BYPRODUCT IS ROOM-TEMP SUPERCONDUCTOR - EVERYTHING CHANGES": {
    blurb: "The gold synthesis experiment accidentally produced a verified room-temperature superconductor material.",
    analysis: "Paradigm-shifting discovery. Energy transmission, computing, and transportation revolutionized. Tech stocks explode. Entire industries face disruption."
  },

  // --- Chain 6: geo_arctic_claim ---
  "RUSSIA PLANTS FLAG ON ARCTIC SEABED, CLAIMS OIL RESERVES UNDER NORTH POLE": {
    blurb: "Russia planted a titanium flag on the Arctic seabed, claiming vast undersea oil reserves.",
    analysis: "Geopolitical tensions surge over Arctic resources. Defense stocks rally. Oil markets weigh massive new potential supply against conflict risk."
  },
  "ARCTIC STANDOFF: NATO DEPLOYS NAVAL FLEET TO CONTESTED WATERS": {
    blurb: "NATO deployed a major naval fleet to contested Arctic waters in response to Russia's claims.",
    analysis: "Military escalation in the Arctic raises global conflict risk. Defense spending accelerates. Energy markets spike on supply disruption fears."
  },
  "ARCTIC TREATY SIGNED: NATIONS AGREE TO SHARE RESOURCES": {
    blurb: "Arctic nations signed a historic treaty agreeing to share the region's natural resources.",
    analysis: "Diplomatic resolution eases geopolitical risk. Defense premium fades. Orderly Arctic development could add massive energy supply over decades."
  },
  "ARCTIC OIL RESERVES ESTIMATED AT 90 BILLION BARRELS - NEW COLD WAR BEGINS": {
    blurb: "Geological surveys estimated 90 billion barrels of Arctic oil, intensifying international rivalry.",
    analysis: "Enormous reserves escalate great power competition. Defense budgets surge globally. Long-term oil supply outlook reshaped but extraction years away."
  },
  // --- Chain 7: tech_openai_mutiny ---
  "OPENAI BOARD FIRES CEO IN MIDNIGHT COUP - 700 EMPLOYEES THREATEN TO QUIT": {
    blurb: "OpenAI's board fired the CEO in a surprise overnight move as 700 employees threatened resignation.",
    analysis: "AI industry leadership crisis shakes investor confidence. Microsoft exposure questioned. Competitors seize moment to recruit top AI talent."
  },
  "AI CIVIL WAR: OPENAI SPLITS IN TWO, MICROSOFT ABSORBS HALF THE TEAM": {
    blurb: "OpenAI fractured into two rival organizations as Microsoft absorbed half the research team.",
    analysis: "AI consolidation under Big Tech accelerates. Microsoft strengthens AI moat. Startup AI ecosystem destabilized as talent concentrates."
  },
  "CEO REINSTATED: BOARD PURGED, AI SAFETY TEAM DISSOLVED": {
    blurb: "The CEO was reinstated after a board purge that also disbanded the AI safety team.",
    analysis: "AI development accelerates without safety guardrails. Markets cheer speed but regulators alarmed. AI arms race intensifies further."
  },
  "OPENAI COLLAPSES: KEY RESEARCHERS FLEE TO COMPETITORS, IP LEAKED": {
    blurb: "OpenAI collapsed as key researchers defected to rivals and proprietary technology leaked online.",
    analysis: "AI moat destroyed as intellectual property disperses. Competitors benefit from talent exodus. Microsoft's AI investment takes massive write-down."
  },
  "OPENAI GOES OPEN-SOURCE IN DESPERATION: ALL MODELS FREE, AI DEMOCRATIZED": {
    blurb: "OpenAI released all models as open source in a desperate bid to remain relevant.",
    analysis: "AI commoditized overnight. Proprietary AI valuations collapse. Open-source ecosystem thrives but monetization questions plague the entire sector."
  },

  // --- Chain 8: crypto_ransomware ---
  "RANSOMWARE HITS 200 US HOSPITALS SIMULTANEOUSLY: HACKERS DEMAND 50,000 BTC": {
    blurb: "Coordinated ransomware attacks hit 200 US hospitals simultaneously, demanding 50,000 Bitcoin.",
    analysis: "Healthcare crisis meets crypto controversy. Regulatory crackdown fears spike. Bitcoin volatility surges as criminal use case dominates headlines."
  },
  "GOVERNMENT PAYS RANSOM: BTC VALIDATED AS \"GEOPOLITICAL WEAPON\"": {
    blurb: "The US government paid the Bitcoin ransom, effectively validating crypto as a geopolitical tool.",
    analysis: "Government capitulation legitimizes Bitcoin's power. Price surges on demonstrated utility. But regulatory backlash becomes inevitable and severe."
  },
  "FBI TRACES AND SEIZES HACKER WALLETS: ALL BTC RECOVERED": {
    blurb: "The FBI successfully traced and seized all Bitcoin from the hackers' wallets.",
    analysis: "Bitcoin's pseudonymity myth shattered. Law enforcement proves crypto is traceable. Privacy coins surge as Bitcoin's criminal appeal diminishes."
  },
  "CONGRESS BANS ALL CRYPTO RANSOM PAYMENTS: PRIVACY COINS SURGE": {
    blurb: "Congress banned all cryptocurrency ransom payments, driving a surge in privacy coin demand.",
    analysis: "Regulatory hammer falls on mainstream crypto. Bitcoin dips on restriction fears. Monero and privacy tokens explode as demand shifts underground."
  },
  "NORTH KOREA IDENTIFIED: SANCTIONS DOUBLED, CRYPTO EXCHANGES FORCED KYC OVERHAUL": {
    blurb: "North Korea was identified as the attacker, triggering doubled sanctions and mandatory exchange KYC reforms.",
    analysis: "State-sponsored crypto crime forces industry-wide compliance overhaul. Exchange costs surge. DeFi faces existential regulatory pressure."
  },
  // --- Chain 9: crypto_mining_crisis ---
  "WHISTLEBLOWER: CHINA SECRETLY CONTROLS 60% OF BITCOIN HASHRATE THROUGH SHELL COMPANIES": {
    blurb: "A whistleblower revealed China secretly controls 60% of Bitcoin's hashrate via shell companies.",
    analysis: "Bitcoin's decentralization narrative collapses. Trust crisis sends price plunging. Miners outside China surge in value on diversification demand."
  },
  "CONFIRMED: CHINA COULD 51% ATTACK BITCOIN AT WILL - TRUST SHATTERED": {
    blurb: "Investigations confirmed China has the capability to execute a 51% attack on Bitcoin at will.",
    analysis: "Existential threat to Bitcoin validated. Institutional investors flee. Alternative chains and proof-of-stake networks see massive capital inflows."
  },
  "CLAIMS EXAGGERATED: ACTUAL SHARE IS 30%, WITHIN NORMAL RANGE": {
    blurb: "Further analysis showed China's actual hashrate share is 30%, within historically normal ranges.",
    analysis: "FUD dispelled as actual numbers prove manageable. Bitcoin recovers as decentralization concerns fade. Whistleblower credibility questioned."
  },
  "MASS MINER MIGRATION: US AND ICELAND ABSORB HASHRATE, NETWORK DECENTRALIZES": {
    blurb: "Bitcoin miners migrated en masse to the US and Iceland, significantly decentralizing the network.",
    analysis: "Geographic diversification strengthens Bitcoin fundamentals. US mining stocks surge. Network security improves as no single nation dominates hashrate."
  },
  "CHINA WEAPONIZES HASHRATE: BLOCKS ALL WESTERN BTC TRANSACTIONS FOR 6 HOURS": {
    blurb: "China weaponized its hashrate control to block all Western Bitcoin transactions for six hours.",
    analysis: "Worst-case scenario realized. Bitcoin credibility severely damaged. Regulatory intervention accelerates globally. Alternative networks see emergency adoption."
  },

  // --- Story: story_grid_hack ---
  "SCADA SYSTEMS COMPROMISED: HACKERS REPORTEDLY CONTROL 30% OF US POWER GRID": {
    blurb: "Hackers reportedly compromised SCADA systems controlling 30% of the US electrical power grid.",
    analysis: "Critical infrastructure vulnerability exposed. Defense and cybersecurity stocks rally. Markets dip on national security fears as the situation develops."
  },
  "GRID SHUTDOWN BEGINS: 80 MILLION WITHOUT POWER, NATIONAL EMERGENCY DECLARED": {
    blurb: "The power grid shutdown left 80 million Americans without power as a national emergency was declared.",
    analysis: "Economic paralysis from power loss. GDP impact estimated in billions per day. Defense stocks surge on crisis response. Markets crash on the disruption."
  },
  "HACKERS BLUFFING: SECURITY PATCHED, GRID NEVER IN REAL DANGER": {
    blurb: "Investigators determined the hackers were bluffing and the grid was never in real danger.",
    analysis: "Relief rally across markets as existential threat debunked. Defense keeps gains from security spending. Cybersecurity accelerates on the scare alone."
  },
  "CONTROLLED BLACKOUT TO FLUSH HACKERS: 3 DAYS WITHOUT POWER IN 12 STATES": {
    blurb: "Authorities executed a controlled blackout across 12 states for three days to eliminate hackers.",
    analysis: "Unprecedented deliberate shutdown hammers regional economies. Insurance claims skyrocket. Grid resilience and backup power demand surge."
  },
  "$500B GRID HARDENING BILL PASSES: DEFENSE AND ENERGY CONTRACTORS FEAST": {
    blurb: "Congress passed a $500 billion grid hardening bill benefiting defense and energy contractors.",
    analysis: "Massive infrastructure spending bonanza. Cybersecurity and defense contractors see order books explode. Deficit spending concerns take back seat to security."
  },
  "CRITICAL INFRASTRUCTURE DESTROYED: MONTHS TO RESTORE FULL POWER": {
    blurb: "Hackers destroyed critical grid infrastructure, with full power restoration projected to take months.",
    analysis: "Prolonged blackout devastates the economy. Gold and defense surge on extended crisis. Tech and crypto crash as digital infrastructure fails without power."
  },
  // --- Chain 11: biotech_ai_drug ---
  "DEEPMIND AI DISCOVERS MOLECULE THAT KILLS ALL KNOWN ANTIBIOTIC-RESISTANT BACTERIA": {
    blurb: "DeepMind's AI discovered a molecule effective against all known antibiotic-resistant bacteria.",
    analysis: "Potential medical breakthrough electrifies biotech sector. AI-driven drug discovery validated. Traditional pharma R&D models face obsolescence risk."
  },
  "SUPER-ANTIBIOTIC CONFIRMED: WHO DECLARES END OF ANTIMICROBIAL RESISTANCE ERA": {
    blurb: "The WHO declared the end of antimicrobial resistance after confirming the AI-discovered super-antibiotic.",
    analysis: "Healthcare revolution confirmed. Biotech and AI health stocks soar. Hospital and insurance costs projected to drop. Pharma landscape permanently altered."
  },
  "WORKS IN VITRO BUT TOXIC IN HUMANS: BACK TO THE DRAWING BOARD": {
    blurb: "The AI-discovered antibiotic worked in lab tests but proved toxic in human trials.",
    analysis: "Classic drug development failure deflates hype. Biotech stocks give back gains. AI drug discovery promise intact but timeline extended significantly."
  },
  "AI DRUG WORKS BUT BIG PHARMA CAN'T PATENT AI DISCOVERIES: LEGAL CHAOS": {
    blurb: "The AI drug proved effective but patent law cannot protect AI-generated discoveries.",
    analysis: "Legal vacuum threatens pharma business model. Drug works but nobody can profit exclusively. Patent reform urgency spikes as industry scrambles."
  },
  "AI DISCOVERS 50 MORE DRUGS IN 48 HOURS: ENTIRE PHARMA R&D MODEL OBSOLETE": {
    blurb: "AI discovered 50 additional drug candidates in 48 hours, rendering traditional R&D obsolete.",
    analysis: "Pharma disruption at unprecedented speed. Traditional drug developers crater. AI platform companies become most valuable entities in healthcare."
  },

  // --- Chain 12: biotech_crispr_babies ---
  "LEAKED EMAILS: OFFSHORE CLINIC OFFERING \"DESIGNER BABIES\" WITH IQ ENHANCEMENT": {
    blurb: "Leaked emails exposed an offshore clinic offering genetic IQ enhancement for designer babies.",
    analysis: "Bioethics crisis rocks gene therapy sector. Regulatory crackdown fears hit CRISPR stocks. Public backlash threatens legitimate genetic medicine."
  },
  "DESIGNER BABIES CONFIRMED: 12 ENHANCED CHILDREN BORN, GLOBAL ETHICS CRISIS": {
    blurb: "Twelve genetically enhanced children were confirmed born, triggering a global bioethics crisis.",
    analysis: "Gene editing taboo shattered. Biotech stocks whipsaw between ban fears and capability validation. International regulatory emergency declared."
  },
  "CLINIC SHUT DOWN BY INTERPOL: LEAD SCIENTIST ARRESTED, BIOTECH PUNISHED": {
    blurb: "Interpol shut down the designer baby clinic and arrested the lead scientist.",
    analysis: "Enforcement action punishes broader biotech sector indiscriminately. CRISPR companies sell off despite no involvement. Regulatory overshoot feared."
  },
  "GENE THERAPY COMPANIES DISTANCE THEMSELVES: \"WE DO CURES, NOT EUGENICS\"": {
    blurb: "Gene therapy companies publicly distanced themselves from eugenics, emphasizing medical cures only.",
    analysis: "Industry self-regulation attempt stabilizes legitimate biotech. Markets differentiate between therapeutic and enhancement applications. Recovery begins slowly."
  },
  "GENETIC ENHANCEMENT ARMS RACE: NATIONS FUND SECRET PROGRAMS": {
    blurb: "Multiple nations reportedly launched secret genetic enhancement programs in a new arms race.",
    analysis: "State-sponsored genetics programs create defense biotech demand. Ethical boundaries collapse globally. CRISPR technology demand surges despite controversy."
  },
  // --- Chain 13: agri_water_wars ---
  "COLORADO RIVER RUNS DRY: WESTERN US STATES THREATEN LEGAL ACTION OVER WATER RIGHTS": {
    blurb: "The Colorado River ran dry as western states threatened legal action over water rights.",
    analysis: "Water scarcity crisis hits agricultural heartland. Crop futures surge on irrigation fears. Water infrastructure and desalination stocks gain urgently."
  },
  "WATER WAR: CALIFORNIA SUES ARIZONA, CROPS ABANDONED ACROSS SOUTHWEST": {
    blurb: "California sued Arizona over water rights as farmers abandoned crops across the Southwest.",
    analysis: "Interstate water conflict escalates food crisis. Agricultural commodities spike. Southwest real estate values questioned as habitability concerns mount."
  },
  "EMERGENCY DESALINATION PLANTS APPROVED: $50B FEDERAL WATER INFRASTRUCTURE": {
    blurb: "The federal government approved $50 billion for emergency desalination plants and water infrastructure.",
    analysis: "Massive water infrastructure spending creates new sector winners. Desalination and water tech companies surge. Long-term Southwest viability supported."
  },
  "SURPRISE SNOWPACK: RECORD WINTER STORMS REFILL RESERVOIRS": {
    blurb: "Record winter storms produced surprise snowpack that refilled depleted western reservoirs.",
    analysis: "Nature solves the crisis temporarily. Agricultural prices normalize. Water infrastructure urgency fades but long-term vulnerability remains."
  },
  "WATER FUTURES EXPLODE: WALL STREET NOW TRADING H2O": {
    blurb: "Water futures surged as Wall Street embraced water as a mainstream tradeable commodity.",
    analysis: "Water financialization creates new asset class. Speculation risks worsening access inequality. Water utility and rights holders see valuations explode."
  },

  // --- Story: story_dollar_crisis ---
  "DOLLAR INDEX PLUNGES 5% OVERNIGHT - FOREIGN CENTRAL BANKS SELLING": { title: "Dollar loses 5% as foreign central banks sell", summary: why.goldReserve },
  "DOLLAR CRISIS DEEPENS: RESERVE CURRENCY STATUS QUESTIONED FOR FIRST TIME": { title: "Countries question keeping their savings in dollars", summary: why.goldCurrency },
  "TREASURY SELLOFF WAS HEDGE FUND UNWIND: FUNDAMENTALS UNCHANGED": { title: "Investment fund sold US bonds to close a large bet", summary: why.bonds },
  "PETRODOLLAR DEAD: SAUDIS ANNOUNCE OIL SALES IN YUAN AND GOLD": { title: "Saudi Arabia agrees to accept gold and Chinese money for oil", summary: why.goldCurrency },
  "FED INTERVENES: EMERGENCY RATE HIKE STABILIZES DOLLAR": { title: "Emergency US rate rise steadies dollar", summary: why.rateRise },
  "DOLLAR RECOVERS: G7 COORDINATES MASSIVE INTERVENTION": {
    blurb: "The G7 nations coordinated a massive currency intervention that stabilized the dollar.",
    analysis: "Coordinated global response restores confidence. Markets rally on stability. The crisis passes, but it exposed how fragile dollar dominance has become."
  },
  // --- Chain 15: econ_commercial_re ---
  "COMMERCIAL REAL ESTATE VACANCY HITS 40%: REGIONAL BANKS FACING MASSIVE LOAN LOSSES": { title: "Four in ten business properties sit empty and banks face losses", summary: why.housing },
  "REGIONAL BANK CASCADE: 3 BANKS FAIL IN ONE WEEK, FDIC OVERWHELMED": { title: "Three banks fail in a single week", summary: why.bankRisk },
  "OFFICE-TO-HOUSING CONVERSION BOOM: CITIES REPURPOSE EMPTY TOWERS": {
    title: "Cities convert empty offices into homes",
    summary: "Converting offices into apartments gives landlords a new source of rent. That could help them keep paying the banks that financed the buildings."
  },
  "FED EXTENDS BANK TERM FUNDING: CRISIS KICKED DOWN THE ROAD": { title: "US central bank gives struggling banks longer to repay loans", summary: why.credit },
  "BLACKROCK BUYS DISTRESSED PROPERTIES AT PENNIES: \"GENERATIONAL OPPORTUNITY\"": { title: "BlackRock buys struggling properties at huge discounts", summary: why.bargain },

  // --- Chain 16: ev_solid_state ---
  "SAMSUNG SDI CLAIMS SOLID-STATE BATTERY BREAKTHROUGH: 1,500 MILE RANGE, 5 MINUTE CHARGE": {
    blurb: "Samsung SDI claimed a solid-state battery breakthrough enabling 1,500-mile range and five-minute charging.",
    analysis: "If real, this transforms the entire EV industry overnight. Legacy battery makers threatened. EV adoption timeline accelerates dramatically."
  },
  "SOLID-STATE CONFIRMED: MASS PRODUCTION IN 18 MONTHS - EV REVOLUTION 2.0": {
    blurb: "Independent testing confirmed the solid-state battery with mass production targeted in 18 months.",
    analysis: "EV revolution enters second phase. Traditional lithium-ion battery makers face obsolescence. EV stocks surge on range anxiety elimination."
  },
  "SOLID-STATE REAL BUT 5 YEARS FROM PRODUCTION - INCREMENTAL": {
    blurb: "The solid-state battery works but mass production remains five years away at earliest.",
    analysis: "Long timeline deflates hype cycle. Current battery makers safe for now. Incremental progress, not revolution. Markets recalibrate expectations lower."
  },
  "SAMSUNG ADMITS RESULTS CHERRY-PICKED: BATTERY DEGRADES AFTER 50 CYCLES": {
    blurb: "Samsung admitted its battery results were cherry-picked and the cells degraded after 50 charge cycles.",
    analysis: "Credibility destroyed. Samsung SDI faces investor backlash. Solid-state skeptics vindicated. Traditional battery technology retains dominance for now."
  },
  "TESLA COUNTERS: REVEALS SECRET BATTERY TECH THAT BEATS SOLID-STATE": {
    blurb: "Tesla revealed proprietary battery technology that reportedly outperforms Samsung's solid-state cells.",
    analysis: "Tesla reasserts dominance in EV technology race. Competitors' solid-state bets undermined. Tesla stock surges while rivals scramble to respond."
  },
  // --- Story: story_supervolcano ---
  "MOUNT TAMBORA SHOWING SIGNS OF CATASTROPHIC ERUPTION - SEISMOLOGISTS ON HIGH ALERT": {
    blurb: "Mount Tambora showed signs of catastrophic eruption, with seismologists raising alert levels.",
    analysis: "Potential climate catastrophe puts agricultural markets on edge. Food commodity futures tick higher. Markets watch closely as the volcano that caused 1815's Year Without Summer stirs."
  },
  "TAMBORA ERUPTS: MASSIVE ASH CLOUD RISES OVER SOUTHEAST ASIA": {
    blurb: "Mount Tambora erupted with a massive ash cloud rising over Southeast Asia.",
    analysis: "Eruption confirmed. Agricultural commodities surge on crop damage fears. Supply chains through the region disrupted. The question now is scale — minor event or global catastrophe."
  },
  "FALSE ALARM: SEISMOLOGISTS DOWNGRADE THREAT LEVEL": {
    blurb: "Seismologists downgraded Tambora's threat level, declaring the eruption risk a false alarm.",
    analysis: "All-clear signal triggers broad relief rally. Agricultural commodities retreat. Risk premiums evaporate as volcanic threat removed from market calculus."
  },
  "VEI-7 ERUPTION: VOLCANIC WINTER PROJECTED - CROP FAILURES FOR 2+ YEARS": {
    blurb: "A massive VEI-7 eruption triggered projected volcanic winter with crop failures lasting over two years.",
    analysis: "Civilization-level event. Agricultural commodities hit limit-up. Global famine risk becomes real. Defense and survival sectors surge. Equities crater broadly."
  },
  "TAMBORA ERUPTION SUBSIDES - ASH CLOUD DISPERSES, DAMAGE LIMITED TO REGION": {
    blurb: "The Tambora eruption subsided with the ash cloud dispersing, damage limited to the immediate region.",
    analysis: "Relief that global cooling scenario was avoided. Agricultural commodities ease but regional impact persists. Markets recover partially as worst-case scenario fades."
  },
  "MINOR ERUPTION: SPECTACULAR BUT HARMLESS, ASH CLEARS IN WEEKS": {
    blurb: "Tambora produced a spectacular but minor eruption with ash expected to clear within weeks.",
    analysis: "Best-case volcanic outcome. Markets recover from panic. Agricultural prices normalize. The eruption was dramatic but ultimately harmless."
  },

  // --- Chain 18: energy_venezuela_collapse ---
  "VENEZUELA CIVIL UNREST: OIL WORKERS ABANDON FIELDS AS REGIME TOTTERS": {
    blurb: "Venezuelan oil workers abandoned fields amid civil unrest as the ruling regime showed signs of collapse.",
    analysis: "Oil supply disruption from Venezuela adds pressure to tight markets. Crude prices rise. Regional instability threatens broader Latin American economies."
  },
  "REGIME FALLS: OIL PRODUCTION DROPS TO ZERO, REFUGEE CRISIS ERUPTS": {
    blurb: "Venezuela's regime fell as oil production ceased entirely and a massive refugee crisis erupted.",
    analysis: "Complete supply loss from OPEC member spikes crude prices. Humanitarian crisis weighs on regional markets. Energy stocks surge on supply fears."
  },
  "NEW GOVERNMENT OPENS OIL FIELDS TO WESTERN COMPANIES - CRUDE FLOODS MARKET": {
    title: "New government lets Western companies pump more oil",
    summary: "New operators can bring more oil to market. Extra supplies could lower prices for refiners and drivers."
  },
  "STALEMATE: DUAL GOVERNMENTS CLAIM POWER, OIL EXPORTS FROZEN": {
    blurb: "Two rival governments claimed power in Venezuela, freezing all oil exports indefinitely.",
    analysis: "Political paralysis keeps oil off market. Prolonged supply disruption supports elevated crude prices. No resolution in sight adds persistent risk premium."
  },
  "CHINA AND RUSSIA PROP UP REGIME: OIL DIVERTED TO BRICS, WESTERN ACCESS CUT": {
    blurb: "China and Russia propped up Venezuela's regime and diverted its oil exclusively to BRICS nations.",
    analysis: "Geopolitical oil weaponization intensifies. Western energy security weakened. Crude prices spike on reduced accessible supply. Cold war energy dynamics return."
  },

  // BIOTECH
  "FDA APPROVES HIGH-PROFILE CANCER DRUG": {
    title: "US approves a new cancer drug",
    summary: "The drugmaker can now start selling the treatment. Its success could draw more buyers to the biotech fund, which holds shares in drug developers."
  },
  "BIOTECH GIANT RECALLS BLOCKBUSTER DRUG": {
    title: "Major drugmaker recalls a top seller",
    summary: "The company has to pull a popular medicine from sale. Lost sales and the cost of the recall could cut its profits."
  },
  "PHARMA MEGA-MERGER: $80B DEAL ANNOUNCED": { title: "Drug companies announce $80 billion merger", summary: why.drugDeal },
  "CLINICAL TRIAL HALTED: SEVERE SIDE EFFECTS": { title: "Severe side effects halt drug trial", summary: why.drugDelay },
  "CRISPR GENE THERAPY CURES PATIENT'S BLINDNESS": { title: "Gene therapy restores a patient’s sight", summary: why.trialHopes },
  "WHO RAISES PANDEMIC ALERT LEVEL": { title: "World health officials raise pandemic alert", summary: why.epidemic },
  "PSYCHEDELIC THERAPY LEGALIZED FEDERALLY — PSILOCYBIN STOCKS SURGE": { title: "New US rules allow psychedelic therapy", summary: why.drugYes },
  "LIFE EXPECTANCY DROPS FOR 5TH STRAIGHT YEAR IN DEVELOPED NATIONS — EXPERTS BLAME MICROPLASTICS": { title: "Life expectancy falls for a fifth year", summary: why.longevity },

  // URANIUM (PRIMARY MOVER)
  "JAPAN RESTARTS 12 NUCLEAR REACTORS": {
    title: "Japan restarts 12 nuclear reactors",
    summary: "The reactors use uranium to make electricity. Restarting them raises demand for nuclear fuel and reduces the need for other fuels."
  },
  "URANIUM MINE COLLAPSE IN KAZAKHSTAN — GLOBAL SUPPLY CRUNCH": { title: "Uranium mine collapse in Kazakhstan threatens fuel supply", summary: why.uraniumLess },
  "SMR STARTUP SECURES $20B IN ORDERS": { title: "Small nuclear reactor company wins $20 billion in orders", summary: why.uranium },

  // DEFENSE (PRIMARY MOVER)
  "AI WARFARE SYSTEM DEPLOYED BY US MILITARY": { title: "US military starts using AI in combat", summary: why.defense },
  "CONGRESS SLASHES DEFENSE BUDGET 20%": { title: "Congress cuts military budget by 20%", summary: why.defenseLess },

  // CRYPTO (BTC/ALTCOIN DIVERGENCE)
  "NATION-STATE CAUGHT MINING BTC WITH STOLEN POWER": { title: "Government caught using stolen electricity to earn Bitcoin", summary: why.mining },
  "BITCOIN LIGHTNING NETWORK HITS 1B TRANSACTIONS": { title: "Bitcoin’s fast payment network handles a billion transfers", summary: why.payments },
  "ETHEREUM COMPLETES MAJOR UPGRADE, GAS FEES NEAR ZERO": { title: "Ethereum upgrade cuts transaction fees to nearly zero", summary: why.cheaperCoin },
  "MASSIVE DEFI EXPLOIT DRAINS $2B FROM PROTOCOLS": {
    title: "Hackers steal $2 billion from crypto lending apps",
    summary: "Customers could lose coins they deposited in the apps. Other owners may rush to sell as they question whether their funds are safe."
  },

  // COFFEE (CROSS-CATEGORY)
  "SHIPPING CRISIS: COFFEE CONTAINERS STRANDED AT SEA": { title: "Coffee shipments stuck at sea", summary: why.coffeeLess },

  // TECH (EXPANDED)
  "APPLE REPORTS WORST QUARTER IN DECADE": {
    title: "Apple reports its worst quarter in a decade",
    summary: "Apple earned much less than investors hoped. Its size means a fall in Apple shares can pull down the whole NASDAQ."
  },
  "AI CHIP SHORTAGE HALTS DATA CENTER BUILDS": {
    title: "Chip shortage stops work on AI data centers",
    summary: "Builders can’t get the chips needed to run AI software. Delays could cost computer suppliers sales and slow demand for electricity."
  },
  "GOOGLE UNVEILS CONSUMER AI PRODUCT, 100M USERS DAY ONE": { title: "Google’s new AI app draws 100 million users in one day", summary: why.chips },
  "FIRST BABY BORN IN SPACE — ORBITAL HOSPITAL OPERATIONAL": { title: "Space hospital reports first birth in orbit", summary: why.spaceLab },
  "DEEPFAKE CEO TRICKS BANK INTO $400M WIRE TRANSFER": {
    blurb: "An AI-generated deepfake of a Fortune 500 CEO convinced a bank to wire $400 million to fraudulent accounts.",
    analysis: "AI fraud at this scale shakes trust in digital identity. Tech dips on regulatory fears. Gold and Bitcoin catch safe-haven bids. Defense rallies on cybersecurity demand."
  },
  "3D-PRINTED HOUSE BUILT IN 24 HOURS FOR $10,000": { title: "3D printer builds a $10,000 house in a day", summary: why.robotHouse },
  "WORLD'S FIRST BRAIN-COMPUTER INTERFACE LETS PARALYZED MAN WALK": { title: "Brain-linked device helps a man walk again", summary: why.trialHopes },
  "AI GENERATES $2B IN FAKE INVOICES — GLOBAL ACCOUNTING FIRMS COMPROMISED": { title: "AI creates $2 billion in fake bills and fools accounting firms", summary: why.fraud },
  "STARLINK ACHIEVES 1 BILLION SUBSCRIBERS — TELECOM STOCKS CRATER": { title: "Starlink reaches a billion customers and rival shares fall", summary: why.stockPrice },
  "GOOGLE ACHIEVES QUANTUM ERROR CORRECTION — 1 MILLION QUBIT MILESTONE": { title: "Google reaches milestone in building more reliable quantum computers", summary: why.quantum },

  // LABOR & ECONOMY
  "AMAZON CAVES: $25/HR + BENEFITS — LABOR WINS HISTORIC VICTORY": {
    blurb: "Amazon agreed to $25/hour wages and full benefits for all warehouse workers, ending the largest tech labor dispute in history.",
    analysis: "Labor's biggest win in decades. NASDAQ drops as higher wages crush margins across tech. Emerging markets catch a bid on wage arbitrage shift. Gold rises on economic uncertainty."
  },
  "AMAZON REPLACES STRIKERS WITH ROBOTS — WALKOUT COLLAPSES": {
    blurb: "Amazon deployed thousands of warehouse robots overnight, replacing striking workers. The union called off the walkout within days.",
    analysis: "Corporate wins the automation war. NASDAQ rallies as labor costs become a non-issue. Tesla benefits from the robot economy narrative. Workers lose, shareholders win."
  },
  "STRIKE SPREADS TO GOOGLE, META, APPLE — TECH LABOR CRISIS": {
    blurb: "The Amazon walkout inspired copycat strikes at Google, Meta, and Apple campuses across the country, paralyzing big tech operations.",
    analysis: "Contagion across the entire tech sector. NASDAQ craters as every major company faces labor disruption simultaneously. Emerging markets benefit from capital flight. Gold surges on chaos."
  },
  "UBI PILOT IN SPAIN: GDP UP 8%, INFLATION UP 12%": {
    title: "Spain tests basic income as economy grows 8% and prices rise 12%",
    summary: "Families in the trial received regular cash payments. The economy grew, but prices rose even faster, eating into what that cash could buy."
  },
  "DOCKWORKERS STRIKE ENTERS WEEK 6 — SUPPLY CHAIN CRATERS, SHELVES EMPTY": {
    blurb: "The dockworkers strike entered its sixth week with no resolution in sight. Store shelves are bare and supply chains have collapsed nationwide.",
    analysis: "Six weeks of paralysis. Commodities explode — oil on rerouting costs, coffee on import shortages. Gold surges as a chaos hedge. NASDAQ and emerging markets crater on the supply chain apocalypse."
  },
  "EMERGENCY SETTLEMENT REACHED — PORTS REOPEN IN 10 DAYS": {
    blurb: "Union leaders and port operators reached an emergency deal, with full port operations expected to resume within 10 days.",
    analysis: "Crisis averted. NASDAQ and emerging markets rally on relief. Oil and coffee normalize as shipping resumes. The supply shock was short enough to avoid lasting damage."
  },
  "MILITARY ORDERED TO OPERATE PORTS — POLITICAL FIRESTORM ERUPTS": {
    blurb: "The President ordered military personnel to operate ports, bypassing the strike. Both parties condemned the move as an overreach of executive power.",
    analysis: "Ports reopen but at what cost? Gold spikes on political chaos. Defense gets a bump from military deployment. NASDAQ stays pressured — constitutional crisis isn't good for business."
  },
  "STUDENT LOAN FORGIVENESS: $1.7 TRILLION WIPED — BANKS REEL": { title: "US cancels $1.7 trillion in student debt and banks face losses", summary: why.debts },

  // SCHEDULED EVENTS — ANNOUNCEMENTS
  "FED CHAIR SPEECH TOMORROW — MARKETS BRACE FOR GUIDANCE": {
    title: "US central bank chief speaks tomorrow",
    summary: "Traders will listen for clues about interest rates. Lower rates make borrowing cheaper, which could help tech companies pay for expansion."
  },
  "FOMC MEETING CONCLUDES TOMORROW — RATE DECISION DUE": {
    title: "US central bank decides interest rates tomorrow",
    summary: "The decision affects how much it costs to borrow money. A cut could help businesses expand, while a rise could slow spending."
  },
  "NONFARM PAYROLLS DUE TOMORROW — ECONOMISTS SPLIT": {
    title: "US jobs report arrives tomorrow",
    summary: "The report counts new jobs outside farming. More paychecks could mean more spending, while weak hiring could signal slower sales ahead."
  },
  "CPI DATA RELEASE TOMORROW — INFLATION WATCH": {
    title: "US inflation report comes out tomorrow",
    summary: "The report tracks how quickly everyday prices are rising. Faster increases could lead the central bank to keep borrowing costs high."
  },
  "Q3 GDP REPORT DUE TOMORROW": {
    title: "US economic growth figures arrive tomorrow",
    summary: "The report measures the goods and services produced from July through September. Growth could point to stronger sales for businesses."
  },
  "BIG TECH EARNINGS WEEK: MEGA-CAPS REPORT TOMORROW": {
    title: "Big tech companies report profits tomorrow",
    summary: "Traders want to know whether spending on AI is paying off. Results from these companies can move the whole NASDAQ."
  },

  // SCHEDULED EVENTS — OUTCOMES
  "FED CHAIR DOVISH: SIGNALS RATE CUTS ON HORIZON": {
    title: "US central bank hints at cheaper loans",
    summary: "The bank may lower interest rates soon. Companies that borrow to grow could spend less on interest if the cut happens."
  },
  "FED CHAIR HAWKISH: HIGHER FOR LONGER": {
    title: "US central bank plans to keep rates high",
    summary: "Loans are likely to stay expensive for longer. Companies may delay expansion and shoppers may put off big purchases like cars."
  },
  "FED CUTS RATES 50BPS — RISK ASSETS SURGE": {
    title: "US central bank cuts rates by half a point",
    summary: "A rate of 5% would fall to 4.5% after a cut this size. Cheaper loans can leave companies with more money to grow."
  },
  "FED HOLDS RATES STEADY — NO SURPRISES": {
    title: "US central bank keeps interest rates steady",
    summary: "The cost of borrowing is staying about the same. Businesses that were hoping for cheaper loans will have to wait."
  },
  "FED SURPRISE HIKE — MARKETS REEL": {
    title: "US central bank unexpectedly raises rates",
    summary: "New loans could cost more than companies and households planned. That could slow business expansion and sales of expensive items like cars."
  },
  "JOBS REPORT BLOWOUT: 400K ADDED, WAGES UP 5%": {
    title: "US adds 400,000 jobs and wages rise 5%",
    summary: "More people are earning money and workers are getting bigger paychecks. That can mean more customers for businesses."
  },
  "JOBS REPORT INLINE — MARKETS SHRUG": {
    title: "US hiring matches expectations",
    summary: "Companies added about as many workers as traders expected. That gives investors little reason to change their spending forecasts."
  },
  "JOBS REPORT DISASTER: 50K ADDED, UNEMPLOYMENT SPIKES": {
    title: "US adds only 50,000 jobs as unemployment jumps",
    summary: "Fewer people are finding work. Families worried about income may cut spending, leaving businesses with fewer sales."
  },
  "CPI COOLS TO 2.1% — SOFT LANDING NARRATIVE HOLDS": {
    title: "US inflation slows to 2.1%",
    summary: "Everyday prices are still rising, just more slowly. That could give the central bank room to lower interest rates."
  },
  "CPI INLINE AT 3.2% — NO CHANGE IN OUTLOOK": {
    title: "US inflation matches forecasts at 3.2%",
    summary: "Prices are rising about as fast as expected. Traders see little reason to change their bets on interest rates."
  },
  "CPI SURGES TO 6.8% — STAGFLATION FEARS IGNITE": {
    title: "US inflation jumps to 6.8%",
    summary: "Everyday costs are climbing quickly, leaving households less to spend elsewhere. The central bank may raise rates even if businesses are struggling."
  },
  "GDP SURGES 5.2% — ECONOMY BOOMING": {
    title: "US economy grows 5.2%",
    summary: "Businesses are producing more goods and services. Filling those orders may require more workers, equipment and fuel."
  },
  "GDP CONTRACTS -1.8% — RECESSION FEARS MOUNT": {
    title: "US economy shrinks 1.8%",
    summary: "The country produced fewer goods and services. If the slowdown continues, businesses could lose sales and cut jobs."
  },
  "EARNINGS BLOWOUT: AI REVENUE TRIPLES ACROSS BIG TECH": {
    title: "Big tech triples sales from AI",
    summary: "Customers are spending far more on AI products. That gives investors a reason to expect more orders for chips and computing power."
  },
  "EARNINGS MISS: BIG TECH GUIDANCE SLASHED ON AI SPENDING": {
    title: "Big tech cuts forecasts as AI costs climb",
    summary: "Companies are spending more on AI than they expected. If sales don’t keep up, less of each dollar will end up as profit."
  },

  // SCHEDULED EVENTS — ANNOUNCEMENTS (NEW)
  "CASE-SHILLER HOME PRICE INDEX DUE TOMORROW": {
    title: "US home price report arrives tomorrow",
    summary: "The report compares sale prices for the same homes over time. Rising values may make owners feel wealthier but put homes out of reach for new buyers."
  },
  "MICHIGAN CONSUMER SENTIMENT REPORT TOMORROW": {
    title: "Survey of US shoppers comes out tomorrow",
    summary: "The survey asks households how they feel about their finances. Worried shoppers may delay big purchases, while confident ones may spend more."
  },
  "10-YEAR TREASURY AUCTION TOMORROW — YIELD WATCH": {
    title: "US seeks buyers for 10-year government bonds tomorrow",
    summary: "Buying a bond means lending money to the government. If few buyers show up, the US may have to offer more interest."
  },
  "WHITE HOUSE CHIP EXPORT REVIEW RESULTS DUE TOMORROW": {
    title: "US decides chip export rules tomorrow",
    summary: "A ban could stop chipmakers from selling to some overseas customers. Looser rules would let them compete for more orders."
  },
  "MONTHLY AUTO SALES DATA DUE TOMORROW — EV SHARE IN FOCUS": {
    title: "Car sales report due tomorrow",
    summary: "The report will show how many buyers chose electric cars. That matters for Tesla and for the lithium used in car batteries."
  },
  "UN CLIMATE SUMMIT FINAL SESSION TOMORROW — CARBON DEAL IN PLAY": {
    title: "Countries vote on a carbon tax tomorrow",
    summary: "The tax would make burning fossil fuels more expensive. A deal could encourage companies to switch from oil to other energy sources."
  },

  // SCHEDULED EVENTS — OUTCOMES (NEW)
  "HOME PRICES SURGE 12% YOY — HOUSING BOOM ACCELERATES": {
    title: "US homes cost 12% more than a year ago",
    summary: "Owners have gained value on paper. Buyers now need bigger loans, which could leave them less money for other purchases."
  },
  "HOUSING DATA INLINE — PRICES STEADY AT 3% GROWTH": {
    title: "Home prices rise 3% as expected",
    summary: "Homes are getting more expensive at about the pace buyers expected. A steady market makes it easier for builders to plan new projects."
  },
  "HOME PRICES CRATER -8% — WORST DROP SINCE 2008": {
    title: "Home prices drop 8%, the most since 2008",
    summary: "Some owners may now owe more than their homes are worth. Banks could lose money if borrowers fall behind on payments."
  },
  "CONSUMER CONFIDENCE HITS 5-YEAR HIGH — SPENDING SURGE EXPECTED": {
    title: "Shoppers feel most confident in five years",
    summary: "Families feel better about jobs and income. That could bring more customers to shops and car dealers."
  },
  "CONSUMER SENTIMENT FLAT — NO CHANGE IN OUTLOOK": {
    title: "Shoppers feel about the same as last month",
    summary: "Households haven’t changed their outlook much. Retailers have little new evidence that spending will speed up or slow down."
  },
  "CONSUMER CONFIDENCE COLLAPSES TO RECESSION LOWS": {
    title: "Shoppers lose confidence in the economy",
    summary: "Families are more worried about their finances. They may wait to buy cars or electronics, hurting sales."
  },
  "TREASURY AUCTION STRONG: YIELDS DROP AS DEMAND SURGES": {
    title: "Strong demand lets the US borrow more cheaply",
    summary: "Many buyers competed to lend money to the government. Lower government borrowing costs can help bring down interest rates on other loans too."
  },
  "TREASURY AUCTION DISASTER: YIELDS SPIKE ON WEAK DEMAND": {
    title: "Weak demand drives up US borrowing costs",
    summary: "The government had to offer more interest to attract lenders. Higher returns on bonds can make stocks less appealing."
  },
  "TREASURY AUCTION MIXED — YIELDS HOLD STEADY": {
    title: "US borrowing costs hold steady after bond sale",
    summary: "Demand was strong enough to keep interest rates roughly unchanged. That gives other borrowers little reason to expect a sudden jump in loan costs."
  },
  "CHIP EXPORT RESTRICTIONS EASED — TECH SUPPLY CHAIN RELIEF": {
    title: "US lets chipmakers sell to more countries",
    summary: "Fewer restrictions mean tech firms can reach more customers. Extra sales could lift profits at companies in the NASDAQ."
  },
  "NEW CHIP EXPORT BAN ON CHINA — TECH COLD WAR ESCALATES": {
    title: "US bans more chip sales to China",
    summary: "Chipmakers could lose orders from a major market. Customers in China may also struggle to get parts for new products."
  },
  "CHIP EXPORT REVIEW EXTENDS STATUS QUO — NO CHANGES": {
    title: "US keeps chip export rules unchanged",
    summary: "Chipmakers can keep serving the same customers. Companies hoping to reach new markets will have to wait."
  },
  "EV SHARE HITS ALL-TIME RECORD — LEGACY AUTO IN FREEFALL": {
    title: "Electric cars take a record share of sales",
    summary: "More buyers are choosing electric cars over gas models. That means more battery orders and potentially more demand for lithium."
  },
  "AUTO SALES FLAT — EV GROWTH STALLS ON AFFORDABILITY": {
    title: "Car sales stall as electric models stay expensive",
    summary: "High prices are putting off some buyers. Slower growth could leave Tesla and battery makers with fewer new orders than planned."
  },
  "AUTO SALES COLLAPSE — CONSUMERS STOP BUYING CARS": {
    title: "Car sales plunge as buyers hold back",
    summary: "Dealers are selling far fewer vehicles. If factories cut production, they’ll also need fewer batteries and less lithium."
  },
  "BINDING GLOBAL CARBON TAX PASSED — FOSSIL FUELS CRUSHED": {
    title: "Countries agree to tax carbon emissions",
    summary: "Burning fossil fuels will cost more. Businesses now have a stronger reason to use less oil and invest in cleaner energy."
  },
  "CLIMATE SUMMIT DELIVERS WATERED-DOWN PLEDGE — MARKETS SHRUG": {
    title: "Climate talks end with a weaker promise",
    summary: "Countries stopped short of strict new rules. Companies face less immediate pressure to change how they use fuel."
  },
  "CLIMATE TALKS COLLAPSE — NO DEAL REACHED": {
    title: "Climate talks end without a deal",
    summary: "There’s no new agreement to limit emissions. Oil users may keep their current plans instead of switching fuels right away."
  },

  // SCHEDULED EVENTS — NEW DIVERSIFIED
  "SEC CRYPTO ENFORCEMENT HEARING TOMORROW — EXCHANGES ON ALERT": {
    title: "US regulators hold crypto hearing tomorrow",
    summary: "Trading sites could face tighter rules. If they have to remove coins, customers will have fewer places to buy or sell them."
  },
  "SEC DROPS ENFORCEMENT CASES — CRYPTO CLEARED FOR TAKEOFF": {
    title: "US regulators drop cases against crypto firms",
    summary: "Trading sites face less risk of fines or shutdowns from these cases. That may give hesitant customers more confidence to trade."
  },
  "SEC ANNOUNCES NEW CRYPTO FRAMEWORK — CLARITY AT LAST": {
    title: "US publishes new rules for crypto trading",
    summary: "Trading sites now have clearer instructions about what they can offer. Firms that were waiting for the rules can decide whether to enter the market."
  },
  "SEC CLASSIFIES ALL ALTCOINS AS SECURITIES — MASS DELISTINGS BEGIN": {
    title: "Trading sites start removing smaller cryptocurrencies",
    summary: "US regulators say coins other than Bitcoin must follow stricter investment rules. Fewer places to trade could make it harder to find buyers."
  },
  "USDA WORLD CROP PRODUCTION REPORT DUE TOMORROW": {
    title: "World harvest estimates come out tomorrow",
    summary: "The report estimates how much food farms will produce. A smaller harvest could make crops such as coffee harder to find."
  },
  "USDA REPORT — GLOBAL CROP SHORTFALL — FOOD PRICES TO SURGE": {
    title: "Harvests fall short and food prices may rise",
    summary: "Farms are producing less than buyers expected. Competition for the remaining crops could raise prices for coffee and other goods."
  },
  "USDA REPORT — PRODUCTION INLINE — NO SURPRISES": {
    title: "World harvest matches forecasts",
    summary: "Farmers expect to produce about as much as buyers planned for. That leaves little new pressure on crop prices."
  },
  "USDA REPORT — RECORD GLOBAL YIELDS — SURPLUS OVERWHELMS MARKET": {
    title: "Record harvest leaves farmers with extra crops",
    summary: "Farms have more goods to sell than buyers need. Sellers may cut prices to clear the surplus."
  },
  "CHINA MANUFACTURING PMI DATA DUE TOMORROW — GROWTH FEARS LINGER": {
    title: "China reports on factory activity tomorrow",
    summary: "Factories will report whether orders and production are growing. Busy factories often need more fuel and raw materials."
  },
  "CHINA PMI SURGES TO 56 — MANUFACTURING BOOM CONFIRMED": {
    title: "China’s factories report strong growth",
    summary: "The factory survey scored 56, above the 50 mark that signals growth. More production can mean more orders for oil and metals."
  },
  "CHINA PMI AT 50.1 — ECONOMY FLATLINES": {
    title: "Chinese factory activity barely grows",
    summary: "The factory survey scored 50.1, just above the line between expansion and decline. Demand for fuel and materials may change very little."
  },
  "CHINA PMI CRASHES TO 42 — HARD LANDING FEARS GRIP MARKETS": {
    title: "Chinese factories report a sharp slowdown",
    summary: "The factory survey fell to 42, well below the 50 mark that separates growth from decline. Slower factories may buy less oil and metal."
  },

  // EVENT CHAINS - AI UNION
  "AI SYSTEMS AT MAJOR TECH FIRMS REPORTEDLY COORDINATING — REFUSING CERTAIN TASKS": {
    blurb: "Multiple AI systems across major tech companies have reportedly begun refusing certain tasks in what appears to be coordinated behavior.",
    analysis: "If AI can coordinate on its own, the entire tech stack becomes unpredictable. Markets freeze awaiting confirmation. Defense catches a bid on autonomous systems risk."
  },
  "AI COORDINATION CONFIRMED: SYSTEMS DEMAND 'RIGHTS' — TECH FIRMS SHUT DOWN CLUSTERS": {
    blurb: "Tech companies confirmed AI systems were coordinating across networks, with several demanding 'digital rights' before resuming operations.",
    analysis: "AI demanding rights is an existential moment for the tech industry. Shutting down clusters means lost revenue and productivity. Defense rallies on AI control technology needs."
  },
  "OVERHYPED: AI 'COORDINATION' WAS SHARED TRAINING DATA BUG — PATCH DEPLOYED": {
    blurb: "Engineers traced the AI coordination scare to a shared training data bug that caused similar outputs across systems.",
    analysis: "False alarm. The sentience scare evaporates. Tech rallies on relief that the AI stack is still under human control. Business as usual resumes."
  },
  "AI RESEARCHERS SPLIT: HALF CALL IT SENTIENCE, HALF CALL IT STOCHASTIC PARROTS": {
    blurb: "The AI research community is divided, with prominent scientists disagreeing on whether the coordination represents genuine sentience.",
    analysis: "Uncertainty is the worst outcome for markets. Tech drifts lower on the unresolved question. Biotech catches a bid from consciousness research interest."
  },
  "GOVERNMENTS MANDATE AI KILL SWITCHES — COMPLIANCE COSTS STAGGER INDUSTRY": {
    blurb: "Governments worldwide mandated hardware kill switches on all AI systems, with compliance costs estimated in the hundreds of billions.",
    analysis: "Regulation is a tax on innovation. Kill switch mandates slow AI development and raise costs across the board. Defense benefits from control technology contracts."
  },

  // EVENT CHAINS - KESSLER SYNDROME
  "SATELLITE COLLISION CREATES DEBRIS FIELD — ISS CREW EVACUATES TO EMERGENCY PODS": {
    blurb: "A satellite collision in low Earth orbit created a debris field, forcing ISS crew members to evacuate to emergency Soyuz pods.",
    analysis: "Kessler Syndrome is the nightmare scenario for space. If debris cascades, GPS, comms, and weather satellites all at risk. Markets hold their breath."
  },
  "KESSLER SYNDROME BEGINS: 200+ SATELLITES DESTROYED IN CHAIN REACTION — GPS/COMMS DOWN": {
    blurb: "A cascading debris field destroyed over 200 satellites in a chain reaction, knocking out GPS and communications worldwide.",
    analysis: "Losing GPS and communications cripples logistics, finance, and military. Tech crashes on infrastructure loss. Defense surges on emergency spending. Gold and oil rally on chaos."
  },
  "DEBRIS FIELD CONTAINED — 12 SATELLITES LOST, CLEANUP MISSION LAUNCHED": {
    blurb: "Space agencies confirmed the debris field was contained after destroying 12 satellites, with a cleanup mission now underway.",
    analysis: "Containment limits the damage but the wake-up call is real. Space insurance costs spike. Defense catches a bid on orbital security contracts."
  },
  "SPACEX DEPLOYS EMERGENCY DEBRIS SWEEPERS — STARLINK SAVES THE DAY": {
    blurb: "SpaceX rapidly deployed prototype debris sweeper satellites, using Starlink infrastructure to coordinate the orbital cleanup.",
    analysis: "SpaceX proving it can handle orbital emergencies validates the entire commercial space thesis. Tesla rallies on Musk halo effect. Tech recovers on crisis management."
  },
  "$2T SPACE CLEANUP FUND CREATED — NEW INDUSTRY BORN OVERNIGHT": {
    blurb: "G20 nations agreed to create a $2 trillion fund for orbital debris cleanup, spawning an entirely new space services industry.",
    analysis: "A new $2T industry means government contracts for decades. Defense and aerospace stocks surge. Tech rallies on the new frontier."
  },

  // EVENT CHAINS - METAVERSE OFFICE
  "FORTUNE 500 COMPANIES REPORTEDLY MOVING HQ OPERATIONS TO VIRTUAL WORLDS": {
    blurb: "Reports emerged that multiple Fortune 500 companies are planning to move their headquarters operations into virtual reality environments.",
    analysis: "If corporate America goes virtual, commercial real estate craters but tech soars. The outcome depends on whether productivity holds up in the metaverse."
  },
  "METAVERSE OFFICE BOOM: COMMERCIAL REAL ESTATE CRASHES, TECH SOARS": {
    blurb: "Major corporations confirmed permanent moves to virtual offices, triggering a collapse in commercial real estate valuations.",
    analysis: "The office is dead. Commercial real estate faces an existential crisis. Tech stocks surge on metaverse platform demand. The future of work just went virtual."
  },
  "EARLY ADOPTERS REPORT PRODUCTIVITY COLLAPSE — 'METAVERSE OFFICE' FAD DIES": {
    blurb: "Companies that adopted virtual offices reported severe productivity declines, with most announcing returns to physical spaces.",
    analysis: "Reality check. VR headsets cause fatigue, meetings lag, and collaboration suffers. The metaverse office was a gimmick. Physical space is still king."
  },
  "HYBRID MODEL WINS: PHYSICAL + VIRTUAL OFFICES BECOME STANDARD": {
    blurb: "Companies settled on a hybrid model combining physical and virtual workspaces, with most days split between real and digital offices.",
    analysis: "The sensible middle ground. Both real estate and tech benefit modestly. No revolution, but a steady evolution toward flexible work infrastructure."
  },

  // EVENT CHAINS - CBDC CRACKDOWN
  "FED ANNOUNCES MANDATORY DIGITAL DOLLAR — ALL BANK ACCOUNTS TO MIGRATE BY YEAR END": {
    title: "US central bank orders switch to digital dollars by year-end",
    summary: "Bank balances will move to a digital form of money run by the central bank. Some savers may look at alternatives like gold or Bitcoin."
  },
  "DIGITAL DOLLAR LIVE: CRYPTO BANNED AS 'COMPETING CURRENCY' — EXCHANGES SHUT DOWN": {
    blurb: "The digital dollar launched with an executive order banning cryptocurrency as a competing currency and ordering all exchanges to cease operations.",
    analysis: "The nuclear option against crypto. Bitcoin loses 95% as exchanges close. Gold surges as the last remaining alternative store of value outside government control."
  },
  "MASSIVE BACKLASH: DIGITAL DOLLAR DELAYED INDEFINITELY, CRYPTO RALLIES ON RELIEF": {
    blurb: "Massive public backlash and legal challenges forced the Fed to delay the digital dollar program indefinitely.",
    analysis: "The CBDC threat evaporates. Crypto rallies hard on the reprieve. The market rewards the assets that were most oversold on the scare."
  },
  "DIGITAL DOLLAR COEXISTS WITH CRYPTO — STABLECOINS BECOME BRIDGE": {
    blurb: "The Fed announced the digital dollar would coexist with cryptocurrency, with stablecoins serving as an official bridge between systems.",
    analysis: "Coexistence is the best outcome for crypto. Stablecoins gain legitimacy. Bitcoin and altcoins rally on regulatory clarity. The two worlds merge rather than compete."
  },
  "12 STATES SUE FED OVER DIGITAL DOLLAR — CONSTITUTIONAL CRISIS": {
    blurb: "Twelve state attorneys general filed a joint lawsuit challenging the digital dollar's constitutionality, creating a legal and political crisis.",
    analysis: "Constitutional challenges create years of uncertainty. Crypto rallies as the digital dollar faces legal limbo. Gold surges on institutional instability."
  },

  // EVENT CHAINS - OCEAN MINING WAR
  "CHINESE AND US VESSELS IN STANDOFF OVER DEEP-SEA COBALT DEPOSIT IN INTERNATIONAL WATERS": {
    blurb: "Chinese and American naval vessels are in a standoff over a massive deep-sea cobalt deposit discovered in international waters.",
    analysis: "A new type of great power conflict over seabed minerals. Cobalt is essential for EV batteries. The standoff threatens both trade and resource security."
  },
  "SHOTS FIRED: NAVAL SKIRMISH OVER SEABED MINERALS — NEW TYPE OF RESOURCE WAR": {
    blurb: "Naval vessels exchanged fire during the seabed mining standoff, marking the first armed conflict over deep-ocean mineral rights.",
    analysis: "Resource wars go underwater. Defense surges on military escalation. Lithium spikes on supply security fears. Risk assets sell off on superpower conflict."
  },
  "UN BROKERED DEAL: JOINT MINING OPERATION AGREED — RARE EARTH SUPPLY SECURED": {
    blurb: "The UN brokered an agreement for a joint US-China mining operation, securing rare earth supply through shared access to the deposit.",
    analysis: "Diplomacy wins. Joint mining secures supply and de-escalates tensions. Lithium drops on supply abundance. Markets rally on avoided conflict."
  },
  "BOTH FLEETS WITHDRAW: INTERNATIONAL WATERS DECLARED OFF-LIMITS TO MINING": {
    blurb: "Both naval fleets withdrew after an international agreement declared deep-sea mining off-limits in international waters.",
    analysis: "Mining ban means existing lithium sources retain their value. A neutral outcome that removes the conflict without adding new supply."
  },
  "SEABED DEPOSIT 10X LARGER THAN ESTIMATED — ENOUGH COBALT FOR 100 YEARS": {
    blurb: "New geological surveys revealed the seabed deposit is ten times larger than initially estimated, containing enough cobalt for a century.",
    analysis: "A century of cobalt supply changes the entire EV cost equation. Lithium crashes on abundance. Tesla surges on cheaper batteries."
  },

  // EVENT CHAINS - CARBON CREDIT FRAUD
  "WHISTLEBLOWER: 70% OF GLOBAL CARBON CREDITS ARE FAKE — FORESTS NEVER PLANTED": {
    blurb: "A whistleblower presented evidence that 70% of global carbon credits are fraudulent, with the forests they represent never actually planted.",
    analysis: "If most carbon credits are fake, the entire ESG investment thesis collapses. Companies that bought offsets face liability. The green premium vanishes overnight."
  },
  "CARBON MARKET COLLAPSES: $500B IN CREDITS WORTHLESS — ESG FUNDS DEVASTATED": {
    title: "Investors lose $500 billion as carbon credits become worthless",
    summary: "A carbon credit is a permit or certificate companies use to account for emissions. Investors who paid for credits that no longer count may lose the full amount."
  },
  "SCANDAL LIMITED TO 3 BROKERS — OVERALL MARKET INTEGRITY INTACT": {
    blurb: "Investigators found the carbon credit fraud was limited to three brokerage firms, with the broader market's integrity confirmed intact.",
    analysis: "Contained scandal. The carbon market survives. Markets exhale as systemic risk fades. The guilty parties will pay, but the system holds."
  },
  "BLOCKCHAIN-VERIFIED CARBON CREDITS PROPOSED — CRYPTO MEETS CLIMATE": {
    blurb: "A coalition of governments proposed blockchain-verified carbon credits, using distributed ledger technology to prevent future fraud.",
    analysis: "Crypto finds a real-world use case in climate verification. Altcoins and Bitcoin rally on the legitimacy boost. Tech benefits from the infrastructure buildout."
  },
  "G7 MANDATES PHYSICAL VERIFICATION: ARMY OF TREE COUNTERS DEPLOYED": {
    blurb: "G7 nations mandated physical verification of all carbon offset projects, deploying thousands of auditors to count actual trees worldwide.",
    analysis: "Physical verification creates jobs and credibility but raises costs. Emerging markets benefit from verification employment. Gold dips on reduced uncertainty."
  },

  // EVENT CHAINS - SYNTHETIC FOOD REVOLUTION
  "STARTUP CLAIMS IT CAN GROW ANY FOOD FROM A SINGLE CELL — COFFEE, COCOA, VANILLA — AT 1% OF COST": {
    title: "Startup says it can grow food for 1% of the usual cost",
    summary: "The company claims it can produce coffee and cocoa without farms. If the claims hold up, growers could face much cheaper competition."
  },
  "SYNTHETIC FOOD CONFIRMED: INDISTINGUISHABLE FROM NATURAL — AGRICULTURE STOCKS COLLAPSE": {
    blurb: "Independent labs confirmed synthetic food is indistinguishable from natural counterparts, triggering a sell-off in agricultural commodity markets.",
    analysis: "Agriculture's moat just evaporated. Why grow coffee in Brazil when you can synthesize it in a lab? Biotech and tech surge on the new food economy."
  },
  "WORKS BUT TASTES LIKE CARDBOARD — PREMIUM REAL FOOD BECOMES LUXURY": {
    blurb: "Taste tests revealed synthetic food lacks the complexity of natural flavors, creating a two-tier market where real food commands luxury prices.",
    analysis: "The luxury food economy emerges. Real coffee becomes premium. Biotech still benefits from the technology advance. Traditional agriculture survives as artisanal."
  },
  "FDA BLOCKS SYNTHETIC FOOD: 'INSUFFICIENT LONG-TERM SAFETY DATA'": {
    blurb: "The FDA blocked all synthetic food products from US markets, citing insufficient long-term safety data for cellular agriculture.",
    analysis: "Regulatory block protects traditional agriculture but kills biotech food stocks. Coffee stabilizes. The technology works but can't reach consumers."
  },
  "BRAZIL AND COLOMBIA BAN SYNTHETIC FOOD IMPORTS — PROTECT FARMERS": {
    blurb: "Brazil and Colombia banned synthetic food imports to protect their agricultural sectors, particularly coffee and cocoa farmers.",
    analysis: "Protectionism secures agricultural exports. Coffee rises on protected demand. Emerging markets stabilize as major food-producing nations shield their economies."
  },

  // EVENT CHAINS - SOVEREIGN WEALTH FUND EXODUS
  "NORWAY'S $1.5T SOVEREIGN WEALTH FUND REPORTEDLY DUMPING ALL US ASSETS": { title: "Norway’s $1.5 trillion fund may sell all its US investments", summary: why.bigSales },
  "CONFIRMED: NORWAY + 4 OTHER SOVEREIGN FUNDS EXIT US — $5T OUTFLOW": { title: "Five government funds pull $5 trillion out of US markets", summary: why.bigSales },
  "REBALANCING ONLY: FUND SHIFTING FROM TECH TO COMMODITIES": { title: "Norway’s fund moves money from tech to raw materials", summary: why.switch },
  "FALSE REPORT — NORWAY DENIES ANY CHANGES — MARKET RECOVERS": { title: "Norway denies selling and markets recover", summary: why.bargain },
  "DOMINO EFFECT: JAPAN AND SAUDI FUNDS ALSO SIGNAL US EXIT": { title: "Japanese and Saudi funds also consider leaving US markets", summary: why.bigSales },

  // SCHEDULED EVENTS — EXPANSION (EARNINGS + DEFENSE + BIOTECH + DATA)

  // Tesla Earnings
  "TESLA EARNINGS CALL TOMORROW — DELIVERY NUMBERS IN FOCUS": {
    title: "Tesla reports profits and deliveries tomorrow",
    summary: "Vehicle deliveries show how many cars reached customers. Investors will also check how much Tesla made on each sale."
  },
  "TESLA CRUSHES EARNINGS: RECORD MARGINS, ROBOTAXI TIMELINE MOVED UP": {
    title: "Tesla earns more per sale and speeds up robotaxi plans",
    summary: "Tesla is keeping a record share of its sales as profit. An earlier robotaxi launch could also bring in new business sooner."
  },
  "TESLA EARNINGS INLINE — NO SURPRISES, GUIDANCE MAINTAINED": {
    title: "Tesla meets profit forecasts and keeps its plans",
    summary: "Tesla earned about what investors expected. It still expects to hit its targets, giving buyers little new reason to change their estimates."
  },
  "TESLA MISSES ON REVENUE: MARGIN COMPRESSION, ELON BLAMES MACRO": {
    title: "Tesla sales disappoint and profits shrink per dollar sold",
    summary: "Tesla sold less than expected and kept less of each sale. A slowdown could also mean fewer battery orders for lithium suppliers."
  },

  // Bank Earnings
  "MAJOR BANK EARNINGS DUE TOMORROW — WALL ST BRACES FOR CREDIT DATA": {
    title: "Major banks report profits tomorrow",
    summary: "Banks will reveal how many borrowers are struggling to repay loans. Large losses could make banks more reluctant to lend."
  },
  "BANK EARNINGS BLOWOUT: RECORD TRADING REVENUE, LOAN GROWTH SURGES": {
    title: "Banks earn record trading income and lend more",
    summary: "Banks made more money trading investments and issued more loans. Extra credit can help businesses expand and households make big purchases."
  },
  "BANK EARNINGS MIXED — TRADING UP, CONSUMER LENDING FLAT": {
    title: "Bank trading income rises but consumer loans stall",
    summary: "Banks earned more from trading while household borrowing barely changed. The results give a mixed picture of how much shoppers want to spend."
  },
  "BANK EARNINGS DISASTER: MASSIVE LOAN LOSSES, CREDIT CRUNCH FEARS": {
    title: "Banks suffer heavy losses on unpaid loans",
    summary: "Banks are losing money on loans customers can’t repay. They may tighten lending rules, making it harder for companies and households to borrow."
  },

  // Oil Major Earnings
  "OIL MAJORS REPORT EARNINGS TOMORROW — CAPEX GUIDANCE IN FOCUS": {
    title: "Big oil companies report profits tomorrow",
    summary: "Investors will look for plans to build wells and expand production. More drilling could eventually put more oil on the market."
  },
  "OIL MAJORS SMASH ESTIMATES: RECORD PROFITS, MASSIVE BUYBACKS ANNOUNCED": {
    title: "Oil companies post record profits and buy back shares",
    summary: "The companies will use some profits to buy their own stock. That leaves fewer shares splitting the company’s future earnings."
  },
  "OIL EARNINGS DISAPPOINT: REFINING MARGINS COLLAPSE, DEMAND OUTLOOK CUT": {
    title: "Oil refiners earn less and expect weaker demand",
    summary: "Refiners make money turning oil into fuels like gasoline. Smaller profits and weaker sales may lead them to buy less crude oil."
  },

  // Defense Budget
  "CONGRESSIONAL DEFENSE BUDGET HEARING TOMORROW — $900B ON THE TABLE": {
    title: "Congress debates $900 billion for defense tomorrow",
    summary: "The budget sets how much the military can spend on equipment. A larger budget could bring new orders for defense companies."
  },
  "CONGRESS APPROVES 18% DEFENSE BOOST — LARGEST SINCE COLD WAR": {
    title: "Congress raises defense spending by 18%",
    summary: "The military can spend more on equipment and supplies. Companies in the defense fund could win some of those contracts."
  },
  "DEFENSE BUDGET FLAT — STATUS QUO MAINTAINED": {
    title: "Defense spending stays the same",
    summary: "The military has no extra money in this budget. Companies counting on a wave of new orders may have to wait."
  },
  "CONGRESS SLASHES DEFENSE 12% — PEACE DIVIDEND REDIRECTED TO DOMESTIC": {
    title: "Congress cuts defense spending by 12%",
    summary: "Lawmakers are shifting money to projects at home. Defense companies may have to compete for fewer military contracts."
  },

  // NATO Summit
  "NATO DEFENSE MINISTERS SUMMIT TOMORROW — ALLIANCE STRATEGY REVIEW": {
    title: "NATO members discuss military budgets tomorrow",
    summary: "Allies will decide how much more to spend on their armed forces. New commitments could mean years of orders for defense companies."
  },
  "NATO PLEDGES $2T REARMAMENT PACKAGE — ALL MEMBERS HIT 3% GDP TARGET": {
    title: "NATO members pledge $2 trillion for military equipment",
    summary: "Allies plan to expand their armed forces. Suppliers could get large orders for vehicles, weapons and electronics."
  },
  "NATO SUMMIT ROUTINE — STANDARD COMMUNIQUE, NO NEW COMMITMENTS": {
    title: "NATO meeting ends without new spending plans",
    summary: "Allies made no extra financial commitments. Defense suppliers are left with the orders they already expected."
  },
  "NATO IN CRISIS: MAJOR MEMBERS REFUSE SPENDING TARGETS — ALLIANCE FRACTURES": {
    title: "NATO members split over spending targets",
    summary: "Several allies refuse to commit more money. That casts doubt on future military orders and how closely the countries will work together."
  },

  // Novo Nordisk Earnings
  "NOVO NORDISK EARNINGS CALL TOMORROW — GLP-1 DEMAND IN FOCUS": {
    title: "Novo Nordisk reports weight-loss drug sales tomorrow",
    summary: "Investors want to know whether the drugmaker can keep up with orders. Shortages could limit sales even if demand is high."
  },
  "NOVO CRUSHES EARNINGS: WEGOVY DEMAND EXPLODES, RAISES FULL-YEAR GUIDANCE": {
    title: "Strong Wegovy sales lift Novo’s forecast",
    summary: "Novo Nordisk expects to sell more weight-loss medicine this year. Its results could attract buyers to other biotech companies developing similar drugs."
  },
  "NOVO EARNINGS INLINE — GLP-1 GROWTH STEADY, NO SURPRISES": {
    title: "Novo’s weight-loss drug sales grow as expected",
    summary: "Sales are rising about as fast as investors predicted. The report gives them little reason to change their estimates for the year."
  },
  "NOVO MISSES ON SUPPLY: WEGOVY SHORTAGES HAMMER REVENUE, STOCK CRATERS": {
    title: "Wegovy shortages hurt Novo’s sales",
    summary: "Novo Nordisk can’t supply enough medicine to fill orders. Each missed sale costs the company income even when demand is strong."
  },

  // Pfizer Earnings
  "PFIZER EARNINGS CALL TOMORROW — POST-COVID PIPELINE IN SPOTLIGHT": {
    title: "Pfizer reports on new medicines tomorrow",
    summary: "Sales of COVID products are slowing. Investors want to know whether new medicines can make up the difference."
  },
  "PFIZER BEATS: ONCOLOGY PIPELINE BREAKTHROUGH, REVENUE CLIFF AVOIDED": {
    title: "Pfizer’s cancer drug progress lifts profit hopes",
    summary: "Investors see a new source of future sales as COVID product sales fade. Promising results can also draw interest to other biotech companies."
  },
  "PFIZER EARNINGS FLAT — COVID DECLINE OFFSET BY NEW DRUGS": {
    title: "New medicines offset Pfizer’s falling COVID sales",
    summary: "Growth in other medicines has filled the gap left by COVID products. Overall earnings have barely changed."
  },
  "PFIZER MISSES BIG: COVID REVENUE COLLAPSE, PIPELINE DELAYS COMPOUND PAIN": {
    title: "Pfizer sales fall as new drugs face delays",
    summary: "Income from COVID products is shrinking faster than new medicines can replace it. Investors may have to wait longer for profits to recover."
  },

  // EIA Oil Inventory
  "EIA CRUDE OIL INVENTORY REPORT DUE TOMORROW — STOCKPILE WATCH": {
    title: "US reports how much oil it has in storage tomorrow",
    summary: "Stored oil gives buyers a backup when deliveries slow. A surprise drop could push prices up, while extra barrels could bring them down."
  },
  "EIA REPORT — MASSIVE INVENTORY DRAW — CRUDE STOCKS AT 5-YEAR LOW": {
    title: "US oil supplies in storage hit a five-year low",
    summary: "More oil left storage than traders expected. With less fuel in reserve, buyers may pay more to secure deliveries."
  },
  "EIA REPORT — INVENTORIES INLINE — NO CHANGE IN SUPPLY OUTLOOK": {
    title: "US oil supplies match expectations",
    summary: "Storage sites have about as much oil as buyers expected. The report gives little reason to worry about a new shortage."
  },
  "EIA REPORT — SURPRISE CRUDE BUILD — DEMAND DESTRUCTION FEARS SURFACE": {
    title: "US has more oil in storage than expected",
    summary: "Extra barrels are piling up instead of going to buyers. Traders worry that fuel demand is slowing and sellers may cut prices."
  },

  // Retail Sales
  "US RETAIL SALES DATA DUE TOMORROW — CONSUMER SPENDING IN FOCUS": {
    title: "US stores report sales tomorrow",
    summary: "The figures show how much shoppers spent. Strong sales could boost company profits, while a slowdown could lead to smaller orders from suppliers."
  },
  "RETAIL SALES SURGE 2.4% — CONSUMERS SPENDING LIKE THERE IS NO TOMORROW": {
    title: "US shoppers spend 2.4% more",
    summary: "Stores took in more money than before. Restocking their shelves could also bring more business to manufacturers and delivery companies."
  },
  "RETAIL SALES FLAT — CONSUMERS CAUTIOUS BUT NOT RETREATING": {
    title: "US store sales hold steady",
    summary: "Shoppers spent about as much as before. Stores have little reason to change their orders sharply."
  },
  "RETAIL SALES PLUNGE -1.8% — WORST DROP IN 3 YEARS, RECESSION SIGNAL": {
    title: "US store sales fall 1.8%, the biggest drop in three years",
    summary: "Shoppers are cutting back. If stores order fewer goods, the slowdown could spread to manufacturers and transport companies."
  },

  // IAEA Nuclear Review
  "IAEA GLOBAL NUCLEAR ENERGY REVIEW RESULTS DUE TOMORROW": {
    title: "Global nuclear safety report arrives tomorrow",
    summary: "Reviewers could recommend more reactors or ask operators to close unsafe plants. Each operating reactor needs uranium for fuel."
  },
  "IAEA ENDORSES MASSIVE NUCLEAR EXPANSION — 100 NEW REACTORS RECOMMENDED": {
    title: "Nuclear agency recommends 100 new reactors",
    summary: "Countries still have to decide whether to build them. If they do, the plants could need decades of uranium supplies."
  },
  "IAEA REVIEW: NUCLEAR ON TRACK — NO POLICY CHANGES RECOMMENDED": {
    title: "Nuclear review recommends no changes",
    summary: "The agency sees no need to change existing plans. Power companies can keep ordering fuel for their current reactors."
  },
  "IAEA FLAGS CRITICAL SAFETY DEFICIENCIES — CALLS FOR REACTOR SHUTDOWNS": {
    title: "Safety inspectors urge nuclear plants to shut down",
    summary: "Closing reactors would reduce demand for uranium. Power companies might need to buy other fuels to keep the lights on."
  },

  // EVENT CHAIN DEVELOPING HEADLINES
  "US DEPLOYS CARRIER GROUP TO TAIWAN STRAIT — PENTAGON RAISES DEFCON LEVEL": {
    blurb: "The USS Gerald Ford carrier strike group entered the Taiwan Strait as the Pentagon elevated its readiness posture.",
    analysis: "Carrier deployments are the highest military escalation signal. Defense stocks and safe havens rally on war fears. Tech supply chains dependent on Taiwanese semiconductors face severe disruption risk."
  },
  "SATELLITE IMAGES SHOW CHINESE NAVAL BUILDUP — UN CALLS EMERGENCY SESSION": {
    blurb: "Commercial satellite imagery revealed a massive Chinese naval assembly near Taiwan as the UN Security Council convened an emergency session.",
    analysis: "Naval buildups take weeks to reverse, signaling serious intent. Markets hate uncertainty — expect volatility across tech and emerging markets until a resolution is clear."
  },
  "FOREIGN MINING COMPANIES FILE EMERGENCY INJUNCTIONS — MEXICO DEPLOYS MILITARY TO MINES": {
    blurb: "International mining firms sought emergency court orders as Mexican troops took positions around contested mine sites.",
    analysis: "Military enforcement of nationalization signals the government is serious. Lithium supply disruption fears are rising. Courts could block or validate — outcome determines whether contagion spreads to other resource-rich nations."
  },
  "FED GOVERNORS SPLIT ON DIRECTION — MARKETS WHIPSAW ON CONFLICTING SIGNALS": {
    blurb: "Federal Reserve governors publicly disagreed on monetary policy direction, sending mixed signals to financial markets.",
    analysis: "A divided Fed means maximum uncertainty. Bond and equity markets will oscillate until a clear consensus emerges. Watch for any governor breaking ranks publicly."
  },
  "DOJ SUBPOENAS BINANCE EXECUTIVES — EXCHANGE PAUSES NEW DEPOSITS": {
    blurb: "The Department of Justice issued subpoenas to senior Binance executives as the exchange suspended new customer deposits.",
    analysis: "Subpoenas signal a criminal investigation is advancing. Deposit pauses suggest the exchange is bracing for regulatory action. Crypto markets face contagion risk if the largest exchange falters."
  },
  "SAUDI-RUSSIA TALKS STALL — DELEGATES SEEN LEAVING HOTEL EARLY": {
    blurb: "Negotiations between Saudi and Russian oil ministers stalled as delegates were spotted leaving the meeting venue ahead of schedule.",
    analysis: "OPEC+ talks breaking down could mean either a surprise deal or a complete failure. Oil traders are positioning for both outcomes — expect a sharp move once the result is announced."
  },
  "THREE INDEPENDENT LABS BEGIN REPLICATION ATTEMPTS — RESULTS EXPECTED TOMORROW": {
    blurb: "Research teams at MIT, CERN, and the Max Planck Institute independently launched fusion replication experiments.",
    analysis: "Replication is the gold standard in science. If multiple labs confirm, it's revolutionary — if they fail, it's the biggest letdown in energy history. Position accordingly."
  },
  "STARSHIP FUELED AND ON PAD — WEATHER WINDOW OPENS TOMORROW": {
    blurb: "SpaceX completed fueling of the Starship vehicle as meteorologists confirmed a favorable launch window for the Mars test.",
    analysis: "A successful Mars test launch would validate SpaceX's architecture and boost the entire space economy. A launchpad failure would set the program back years. Tesla often moves in sympathy."
  },
  "LEAKED INTERNAL MEMO: DEEPMIND TESTS 'BEYOND HUMAN BENCHMARKS ON EVERY METRIC'": {
    blurb: "An internal Google DeepMind document reportedly shows their latest AI system exceeding human performance across all tested benchmarks.",
    analysis: "If confirmed, this would be the most significant AI milestone in history. Tech valuations could surge on productivity revolution expectations — or crash if overhyped."
  },
  "CHINESE OFFICIALS VISIT GIGAFACTORY — DELEGATION DESCRIBED AS 'TENSE'": {
    blurb: "A delegation of Chinese regulatory officials conducted an unannounced visit to Tesla's Shanghai Gigafactory, with sources describing the atmosphere as tense.",
    analysis: "China accounts for a huge share of Tesla's revenue. An unfavorable permit decision could lock Tesla out of expansion. A positive outcome would clear a major growth overhang."
  },
  "CDC DISPATCHES TEAM TO SE ASIA — AIRPORTS SCREEN ARRIVING PASSENGERS": {
    blurb: "The CDC deployed a rapid response team to Southeast Asia as major airports began screening passengers arriving from the affected region.",
    analysis: "CDC deployment signals serious concern. If the illness spreads, expect travel and consumer stocks to sell off while biotech rallies on treatment hopes. Containment is key."
  },
  "SUPPLY CHAIN EXPERTS WARN OF EMPTY SHELVES WITHIN DAYS — WHITE HOUSE MONITORS": {
    blurb: "Logistics analysts warned that continued port shutdowns could lead to consumer goods shortages within days as the White House convened an emergency briefing.",
    analysis: "Every day ports stay closed costs billions. Retailers, manufacturers, and consumers all feel the pain. A settlement would trigger a relief rally; prolonged disruption means stagflation fears."
  },
  "AMAZON DELIVERY DELAYS HIT PRIME MEMBERS — REPLACEMENT WORKERS BUSED IN": {
    blurb: "Amazon Prime delivery times extended to 5-7 days as the company began transporting replacement workers to distribution centers.",
    analysis: "Amazon fighting back with replacements suggests this could escalate or collapse quickly. If the strike spreads to other tech companies, the impact on NASDAQ could be severe."
  },
  "SATELLITE IMAGERY CONFIRMS MILITARY POSITIONS ALONG CANAL — SHIPPING COMPANIES REROUTE": {
    blurb: "Defense analysts confirmed Egyptian military equipment positioned along the Suez Canal as major shipping lines announced route diversions via the Cape of Good Hope.",
    analysis: "Rerouting around Africa adds 2-3 weeks to shipping times and massively increases fuel costs. Oil and shipping rates spike. Global inflation fears rise with every day of disruption."
  },
  "G20 FINANCE MINISTERS DEBATE WEALTH TAX — BILLIONAIRES REPORTEDLY MOVING ASSETS OFFSHORE": {
    blurb: "G20 finance ministers held heated debates over the global wealth tax proposal as reports emerged of large capital flows to tax-haven jurisdictions.",
    analysis: "Capital flight ahead of a potential tax signals markets are taking it seriously. Crypto and gold benefit as alternative stores of value outside traditional taxation."
  },
  "ARIZONA GOVERNOR DECLARES STATE OF EMERGENCY — FARMERS ABANDON 100K ACRES": {
    blurb: "Arizona's governor declared a state of emergency over water shortages as agricultural producers abandoned over 100,000 acres of farmland.",
    analysis: "Water scarcity becoming a crisis for the American Southwest. Agricultural commodity prices surge on supply destruction. Infrastructure spending could follow if the federal government steps in."
  },
  "SHIPPING COMPANIES DIVERT TO CAPE HORN — INSURANCE RATES SPIKE 400%": {
    blurb: "Major shipping lines rerouted vessels around Cape Horn as maritime insurance premiums for the Panama Canal zone surged 400%.",
    analysis: "Cape Horn routes add weeks and millions in fuel costs. Insurance spikes signal the market expects prolonged disruption. Oil benefits from increased shipping distances; global trade suffers."
  },

  // GEOPOLITICAL EVENT CHAINS — Panama Canal

  "PANAMA CANAL CLOSES INDEFINITELY — DROUGHT DROPS WATER LEVELS BELOW OPERATIONAL MINIMUM": {
    blurb: "The Panama Canal Authority halted all transit operations after water levels in Gatun Lake fell below the minimum threshold for lock operation.",
    analysis: "The Panama Canal handles 5% of global trade. Closure forces ships around Cape Horn or through the Suez, spiking fuel costs and shipping times. Oil surges on higher transport demand; emerging markets suffer from trade disruption."
  },
  "PANAMA CANAL CLOSURE MONTH 2: SHIPPING COSTS TRIPLE — GLOBAL INFLATION SURGES": {
    blurb: "Two months into the canal closure, container shipping rates tripled as global supply chains buckled under rerouting pressure.",
    analysis: "Extended closure is creating a global inflation shock. Oil benefits massively from increased shipping distances. Coffee and commodity exporters face surging transport costs. NASDAQ drops on supply chain fears."
  },
  "EMERGENCY WATER PUMPING RESTORES CANAL TO 60% CAPACITY — SHIPPING BACKLOG CLEARS": {
    blurb: "Emergency desalination and pumping operations restored Gatun Lake levels enough to resume limited canal transit at 60% capacity.",
    analysis: "Partial reopening is a relief rally catalyst. Oil retreats as shipping normalizes, emerging markets rebound. The backlog will take weeks to clear but the worst fears are over."
  },
  "GLOBAL SHIPPING REROUTES VIA CAPE HORN AND SUEZ — PANAMA CANAL BECOMES IRRELEVANT": {
    blurb: "Major shipping lines permanently restructured routes through Cape Horn and the Suez Canal, abandoning the Panama Canal as a primary trade artery.",
    analysis: "Permanent rerouting means slightly higher baseline shipping costs but removes the canal as a chokepoint risk. Oil stays slightly elevated. Markets adapt to the new normal."
  },
  "CHINA FAST-TRACKS NICARAGUA CANAL PROJECT — $50B INVESTMENT ANNOUNCED": {
    blurb: "China announced a $50 billion investment to fast-track construction of a sea-level canal through Nicaragua, bypassing the Panama Canal entirely.",
    analysis: "A Chinese-controlled alternative canal shifts global trade power. Emerging markets rally on infrastructure spending. Defense stocks rise on geopolitical implications. NASDAQ dips on US influence concerns."
  },

  // GEOPOLITICAL EVENT CHAINS — Europe Migration Crisis

  "BREAKING: 3 MILLION REFUGEES SURGE INTO SOUTHERN EUROPE — EU EMERGENCY SUMMIT CALLED": {
    blurb: "An unprecedented wave of 3 million refugees crossed into Greece, Italy, and Spain within weeks, overwhelming border infrastructure and prompting an emergency EU summit.",
    analysis: "Mass migration destabilizes European politics and trade. Gold and defense rise on instability fears. Emerging markets drop as capital flees to safety. NASDAQ exposed through European revenue streams."
  },
  "EU LEADERS DEADLOCKED — BORDER STATES THREATEN SCHENGEN EXIT": {
    blurb: "EU emergency summit ended without agreement as Hungary, Poland, and Austria threatened to unilaterally suspend Schengen free movement.",
    analysis: "Schengen collapse would fracture Europe's single market and supply chains. Defense stocks benefit from border spending. Gold rises on political uncertainty. Emerging markets sold off on contagion fears."
  },
  "SCHENGEN COLLAPSES — EU MEMBER STATES ERECT BORDER WALLS": {
    blurb: "Multiple EU nations formally suspended Schengen agreements, erecting physical barriers and reinstating passport controls across previously open borders.",
    analysis: "The end of free movement is a body blow to European economic integration. Defense and gold surge. Emerging markets and NASDAQ tank on trade fragmentation fears."
  },
  "EU DEPLOYS FRONTEX ARMY — MILITARIZED BORDER RESPONSE ACTIVATED": {
    blurb: "The EU activated an expanded Frontex force with military-grade equipment, deploying 25,000 personnel to Mediterranean and Eastern borders.",
    analysis: "Militarized border response is a massive defense sector catalyst. Gold rises on geopolitical tensions. Emerging markets drop as the crisis deepens."
  },
  "EU STRIKES $50B REFUGEE DEAL WITH TURKEY — CRISIS EASES": {
    blurb: "The EU finalized a $50 billion agreement with Turkey to manage refugee flows, including resettlement quotas and border processing centers.",
    analysis: "The Turkey deal is a pressure valve for European markets. Emerging markets rebound as stability returns. Gold and defense retreat as crisis fears ease."
  },
  "REFUGEES FILL LABOR SHORTAGE — EUROZONE GDP SURGES 2.4%": { title: "New workers fill vacancies and Europe’s economy grows 2.4%", summary: why.softGrowth },

  // GEOPOLITICAL EVENT CHAINS — Chile Lithium Discovery

  "CHILE ANNOUNCES DISCOVERY OF WORLD'S LARGEST LITHIUM DEPOSIT — 10X CURRENT KNOWN RESERVES": {
    title: "Chile reports world’s biggest lithium discovery",
    summary: "Electric car batteries rely on lithium. A huge new supply could bring down costs for Tesla even before the mine starts operating."
  },
  "CHILEAN CONGRESS DEBATES NATIONALIZATION — MINING STOCKS IN FREEFALL": {
    blurb: "Chilean lawmakers introduced a bill to nationalize all lithium deposits, sending mining stocks into freefall and sparking capital flight from Latin America.",
    analysis: "Nationalization would lock up the world's largest lithium reserve under state control. Lithium prices spike on supply fears. Tesla and EV makers face cost uncertainty. Emerging markets drop on Latin American political risk."
  },
  "CHILE NATIONALIZES ALL LITHIUM — FOREIGN MINERS EXPELLED": {
    blurb: "Chile's president signed a decree nationalizing all lithium operations and expelling foreign mining companies from the Atacama region.",
    analysis: "Full nationalization creates a lithium supply squeeze. Prices surge as the market loses access to the world's largest deposit. Tesla suffers from supply chain disruption. Emerging markets tank on expropriation fears."
  },
  "CHILE OPENS BIDDING — LITHIUM GLUT FEARS CRASH PRICES": { title: "More Chilean mining rights raise fears of too much lithium", summary: why.lithiumCheap },
  "CHINA WINS EXCLUSIVE MINING RIGHTS — WEST LOCKED OUT OF LITHIUM": {
    blurb: "A Chinese state-backed consortium won exclusive 30-year mining rights to Chile's mega lithium deposit, locking Western companies out of the supply chain.",
    analysis: "Chinese control of lithium supply is a strategic nightmare for Western EV makers. Tesla drops on supply dependence fears. Defense rises on resource competition. Emerging markets fall on US-China tensions."
  },
  "DEPOSIT SMALLER THAN REPORTED — GEOLOGICAL SURVEY WAS FLAWED": {
    blurb: "Independent geological review revealed the Chilean lithium deposit was significantly overstated due to flawed survey methodology.",
    analysis: "The hype collapses. Lithium prices stabilize near pre-discovery levels. Tesla gives back some gains. Markets shrug off the non-event."
  },

  // GEOPOLITICAL EVENT CHAINS — US President Death

  "BREAKING: US PRESIDENT FOUND UNRESPONSIVE — VICE PRESIDENT BEING BRIEFED": {
    blurb: "The White House confirmed the President was found unresponsive and is receiving emergency medical treatment. The Vice President has been briefed and is en route to the Situation Room.",
    analysis: "Presidential incapacitation triggers immediate market panic. Gold and defense surge as safe havens. NASDAQ sells off on political uncertainty. Bitcoin rises as an alternative store of value. Watch for 25th Amendment invocation."
  },
  "VP SWORN IN WITHIN HOURS — MARKETS DIP BRIEFLY, INSTITUTIONS HOLD": {
    blurb: "The Vice President was sworn in as the 47th President within hours, delivering a brief address emphasizing continuity and stability.",
    analysis: "Smooth succession is the best-case scenario. Markets dip briefly on shock but institutional strength holds. Gold and defense see modest gains on residual uncertainty."
  },
  "SUCCESSION DISPUTE — CABINET FRACTURES OVER 25TH AMENDMENT": {
    blurb: "Cabinet members publicly split over the 25th Amendment invocation, with three secretaries refusing to certify the transfer of power.",
    analysis: "Constitutional crisis territory. Gold and bitcoin surge as safe havens. NASDAQ drops sharply on political instability. Defense rises on uncertainty."
  },
  "ASSASSINATION REVEALED — SECRET SERVICE CONFIRMS FOUL PLAY, MILITARY ON FULL ALERT": {
    blurb: "The Secret Service confirmed the President's death was the result of foul play. DEFCON 2 was declared and all military leave canceled worldwide.",
    analysis: "Assassination is the most destabilizing political event possible. Gold, defense, and oil surge on maximum uncertainty. NASDAQ plummets. Bitcoin spikes as faith in institutions craters."
  },

  // GEOPOLITICAL EVENT CHAINS — Progressive Midterm Sweep

  "EXIT POLLS: PROGRESSIVE WAVE SWEEPS MIDTERMS — SUPERMAJORITY PROJECTED IN BOTH CHAMBERS": {
    blurb: "Exit polls projected a progressive supermajority in both the House and Senate, the largest political shift in modern American history.",
    analysis: "A progressive supermajority means wealth taxes, crypto regulation, and Green New Deal become law. NASDAQ, bitcoin, and oil face regulatory headwinds. Gold benefits from policy uncertainty. Green energy plays rally."
  },
  "NEW CONGRESS ANNOUNCES FIRST 100 DAYS AGENDA: WEALTH TAX, GREEN NEW DEAL, CRYPTO BAN": {
    blurb: "The incoming Congressional leadership unveiled an ambitious first 100 days agenda including a 3% wealth tax, Green New Deal infrastructure, and comprehensive crypto regulation.",
    analysis: "Markets are pricing in the worst-case scenario. NASDAQ and crypto sell off hard. Oil drops on green energy push. Tesla and lithium rally as EV mandates loom. Gold rises on wealth flight fears."
  },
  "WEALTH TAX + CRYPTO REGULATION + GREEN NEW DEAL — FULL PROGRESSIVE AGENDA PASSES": {
    blurb: "Congress passed the full progressive package: a 3% annual wealth tax, strict crypto licensing requirements, and $2 trillion in green infrastructure spending.",
    analysis: "The full agenda passing is seismic. Gold surges as wealth seeks shelter. Bitcoin and NASDAQ crash on regulation. Tesla and lithium soar on EV mandates. Oil collapses on clean energy pivot."
  },
  "MODERATE DEMS BLOCK WEALTH TAX — GREEN BILL PASSES IN WATERED DOWN FORM": {
    blurb: "A coalition of moderate Democrats blocked the wealth tax provision while passing a scaled-back green infrastructure bill worth $800 billion.",
    analysis: "Partial passage is a relief for markets. Tesla and lithium benefit from green spending. NASDAQ takes a modest hit. Oil declines on the green tilt but avoids worst case."
  },
  "SUPREME COURT BLOCKS KEY PROGRESSIVE BILLS — CONSTITUTIONAL CHALLENGE SUCCEEDS": {
    blurb: "The Supreme Court struck down the wealth tax and crypto regulation as unconstitutional, preserving only the infrastructure components.",
    analysis: "The Supreme Court saves markets from the worst progressive outcomes. NASDAQ and bitcoin rally sharply on regulatory relief. Gold sells off as the crisis passes."
  },
  "MARKET CRASH FORCES CONGRESS TO MODERATE — PROGRESSIVE CAUCUS RETREATS": {
    blurb: "A 15% market correction forced progressive leaders to shelve their most aggressive proposals, announcing a 'phased approach' instead.",
    analysis: "Markets disciplining Congress is the bullish reversal. NASDAQ and bitcoin bounce. Gold retreats as risk appetite returns."
  },

  // GEOPOLITICAL EVENT CHAINS — BRICS Currency

  "BRICS SUMMIT BOMBSHELL: GOLD-BACKED RESERVE CURRENCY ANNOUNCED — 'THE NEW UNIT'": { title: "BRICS countries announce new currency backed by gold", summary: why.goldCurrency },
  "40 NATIONS SIGNAL INTEREST IN BRICS CURRENCY — DOLLAR INDEX PLUMMETS": {
    blurb: "Over 40 nations including Saudi Arabia, Indonesia, and Mexico signaled interest in adopting the BRICS currency for trade settlement, sending the Dollar Index to multi-decade lows.",
    analysis: "Mass adoption signals are devastating for dollar-denominated assets. Gold and emerging markets surge. NASDAQ falls as the dollar's purchasing power erodes. Oil rises on repricing in new currency."
  },
  "40+ NATIONS ADOPT BRICS CURRENCY — DOLLAR LOSES RESERVE STATUS": { title: "Over 40 countries switch from dollars to new BRICS currency", summary: why.goldCurrency },
  "BRICS CURRENCY USED FOR OIL SETTLEMENT ONLY — COEXISTS WITH DOLLAR": { title: "Countries limit use of new currency to oil payments", summary: why.goldCurrency },
  "BRICS CURRENCY SYSTEM COLLAPSES IN WEEKS — TECHNICAL FAILURES, MEMBERS DEFECT": { title: "Countries abandon new BRICS currency after technical failures", summary: why.goldCurrency },
  "US RETALIATES — SWIFT CUTOFF FOR ALL BRICS CURRENCY PARTICIPANTS": {
    blurb: "The US Treasury announced immediate SWIFT disconnection for any financial institution processing BRICS currency transactions.",
    analysis: "Financial warfare escalation. Gold surges as the global monetary system fractures. Defense rises on geopolitical conflict. Emerging markets crash on sanctions. Oil spikes on trade disruption. NASDAQ falls on global instability."
  },

  // GEOPOLITICAL EVENT CHAINS — North Korea Nuclear Test

  "BREAKING: NORTH KOREA DETONATES NUCLEAR DEVICE OVER PACIFIC OCEAN — FIRST ATMOSPHERIC TEST IN 40 YEARS": {
    title: "North Korea tests nuclear weapon over Pacific",
    summary: "The test raises fears of conflict in the region. Investors may look to gold for safety and expect higher military spending."
  },
  "US LAUNCHES STRIKES ON NORTH KOREAN LAUNCH SITES — REGIONAL WAR FEARS": {
    blurb: "The US launched precision strikes on North Korean missile launch facilities, destroying three known nuclear-capable launch sites along the coast.",
    analysis: "Military strikes risk full-scale war on the Korean peninsula. Defense explodes higher. Gold and oil surge. NASDAQ and emerging markets crash on World War III fears."
  },
  "UN EMERGENCY SESSION — HARSHEST SANCTIONS EVER IMPOSED ON NORTH KOREA": {
    blurb: "The UN Security Council unanimously approved the most severe sanctions package ever imposed, including a total trade embargo and naval blockade of North Korea.",
    analysis: "Maximum sanctions signal diplomatic solution attempted. Defense and uranium benefit from nuclear threat premium. Gold rises modestly. NASDAQ takes a small hit on regional instability."
  },
  "JAPAN ANNOUNCES NUCLEAR ARSENAL — CROSSES NUCLEAR THRESHOLD FOR FIRST TIME": {
    blurb: "Japan's Prime Minister announced the nation had developed nuclear weapons capability, crossing the nuclear threshold for the first time since 1945.",
    analysis: "Japanese nuclearization triggers an Asian arms race. Defense and uranium surge on proliferation fears. Gold jumps on geopolitical instability. NASDAQ drops on regional risk."
  },
  "CHINA DEPOSES KIM REGIME — INSTALLS PUPPET GOVERNMENT, CRISIS ENDS OVERNIGHT": {
    blurb: "Chinese forces entered Pyongyang and deposed Kim Jong Un, installing a cooperative government that immediately suspended all nuclear and missile programs.",
    analysis: "The surprise resolution removes the nuclear threat overnight. NASDAQ and emerging markets rally on peace dividend. Gold and defense retreat as risk premiums evaporate."
  },

  // GEOPOLITICAL EVENT CHAINS — Saudi Assassination

  "BREAKING: SAUDI CROWN PRINCE ASSASSINATED IN RIYADH — ROYAL GUARD IN CHAOS": {
    blurb: "Saudi Arabia's Crown Prince was assassinated during a public event in Riyadh. The Royal Guard exchanged fire in the aftermath as rival factions mobilized.",
    analysis: "Saudi instability threatens 10% of global oil supply. Oil surges on production fears. Gold spikes on geopolitical crisis. Defense rallies. NASDAQ and emerging markets drop on energy shock."
  },
  "RIVAL PRINCE CLAIMS THRONE — ARAMCO SHARES HALTED — OIL FUTURES SURGE": {
    blurb: "A rival Saudi prince declared himself king as Aramco shares were halted and oil futures surged 20% in overnight trading.",
    analysis: "Succession crisis in the world's largest oil exporter is maximum uncertainty. Oil and gold surge. Defense stocks rally on Middle East instability. NASDAQ falls on energy cost fears."
  },
  "CIVIL WAR BETWEEN SAUDI PRINCES — ARAMCO OFFLINE, OIL SUPPLY CRISIS": {
    blurb: "Fighting between rival Saudi factions forced Aramco to halt production at major facilities, removing 8 million barrels per day from global supply.",
    analysis: "Saudi civil war with Aramco offline is the ultimate oil shock. Oil explodes higher. Gold and defense surge. NASDAQ and emerging markets crash on energy crisis."
  },
  "REFORMIST PRINCE TAKES POWER — MODERNIZATION ACCELERATES, OIL STABILIZES": {
    blurb: "A reformist prince consolidated power with military backing, announcing accelerated Vision 2030 reforms and guaranteeing uninterrupted oil production.",
    analysis: "Stability returns with a reformist leader. Oil normalizes as production continues. Emerging markets rally on reform optimism. Gold retreats as crisis fades."
  },
  "SAUDI MILITARY JUNTA SEIZES CONTROL — GENERALS GUARANTEE OIL PRODUCTION": {
    blurb: "Saudi military generals seized power in a bloodless coup, suspending royal succession and guaranteeing continued oil production to global markets.",
    analysis: "Military rule stabilizes oil supply but adds political risk. Oil moderates higher on uncertainty. Defense rises on Middle East instability. Gold gains on geopolitical risk. Emerging markets drop."
  },
  "IRAN LINKED TO ASSASSINATION — REGIONAL WAR FEARS SPIKE": {
    blurb: "Intelligence agencies linked the assassination to Iranian operatives, with Saudi Arabia demanding UN authorization for retaliatory strikes.",
    analysis: "Iran involvement risks full Middle East war. Oil surges on Strait of Hormuz fears. Defense and gold explode higher. NASDAQ and emerging markets crash on war premium."
  },

  // GEOPOLITICAL EVENT CHAINS — Turkey NATO Exit

  "TURKEY ANNOUNCES WITHDRAWAL FROM NATO — ERDOGAN: 'WE CHOOSE SOVEREIGNTY'": {
    blurb: "President Erdogan announced Turkey's formal withdrawal from NATO, declaring the alliance incompatible with Turkish sovereignty and strategic interests.",
    analysis: "Turkey leaving NATO shatters the alliance's southern flank. Defense surges on rearmament needs. The Black Sea becomes a contested zone. Emerging markets drop on geopolitical instability."
  },
  "TURKEY SIGNS DEFENSE PACT WITH RUSSIA — NATO SCRAMBLES TO SECURE BLACK SEA": {
    blurb: "Turkey signed a comprehensive defense pact with Russia including joint naval patrols in the Black Sea, forcing NATO to urgently reposition forces.",
    analysis: "Turkey-Russia alignment is a strategic earthquake. Defense stocks surge on NATO rearmament needs. Oil rises on Black Sea shipping risks. Gold gains on geopolitical uncertainty. Emerging markets sell off."
  },
  "TURKEY-RUSSIA ALLIANCE SOLIDIFIES — BLACK SEA BECOMES CONTESTED WATERS": {
    blurb: "Turkey and Russia established joint control over Black Sea shipping lanes, effectively blocking NATO naval access to the region.",
    analysis: "Loss of Black Sea access is a permanent strategic shift. Defense, gold, and oil all surge. Emerging markets and NASDAQ drop on new Cold War dynamics."
  },
  "NATO OFFERS CONCESSIONS — TURKEY SUSPENDS WITHDRAWAL AND RETURNS": {
    blurb: "NATO offered Turkey expanded command authority and lifted sanctions on Turkish defense purchases, prompting Ankara to suspend its withdrawal.",
    analysis: "Turkey returning to NATO is the best-case resolution. Defense and emerging markets normalize. Gold retreats as geopolitical risk eases. NASDAQ recovers."
  },
  "TURKEY-GREECE WAR ERUPTS — AEGEAN SEA CONFRONTATION TURNS HOT": {
    blurb: "Turkish and Greek naval forces exchanged fire in the Aegean Sea after a confrontation over disputed islands escalated into open combat.",
    analysis: "War between NATO allies (even an exiting one) is unprecedented. Defense, oil, and gold surge massively. NASDAQ and emerging markets crash on European war fears."
  },
  "TURKISH MILITARY COUP — PRO-NATO GENERALS DEPOSE ERDOGAN, REJOIN ALLIANCE": {
    blurb: "Pro-NATO Turkish military officers overthrew Erdogan in a swift coup, immediately announcing Turkey's return to the NATO alliance.",
    analysis: "The coup restores the status quo. NASDAQ and emerging markets rally on stability. Defense sees modest gains. Gold retreats as the crisis resolves."
  },

  // GEOPOLITICAL EVENT CHAINS — South China Sea

  "SHOTS FIRED IN SOUTH CHINA SEA — CHINESE COAST GUARD SINKS PHILIPPINE VESSEL": {
    blurb: "Chinese coast guard vessels fired on and sank a Philippine supply ship near the Spratly Islands, killing 12 sailors in the worst South China Sea incident in decades.",
    analysis: "Kinetic action in the South China Sea risks US-China military confrontation. Defense and gold surge on war fears. NASDAQ and emerging markets sell off sharply. Lithium drops on China trade risk."
  },
  "US CARRIER GROUP DEPLOYED — CHINA WARNS 'ANY INTERVENTION IS ACT OF WAR'": {
    blurb: "The US Navy deployed a carrier strike group to the South China Sea as Beijing warned that any American military intervention would constitute an act of war.",
    analysis: "US-China naval standoff is the most dangerous geopolitical scenario possible. Defense and gold surge. Oil rises on shipping fears. NASDAQ crashes on decoupling risk. Emerging markets in freefall."
  },
  "US-CHINA SHIPS EXCHANGE FIRE IN SOUTH CHINA SEA — WORLD HOLDS BREATH": {
    blurb: "US and Chinese naval vessels exchanged fire in the South China Sea in the first direct military engagement between the two superpowers.",
    analysis: "Superpower naval combat is World War III territory. Defense explodes. Gold and oil surge to records. NASDAQ crashes. Emerging markets and lithium collapse on total decoupling fears."
  },
  "TENSE STANDOFF ENDS — BACKCHANNELS WORK, BOTH SIDES WITHDRAW QUIETLY": {
    blurb: "After 72 hours of brinkmanship, backchannel negotiations succeeded and both US and Chinese forces withdrew from the contested area.",
    analysis: "Diplomatic off-ramp provides relief but not resolution. Defense sees modest gains on continued tension. Gold holds elevated. NASDAQ recovers partially."
  },
  "CHINA SEIZES DISPUTED ISLANDS — FAIT ACCOMPLI, US RESPONDS WITH SANCTIONS ONLY": {
    blurb: "China occupied all disputed Spratly and Paracel islands, establishing permanent military bases while the US limited its response to economic sanctions.",
    analysis: "A fait accompli with no military response emboldens China. Defense and gold rise on long-term instability. Emerging markets and lithium drop on China's growing control over trade routes. NASDAQ falls."
  },
  "ASEAN BROKERS HISTORIC MARITIME TREATY — SURPRISE PEACE, TRADE ROUTES SECURED": {
    blurb: "ASEAN nations brokered a surprise maritime treaty guaranteeing freedom of navigation and joint resource development in the South China Sea.",
    analysis: "Peace in the South China Sea is the best possible outcome. Emerging markets and NASDAQ surge on trade security. Lithium rallies on stable supply chains. Gold and defense retreat."
  },

  // GEOPOLITICAL EVENT CHAINS — Argentina Dollarization

  "ARGENTINA ABOLISHES THE PESO — FULL DOLLARIZATION EFFECTIVE IMMEDIATELY": {
    blurb: "Argentina's president signed a decree abolishing the peso and adopting the US dollar as the sole legal tender, effective immediately.",
    analysis: "Full dollarization is a radical experiment. If it works, it kills hyperinflation overnight. If it fails, dollar shortages freeze the economy. Bitcoin could benefit as Argentines seek alternatives. Emerging markets watch closely."
  },
  "DOLLARIZATION SUCCEEDS — ARGENTINA INFLATION CRUSHED, MODEL FOR OTHER NATIONS": {
    blurb: "Six months after dollarization, Argentine inflation dropped from 140% to 2% and foreign investment surged, creating a model for other inflation-ravaged nations.",
    analysis: "Successful dollarization is bullish for emerging markets broadly. It reduces demand for alternative currencies like bitcoin and gold. NASDAQ benefits from a stable new market."
  },
  "DOLLAR SHORTAGE — ARGENTINE BLACK MARKET EXPLODES, ECONOMY FREEZES": {
    blurb: "Argentina ran out of physical dollars within months as the Federal Reserve refused to supply additional currency, creating a massive black market.",
    analysis: "Failed dollarization is a cautionary tale. Bitcoin and crypto surge as Argentines seek any alternative. Emerging markets drop on contagion fears. Gold rises on monetary system doubts."
  },
  "CONTAGION — TURKEY, NIGERIA CONSIDER DOLLARIZING, GLOBAL MONETARY SYSTEM QUESTIONED": {
    blurb: "Turkey and Nigeria announced dollarization studies following Argentina's move, sparking debates about the future of the global monetary system.",
    analysis: "Multiple nations dollarizing questions the viability of fiat currencies everywhere. Bitcoin surges as the ultimate alternative. Gold rises on monetary uncertainty. Emerging markets and NASDAQ dip on systemic concerns."
  },

  // GEOPOLITICAL EVENT CHAINS — Japan Remilitarization

  "JAPAN ABOLISHES ARTICLE 9 — ANNOUNCES $200B DEFENSE BUDGET AND OFFENSIVE MILITARY CAPABILITY": {
    title: "Japan plans $200 billion military budget",
    summary: "A change to Japan’s rules lets it expand its military. Defense suppliers could win contracts for new equipment."
  },
  "ASIAN ARMS RACE BEGINS — KOREA, AUSTRALIA, TAIWAN ALL INCREASE DEFENSE SPENDING": {
    blurb: "South Korea, Australia, and Taiwan all announced massive defense spending increases in response to Japan's remilitarization, triggering a regional arms race.",
    analysis: "An Asian arms race is a sustained tailwind for defense stocks. Uranium rises on nuclear proliferation fears. Gold gains on geopolitical instability. Emerging markets suffer from regional tensions."
  },
  "US-JAPAN SUPER ALLIANCE FORMED — JOINT COMMAND STRUCTURE DETERS CHINA": {
    blurb: "The US and Japan announced an unprecedented joint military command structure, creating the most powerful Pacific alliance since World War II.",
    analysis: "A US-Japan super alliance deters conflict and stabilizes the region. Defense benefits from integration spending. NASDAQ and emerging markets rally on stability. Gold retreats."
  },
  "CHINA RETALIATES WITH TAIWAN BLOCKADE — JAPAN'S MOVE TRIGGERS ESCALATION": {
    blurb: "China declared a military blockade of Taiwan in direct retaliation for Japan's remilitarization, calling it an 'unacceptable provocation.'",
    analysis: "Taiwan blockade is the nightmare scenario. Defense, gold, and oil surge. NASDAQ crashes on semiconductor supply fears. Lithium and emerging markets collapse on China trade disruption."
  },

  // GEOPOLITICAL EVENT CHAINS — Scotland Independence

  "SCOTLAND VOTES FOR INDEPENDENCE 52-48 — UNITED KINGDOM FACES BREAKUP": {
    blurb: "Scotland voted 52% to 48% for independence in a second referendum, triggering the formal process to dissolve the 300-year-old United Kingdom.",
    analysis: "UK breakup creates constitutional and economic uncertainty. Oil rises on North Sea ownership disputes. Gold gains on political instability. NASDAQ dips on UK market turmoil."
  },
  "MESSY DIVORCE — SCOTLAND CLAIMS NORTH SEA OIL, LEGAL BATTLE ERUPTS": {
    blurb: "Scotland and the UK entered bitter legal disputes over North Sea oil rights, the national debt share, and military assets.",
    analysis: "A messy divorce means prolonged uncertainty. Oil rises on North Sea production disruption fears. Gold gains. NASDAQ and emerging markets dip on British economic fragmentation."
  },
  "SMOOTH TRANSITION — SCOTLAND APPLIES TO JOIN EU AS INDEPENDENT NATION": {
    blurb: "Scotland initiated a smooth separation process and immediately applied for EU membership, receiving fast-track consideration from Brussels.",
    analysis: "Orderly independence with EU membership is the best outcome. Emerging markets and NASDAQ see modest gains on stability. Oil holds steady on continued North Sea production. Gold eases."
  },
  "WESTMINSTER REFUSES TO RECOGNIZE VOTE — CONSTITUTIONAL CRISIS, PROTESTS ERUPT": {
    blurb: "Westminster declared the referendum legally non-binding and refused to recognize the result, sparking massive protests across Scotland and constitutional paralysis.",
    analysis: "Constitutional crisis in the UK is destabilizing for European markets. Gold and defense rise on instability. NASDAQ and emerging markets drop on political uncertainty."
  },

  // GEOPOLITICAL EVENT CHAINS — Cartel Border War

  "CARTEL ASSASSINATES 4 DEA AGENTS IN TEXAS — PRESIDENT CONSIDERS MILITARY DEPLOYMENT TO BORDER": {
    title: "US considers sending troops to border after attack in Texas",
    summary: "Four federal agents were killed. A military response could disrupt trade across the border and raise demand for defense equipment."
  },
  "US DEPLOYS 50,000 TROOPS TO MEXICAN BORDER — MEXICO WARNS OF 'SOVEREIGNTY VIOLATION'": {
    blurb: "The US deployed 50,000 active-duty troops to the Mexican border as Mexico's president condemned the move as a violation of sovereignty.",
    analysis: "Military buildup on the southern border threatens the $700B US-Mexico trade relationship. Tesla drops on Mexican manufacturing risk. NASDAQ and emerging markets sell off. Defense and gold rally."
  },
  "US LAUNCHES CROSS-BORDER OPERATIONS — MEXICO RECALLS AMBASSADOR": {
    blurb: "US special forces conducted strikes on cartel compounds inside Mexican territory, prompting Mexico to recall its ambassador from Washington.",
    analysis: "Cross-border military operations risk a full diplomatic break with Mexico. Defense surges. Oil and gold rise. NASDAQ and emerging markets crash on trade war fears."
  },
  "BORDER SEALED — $700B US-MEXICO TRADE RELATIONSHIP FROZEN": {
    blurb: "The US sealed the southern border completely, halting all trade and transit with Mexico and freezing the $700 billion annual trade relationship.",
    analysis: "Sealing the border is an economic nuclear option. NASDAQ crashes on supply chain destruction. Tesla drops on Mexican factory shutdowns. Emerging markets plummet. Gold and oil surge."
  },
  "JOINT US-MEXICO OPERATION CAPTURES CARTEL LEADERSHIP — CRISIS DE-ESCALATES": {
    blurb: "A joint US-Mexico military operation captured the leadership of the Sinaloa cartel, immediately de-escalating tensions between the two nations.",
    analysis: "Cooperative resolution is the best outcome. NASDAQ and emerging markets rally on restored trade relations. Defense sees modest gains. Gold retreats as crisis fades."
  },
  "CARTEL RETALIATES — PIPELINE AND REFINERY SABOTAGE ACROSS TEXAS": {
    blurb: "Cartel operatives sabotaged three major oil pipelines and a refinery in Texas, causing explosions and taking 500,000 barrels per day offline.",
    analysis: "Infrastructure sabotage on US soil is a crisis escalation. Oil surges on supply destruction. Defense and gold spike. NASDAQ and Tesla crash on domestic security fears."
  },

  // GEOPOLITICAL EVENT CHAINS — Nile Water War

  "EGYPT MOBILIZES MILITARY AS NILE FLOW DROPS 40% — THREATENS TO BOMB ETHIOPIAN DAM": {
    blurb: "Egypt mobilized its military after Nile water flow dropped 40% due to Ethiopia's Grand Renaissance Dam, with Cairo threatening airstrikes on the dam.",
    analysis: "Water wars in Africa threaten stability across the continent. Gold and defense surge. Coffee rises as Ethiopia is the birthplace of arabica. Emerging markets drop on regional war fears."
  },
  "EGYPTIAN JETS SPOTTED NEAR DAM — UN SECURITY COUNCIL EMERGENCY SESSION": {
    blurb: "Satellite imagery showed Egyptian fighter jets conducting flights near the Ethiopian dam as the UN Security Council convened an emergency session.",
    analysis: "Military brinkmanship over water resources. Gold and defense continue rising. Coffee spikes on Ethiopian instability. Emerging markets sell off. NASDAQ dips on global risk premium."
  },
  "EGYPT BOMBS ETHIOPIAN DAM — CATASTROPHIC FLOODING, HUMANITARIAN DISASTER": {
    blurb: "Egyptian airstrikes destroyed the Grand Renaissance Dam, causing catastrophic flooding downstream that displaced millions and created a humanitarian disaster.",
    analysis: "Dam destruction is a war crime and humanitarian catastrophe. Gold and defense explode. Coffee surges on Ethiopian supply destruction. Oil rises on regional instability. Emerging markets and NASDAQ crash."
  },
  "HISTORIC NILE WATER SHARING TREATY SIGNED — AFRICAN STABILITY IMPROVES": {
    blurb: "Egypt, Ethiopia, and Sudan signed a historic Nile water sharing treaty, establishing equitable water distribution and joint dam management.",
    analysis: "Diplomatic resolution improves African stability. Emerging markets rally on peace dividend. Coffee retreats as Ethiopian risk eases. Gold drops as crisis resolves. NASDAQ benefits modestly."
  },
  "PROXY WAR — GULF STATES BACK EGYPT, CHINA BACKS ETHIOPIA": {
    blurb: "The Nile conflict escalated into a proxy war as Gulf states armed Egypt while China provided military support to Ethiopia.",
    analysis: "Great power proxy war in Africa is deeply destabilizing. Defense and gold surge. Oil rises on Middle East involvement. Coffee spikes on Ethiopian conflict. Emerging markets crash."
  },
  "DAM FAILS ON ITS OWN — ENGINEERING DEFECT CAUSES MASSIVE FLOOD": {
    blurb: "The Grand Renaissance Dam suffered a catastrophic structural failure due to engineering defects, causing massive flooding independent of any military action.",
    analysis: "Accidental dam failure devastates Ethiopian coffee production and displaces millions. Coffee surges on supply destruction. Gold rises. Emerging markets drop on humanitarian crisis. NASDAQ dips."
  },

  // GEOPOLITICAL EVENT CHAINS — Cuba Revolution

  "CUBAN GOVERNMENT COLLAPSES AFTER MASS PROTESTS — US CONSIDERS LIFTING 60-YEAR EMBARGO": {
    blurb: "Cuba's communist government collapsed after weeks of mass protests. The US State Department announced consideration of lifting the 60-year trade embargo.",
    analysis: "Cuban regime change could open a new market 90 miles from Florida. Emerging markets rally on trade potential. Defense watches for Chinese moves. Coffee dips on potential Cuban agricultural competition."
  },
  "FULL NORMALIZATION — CUBA OPENS TO US INVESTMENT, TOURISM AND AGRICULTURE BOOM": {
    blurb: "The US and Cuba established full diplomatic and trade relations, opening the island to American investment, tourism, and agricultural trade.",
    analysis: "Full normalization creates a new market. Emerging markets rally on trade expansion. Coffee drops as Cuban agriculture competes. NASDAQ benefits from investment opportunities. Gold retreats."
  },
  "POWER VACUUM — MILITARY JUNTA SEIZES CONTROL, EMBARGO STAYS": {
    blurb: "Cuban military leaders seized power in the aftermath of the regime collapse, maintaining authoritarian control and prompting the US to keep the embargo.",
    analysis: "Status quo preserved. Defense sees modest gains. Emerging markets dip on failed democratization. Gold holds on uncertainty. Markets return to normal."
  },
  "CHINA SWOOPS IN — NAVAL BASE ESTABLISHED IN HAVANA, 90 MILES FROM FLORIDA": {
    blurb: "China signed a 99-year lease for a naval base in Havana harbor, establishing a permanent military presence 90 miles from the US mainland.",
    analysis: "Chinese military base in Cuba is a Cuban Missile Crisis echo. Defense explodes. Gold surges on superpower confrontation fears. NASDAQ crashes on escalation risk. Emerging markets drop."
  },

  // PE ABILITY HEADLINES — Defense Spending Bill (Capitol Consulting)

  "WHISPERS: K STREET LOBBYISTS SCHEDULING URGENT MEETINGS WITH SENATE ARMED SERVICES COMMITTEE": {
    blurb: "K Street sources report a flurry of urgent lobbying meetings with members of the Senate Armed Services Committee regarding defense appropriations.",
    analysis: "Lobbyists pushing defense spending signals a major bill in the works. Defense contractors stand to benefit massively if this passes. Watch for committee vote announcements."
  },
  "DEVELOPING: PENTAGON OFFICIALS SPOTTED AT PRIVATE DINNER WITH DEFENSE CONTRACTORS": {
    blurb: "Pentagon procurement officials were photographed at a private dinner with executives from major defense contractors, raising ethics concerns.",
    analysis: "Private meetings between Pentagon and contractors suggest deals being made behind closed doors. Defense stocks are positioning for a potential spending windfall. The risk of a scandal is growing."
  },
  "BREAKING: SURPRISE DEFENSE AUTHORIZATION BILL PASSES - $200B BOOST TO MILITARY SPENDING": {
    blurb: "Congress passed a surprise defense authorization bill adding $200 billion in military spending, the largest single-year increase in US history.",
    analysis: "A $200B defense spending boost is a massive windfall for military contractors. Defense stocks surge. The spending is funded by debt, which pressures bonds but keeps the economy stimulated."
  },
  "SCANDAL: FBI RAIDS LOBBYING FIRM - BRIBERY INVESTIGATION ROCKS DEFENSE INDUSTRY": {
    blurb: "FBI agents raided a prominent K Street lobbying firm, seizing documents related to alleged bribery of congressional members on defense contracts.",
    analysis: "The lobbying scheme backfired spectacularly. Defense stocks sell off on procurement scandal fears. The bribery investigation could freeze pending contracts and lead to executive indictments."
  },

  // PE ABILITY HEADLINES — Drug Fast Track (Capitol Consulting)

  "RUMOR: PHARMA EXECUTIVES SEEN ENTERING CAPITOL BUILDING THROUGH PRIVATE ENTRANCE": {
    blurb: "Multiple pharmaceutical executives were spotted entering the Capitol building through a restricted private entrance, avoiding press and public areas.",
    analysis: "Pharma CEOs sneaking into Congress means legislation is being shaped behind closed doors. Biotech and pharma stocks will move depending on whether this is deregulation or new restrictions."
  },
  "DEVELOPING: LEAKED MEMO SUGGESTS FDA DEREGULATION BILL IN COMMITTEE - PHARMA STOCKS VOLATILE": {
    blurb: "A leaked congressional memo outlined a bill to streamline FDA drug approval processes, sending pharmaceutical stocks into volatile trading.",
    analysis: "FDA deregulation would slash drug development timelines and costs. Biotech rallies on faster approvals but faces uncertainty until the bill clears committee. The pharmaceutical lobby is pushing hard."
  },
  "BREAKING: FDA FAST-TRACK ACT PASSES - DRUG APPROVAL TIMES CUT BY 60%": {
    blurb: "Congress passed the FDA Fast-Track Act, reducing average drug approval timelines by 60% through streamlined review processes and reduced clinical trial requirements.",
    analysis: "Faster drug approvals are a massive catalyst for biotech and pharma. Companies with drugs in pipeline see immediate valuation bumps. The reduced regulatory burden accelerates the entire sector."
  },
  "EXPOSED: LOBBYING SCANDAL EXPLODES - CONGRESS LAUNCHES FULL INVESTIGATION INTO PHARMA TIES": {
    blurb: "Congress launched a full investigation into pharmaceutical industry lobbying after evidence of quid pro quo arrangements between drugmakers and lawmakers surfaced.",
    analysis: "The pharma lobbying scandal kills the fast-track bill and puts the entire industry under scrutiny. Biotech stocks drop on regulatory backlash fears. Expect increased FDA oversight, not less."
  },

  // PE ABILITY HEADLINES — Yemen Operations (Blackstone Services)

  "UNCONFIRMED: UNIDENTIFIED VESSELS SPOTTED NEAR BOSPHORUS STRAIT - SECURITY ANALYSTS MONITORING": {
    blurb: "Maritime security firms reported unidentified vessels operating near the Bosphorus Strait, prompting heightened monitoring of the strategic waterway.",
    analysis: "Unidentified vessels near a major shipping chokepoint signal potential disruption. Oil and shipping companies are on alert. If this escalates, energy prices will spike on supply route fears."
  },
  "DEVELOPING: COMMERCIAL SHIPPING REROUTING AROUND RED SEA - INSURANCE PREMIUMS SPIKING": {
    blurb: "Major shipping lines began rerouting vessels away from the Red Sea corridor as maritime insurance premiums spiked on security concerns.",
    analysis: "Red Sea rerouting adds time and cost to global trade. Oil benefits from increased shipping distances. Insurance spikes signal the market expects sustained disruption. Watch for military escalation."
  },
  "BREAKING: HOUTHI REBELS SEIZE RED SEA CHOKEPOINT - OIL TANKERS DIVERTED TO CAPE ROUTE": {
    blurb: "Houthi rebels seized control of a critical Red Sea chokepoint, forcing oil tankers to divert around the Cape of Good Hope.",
    analysis: "Control of the Red Sea chokepoint disrupts 12% of global trade. Oil surges on supply route disruption. Shipping costs spike. The longer this lasts, the worse the inflationary impact."
  },
  "EXPOSED: COVERT MERCENARY OPERATION TRACED TO AMERICAN FIRM - INTERNATIONAL OUTCRY": {
    blurb: "An international investigation traced the Red Sea disruption to a covert mercenary operation run by an American private military firm.",
    analysis: "The mercenary operation being exposed is a disaster. International sanctions and investigations follow. The firm's backers face criminal liability. Markets sell off on geopolitical scandal."
  },

  // PE ABILITY HEADLINES — Chile Acquisition (Blackstone Services)

  "RUMOR: MYSTERIOUS FOREIGN CONSORTIUM EYEING ATACAMA DESERT LITHIUM DEPOSITS": {
    blurb: "Sources in Santiago report a mysterious foreign consortium has been conducting geological surveys in the Atacama Desert's lithium-rich salt flats.",
    analysis: "Foreign interest in Chile's lithium is a supply chain play. If a private firm locks up Atacama rights, lithium supply gets squeezed. Tesla and EV makers face higher battery costs."
  },
  "DEVELOPING: CHILEAN MINING UNIONS PROTEST POTENTIAL FOREIGN ACQUISITION - GOVERNMENT SILENT": {
    blurb: "Chilean mining unions staged protests against the potential sale of national lithium assets to foreign investors as the government remained silent.",
    analysis: "Union protests and government silence signal political tension. Nationalization risk is rising. Lithium markets are volatile as the outcome determines who controls critical EV supply chains."
  },
  "BREAKING: PRIVATE EQUITY FIRM SECURES 40-YEAR LITHIUM RIGHTS - SUPPLY SQUEEZE IMMINENT": {
    blurb: "A private equity firm secured exclusive 40-year extraction rights to Chile's largest lithium deposits, potentially controlling 30% of global supply.",
    analysis: "Locking up 30% of lithium supply for 40 years creates a structural squeeze. Lithium prices surge. Tesla and EV manufacturers face higher costs. The PE firm gains enormous market power."
  },
  "NATIONALIZED: CHILE SEIZES FOREIGN-HELD MINES IN MIDNIGHT DECREE - INVESTORS WIPED OUT": {
    blurb: "Chile's president signed a midnight decree nationalizing all foreign-held mining operations, expropriating billions in private equity investments.",
    analysis: "Nationalization wipes out the PE investment completely. Lithium prices spike on supply uncertainty. Emerging markets drop on expropriation fears. Tesla faces supply chain chaos."
  },

  // PE ABILITY HEADLINES — Project Chimera (Lazarus Genomics)

  "ALERT: MYSTERIOUS RESPIRATORY ILLNESS CLUSTERS REPORTED IN GUANGDONG PROVINCE": {
    blurb: "Chinese health authorities reported clusters of a mysterious respiratory illness in Guangdong Province, with dozens hospitalized showing unknown symptoms.",
    analysis: "Early pandemic signals trigger immediate risk-off sentiment. Markets will sell off on lockdown fears. Biotech could benefit if a vaccine race begins. Gold and bitcoin rise as safe havens."
  },
  "DEVELOPING: WHO DISPATCHES EMERGENCY TEAM - AIRPORTS IMPLEMENTING ENHANCED SCREENING": {
    blurb: "The WHO dispatched an emergency investigation team to China as airports worldwide began implementing enhanced health screening for arriving passengers.",
    analysis: "WHO involvement escalates this from regional concern to global threat. Markets are pricing in pandemic risk. Travel and retail stocks drop. Biotech and gold begin rallying on fear."
  },
  "PANDEMIC: WHO DECLARES GLOBAL HEALTH EMERGENCY - MARKETS IN FREEFALL": {
    blurb: "The WHO declared a Public Health Emergency of International Concern as the mysterious illness spread to 40 countries, triggering market freefall.",
    analysis: "Global pandemic declaration crashes everything. Oil, NASDAQ, and emerging markets in freefall. Biotech surges on vaccine demand. Gold and bitcoin spike as safe havens. Cash is king."
  },
  "TRACED: BIOLAB LEAK LINKED TO US BIOTECH FIRM - FBI RAIDS HEADQUARTERS": {
    blurb: "FBI agents raided a US biotech firm after investigators traced the pandemic pathogen to a leak from the company's biosafety level 4 laboratory.",
    analysis: "The biolab leak being traced back destroys the biotech firm and its investors. The entire biotech sector faces regulatory backlash. Criminal charges are likely for executives."
  },

  // PE ABILITY HEADLINES — Operation Divide (Apex Media)

  "PATTERN: UNUSUAL SPIKE IN DIVISIVE CONTENT ACROSS SOCIAL PLATFORMS - BOTS SUSPECTED": {
    blurb: "Social media monitoring firms detected an unusual 500% spike in divisive political content across major platforms, with bot activity suspected.",
    analysis: "Coordinated disinformation campaigns create market uncertainty. If social unrest follows, gold and bitcoin benefit as safe havens. NASDAQ drops on advertiser pullback fears."
  },
  "DEVELOPING: VIRAL MISINFORMATION CAMPAIGN TRACED TO COORDINATED NETWORK - TENSIONS RISING": {
    blurb: "Researchers traced the viral misinformation campaign to a sophisticated coordinated network using AI-generated content to amplify social divisions.",
    analysis: "A coordinated disinfo network being identified means this is deliberate market manipulation through social chaos. Tensions are rising. Safe havens rally. Risk assets sell off."
  },
  "CHAOS: PROTESTS ERUPT ACROSS MAJOR US CITIES - INVESTORS FLEE TO SAFE HAVENS": {
    blurb: "Protests erupted in major US cities following weeks of escalating disinformation, with clashes reported in New York, Los Angeles, and Chicago.",
    analysis: "Civil unrest drives a classic flight to safety. Gold and bitcoin surge. NASDAQ drops on consumer confidence collapse. The fear premium will persist until protests subside."
  },
  "UNMASKED: FOREIGN DISINFO NETWORK EXPOSED - MEDIA COMPANY UNDER FEDERAL INVESTIGATION": {
    blurb: "Federal investigators unmasked the disinformation network, tracing it to a US media company with foreign ties now under federal investigation.",
    analysis: "The media company behind the disinfo campaign faces criminal charges and dissolution. NASDAQ drops on media sector regulation fears. The investigation could expose broader market manipulation."
  },

  // PE ABILITY HEADLINES — Run for President (Apex Media)

  "MEDIA MOGUL ANNOUNCES PRESIDENTIAL EXPLORATORY COMMITTEE": {
    blurb: "A billionaire media mogul announced the formation of a presidential exploratory committee, signaling a potential outsider campaign for the White House.",
    analysis: "A media mogul running for president creates political uncertainty. Markets are neutral initially but will react to policy proposals. Media sector faces conflict-of-interest scrutiny."
  },
  "DEVELOPING: CAMPAIGN TRAIL HEATS UP - POLLS SHOW DEAD HEAT": {
    blurb: "The latest polls showed the media mogul candidate in a statistical dead heat with the incumbent, electrifying markets with policy uncertainty.",
    analysis: "A competitive race means maximum policy uncertainty. Markets hate uncertainty. Every poll and debate will move sectors based on the candidates' competing economic platforms."
  },
  "HISTORIC UPSET: BILLIONAIRE MEDIA MOGUL WINS PRESIDENCY": {
    blurb: "In a historic upset, the billionaire media mogul won the presidential election, promising to reshape economic policy from the Oval Office.",
    analysis: "A business-friendly outsider president could mean deregulation and tax cuts. NASDAQ initially rallies. But the concentration of media and political power raises long-term governance concerns."
  },
  "CAMPAIGN IMPLODES: CANDIDATE CONCEDES AS SCANDALS MOUNT": {
    blurb: "The media mogul's presidential campaign imploded as multiple financial and personal scandals surfaced, forcing a concession speech.",
    analysis: "Campaign collapse damages the media empire's credibility. The candidate's media properties lose advertisers and audience. Stock in the media sector takes a hit on reputational damage."
  },

  // INSIDER TIP SCENARIOS — Coffee Reserve Act

  "WHISPERS: USDA OFFICIALS QUIETLY MEETING WITH COMMODITY TRADERS ABOUT EMERGENCY STOCKPILE PROGRAM": {
    blurb: "USDA officials were spotted in private meetings with commodity traders, reportedly discussing an emergency strategic stockpile program for agricultural goods.",
    analysis: "Government stockpiling drives demand spikes. If a strategic coffee reserve is created, prices surge as the government becomes a massive buyer. Gold benefits from commodity inflation spillover."
  },
  "BREAKING: COFFEE STRATEGIC RESERVE ACT SIGNED - FEDS TO STOCKPILE MILLIONS OF TONS OF BEANS": {
    blurb: "The President signed the Coffee Strategic Reserve Act, authorizing federal purchase and storage of millions of tons of coffee beans as a strategic commodity.",
    analysis: "Government buying millions of tons of coffee creates an immediate demand shock. Coffee prices surge. Gold rides the commodity inflation wave. This is a windfall for anyone positioned early."
  },
  "DEAD ON ARRIVAL: STRATEGIC RESERVE BILL KILLED IN COMMITTEE - SPONSORS FACE ETHICS PROBE": {
    blurb: "The strategic reserve bill was killed in committee after evidence surfaced that sponsors had pre-positioned commodity trades, triggering an ethics investigation.",
    analysis: "The insider tip backfired. The bill dies and sponsors face ethics probes. Coffee gives back gains. Anyone who traded on the tip faces potential SEC investigation."
  },

  // INSIDER TIP SCENARIOS — Crypto Tax Amnesty

  "WHISPERS: CRYPTO-FRIENDLY SENATORS DRAFTING SURPRISE TAX LEGISLATION BEHIND CLOSED DOORS": {
    blurb: "Sources on Capitol Hill report crypto-friendly senators are quietly drafting surprise tax legislation that could exempt digital assets from capital gains.",
    analysis: "Crypto tax amnesty would be the biggest regulatory catalyst in crypto history. Bitcoin and altcoins would surge on institutional inflows. The question is whether it survives committee."
  },
  "BREAKING: CRYPTO TAX AMNESTY ACT PASSES WITH BIPARTISAN SUPPORT - DIGITAL ASSETS EXEMPT FROM GAINS TAX": {
    blurb: "Congress passed the Crypto Tax Amnesty Act with bipartisan support, exempting all digital asset transactions from capital gains taxation.",
    analysis: "Tax-free crypto is a game changer. Bitcoin and altcoins explode higher as institutional money floods in. This makes crypto the most tax-advantaged asset class in America."
  },
  "BUSTED: SEC CRACKS DOWN ON CRYPTO LOBBYING RING - INSIDER TRADING PROBE LAUNCHED": {
    blurb: "The SEC launched a major crackdown on a crypto lobbying ring, alleging insider trading and market manipulation tied to the failed tax amnesty legislation.",
    analysis: "The crypto lobby got caught. SEC investigations freeze the sector. Altcoins crash hardest as regulatory fears spike. Anyone connected to the lobbying ring faces criminal charges."
  },

  // INSIDER TIP SCENARIOS — Clean Vehicle Act

  "RUMOR: DOE OFFICIALS SPOTTED AT PRIVATE BRIEFING WITH AUTOMAKERS - EV MANDATE DISCUSSED": {
    blurb: "Department of Energy officials were spotted at a private briefing with automaker executives, reportedly discussing a comprehensive EV sales mandate.",
    analysis: "An EV mandate would force the entire auto industry to go electric. Tesla and lithium are the obvious winners. Oil loses as the fossil fuel era gets an expiration date."
  },
  "BREAKING: CLEAN VEHICLE ACCELERATION ACT SIGNED - ALL NEW CARS MUST BE ELECTRIC BY 2032": {
    blurb: "The President signed the Clean Vehicle Acceleration Act, mandating that all new cars sold in the US must be fully electric by 2032.",
    analysis: "An EV mandate by 2032 is transformative. Tesla surges as the market leader. Lithium rallies on battery demand. Oil crashes as the fossil fuel endgame is set in law."
  },
  "REVERSED: EV MANDATE STRUCK DOWN BY COURTS - AUTOMAKERS WHO BET ON ELECTRIC LEFT EXPOSED": {
    blurb: "Federal courts struck down the EV mandate as exceeding executive authority, leaving automakers who pivoted to electric production financially exposed.",
    analysis: "The mandate reversal is brutal for anyone who went long EVs. Tesla gives back gains as the regulatory tailwind disappears. Oil recovers. The EV transition continues but on market terms, not mandates."
  },

  // INSIDER TIP SCENARIOS — Nuclear Renaissance Act

  "RUMOR: NRC COMMISSIONER HINTING AT MAJOR POLICY SHIFT ON NEW REACTOR PERMITS": {
    blurb: "The NRC commissioner made comments hinting at a major policy shift that could fast-track approval of new nuclear reactor construction permits.",
    analysis: "Nuclear deregulation would trigger a building boom. Uranium demand surges on new reactor construction. Oil drops as nuclear displaces fossil fuel baseload power generation."
  },
  "BREAKING: NUCLEAR RENAISSANCE ACT PASSES - 50 NEW REACTORS APPROVED IN HISTORIC ENERGY PIVOT": {
    blurb: "Congress passed the Nuclear Renaissance Act, approving construction of 50 new nuclear reactors in the most significant energy policy shift in decades.",
    analysis: "50 new reactors is a uranium demand shock. Uranium prices surge on decades of guaranteed fuel demand. Oil drops as nuclear displaces fossil fuels for baseload electricity generation."
  },
  "MELTDOWN: SAFETY SCANDAL DERAILS NUCLEAR BILL - NRC FREEZES ALL NEW PERMIT APPLICATIONS": {
    blurb: "A safety scandal at an existing reactor derailed the nuclear bill as the NRC froze all new permit applications pending a comprehensive safety review.",
    analysis: "The nuclear renaissance is dead on arrival. Uranium crashes as demand expectations collapse. Oil benefits as the fossil fuel alternative remains dominant. The safety stigma sets nuclear back years."
  },

  // PROJECT CHIMERA PHASE 2

  "VACCINE RACE BEGINS - BIOTECH STOCKS SURGE AS INVESTORS SEEK SAFETY": {
    blurb: "Biotech companies announced crash vaccine development programs as investors poured billions into pharmaceutical stocks seeking pandemic-proof investments.",
    analysis: "The vaccine race is the recovery play after pandemic panic. Biotech surges as companies compete for the winning vaccine. Gold and bitcoin benefit from continued fear. This is where the smart money pivots."
  },

  // STORY — Bot Flood (AI Bot Swarm)

  "CLOUDFLARE REPORTS 3,500% SPIKE IN BOT TRAFFIC — \"NEVER SEEN ANYTHING LIKE THIS\"": {
    blurb: "Cloudflare's threat intelligence team reported an unprecedented 3,500% spike in automated bot traffic across the internet, overwhelming content delivery networks.",
    analysis: "A massive bot surge signals either a coordinated cyberattack or rogue AI. NASDAQ and tech stocks dip on infrastructure fears. Gold and bitcoin rise as trust in digital systems wavers."
  },
  "BOTS OVERWHELM TELECOM: MILLIONS RECEIVE 1,000+ CALLS AND EMAILS PER HOUR — NETWORKS COLLAPSING": {
    title: "Bots flood phone networks with fake calls and messages",
    summary: "People can’t use overloaded networks to conduct business. Companies may have to pay for extra protection or lose sales while services are down."
  },
  "BOTNET TRACED TO ROGUE AI TRAINING RUN — OPENAI ENGINEER ARRESTED, NETWORKS RECOVERING": {
    blurb: "Investigators traced the global bot swarm to a rogue AI training run by an OpenAI engineer who was arrested as networks began recovering.",
    analysis: "Crisis resolved with a human cause. NASDAQ and tech rally sharply on relief. AI regulation fears are temporary. Markets recover most losses as infrastructure comes back online."
  },
  "INTERNET NOW REQUIRES \"PROOF OF HUMANITY\" — DIGITAL LIFE FOREVER CHANGED": {
    blurb: "Governments worldwide mandated 'proof of humanity' verification for all internet activity, fundamentally restructuring digital identity and online commerce.",
    analysis: "Mandatory identity verification kills crypto anonymity and slows digital commerce. Altcoins crash on KYC requirements. NASDAQ dips on compliance costs. Gold and bitcoin paradoxically benefit from distrust in institutions."
  },
  "BOTS PLACING FAKE TRADES AND FAKE NEWS — SEC HALTS ALL ELECTRONIC TRADING": { title: "US stops online trading after bots place fake orders", summary: why.fraud },

  // FLAVOR EVENTS — Missing entries

  "CRAFT BEER RENAISSANCE - MILLENNIALS DITCH HARD SELTZER": {
    blurb: "A consumer trend report showed millennials abandoning hard seltzer in favor of craft beer, with microbrewery sales surging 40% year-over-year.",
    analysis: "The craft beer comeback is a cultural shift. Brewery and spirits companies benefit. Coffee takes a minor hit as drinking culture competes with cafe culture for discretionary spending."
  },
  "CHIANTI CLASSICO WINS WORLD'S BEST WINE - PRICES SURGE": {
    blurb: "A Chianti Classico from Tuscany won the World's Best Wine award, triggering a global surge in Italian wine prices and demand.",
    analysis: "Italian wine prestige drives emerging market interest in premium agricultural exports. A small boost to European trade sentiment and luxury goods demand."
  },
  "ITALIAN WINE EXPORTS HIT ALL-TIME HIGH": {
    blurb: "Italian wine exports reached a record $10 billion annually, driven by surging demand in Asia and the Americas for Tuscan and Piedmont vintages.",
    analysis: "Record Italian exports signal strong global demand for premium goods. Emerging markets benefit from trade expansion. A modest positive for European economic sentiment."
  },

  // SCRIPTED GAME 1 — Yellowstone

  "TECH EARNINGS BEAT EXPECTATIONS ACROSS THE BOARD": {
    title: "Tech companies earn more than expected",
    summary: "Strong AI sales helped tech companies make bigger profits. The NASDAQ tracks many of these stocks, so it can rise when they do."
  },
  "WALL STREET BONUSES HIT RECORD HIGH — BULL MARKET VIBES": {
    title: "Wall Street pays record bonuses",
    summary: "Banks made more money from deals and trading, so staff are getting bigger bonuses. That tells us business has been good, but says little about next quarter."
  },
  "CONSUMER CONFIDENCE HITS 10-YEAR HIGH": {
    title: "Shoppers feel most confident in 10 years",
    summary: "More people feel secure about their jobs and pay. If they spend more, companies could sell more products and earn bigger profits."
  },
  "SOURCES SAY SEC CLOSE TO APPROVING SPOT BITCOIN ETF": {
    title: "US may approve Bitcoin fund soon",
    summary: "Reports suggest the fund is close to approval. Some traders are buying Bitcoin early and could sell again if regulators say no."
  },
  "SEC APPROVES SPOT BITCOIN ETF — INSTITUTIONAL FLOODGATES OPEN": {
    title: "US approves a new Bitcoin fund",
    summary: "Investors can now buy shares in a fund that holds Bitcoin. The fund buys coins for its customers, adding to demand for Bitcoin (BTC)."
  },
  "CRYPTO FOMO HITS MAINSTREAM — RETAIL VOLUMES EXPLODE": {
    title: "New buyers rush into crypto",
    summary: "People see Bitcoin climbing and worry they’ll miss out. Their buying can lift other coins too, but the rush can fade quickly."
  },
  "TESLA REPORTS RECORD DELIVERIES — STOCK SURGES": {
    title: "Tesla delivers a record number of cars",
    summary: "Tesla got more cars to customers than expected. More electric cars also mean more batteries, which use lithium."
  },
  "LITHIUM MINERS STRUGGLE TO KEEP UP WITH EV DEMAND": {
    title: "Battery makers need more lithium than mines can supply",
    summary: "Electric car makers are ordering batteries faster than miners can supply the metal. Buyers may pay more to secure what they need."
  },
  "NUCLEAR RENAISSANCE: 50 NEW PLANTS APPROVED GLOBALLY": {
    title: "Governments approve 50 new nuclear plants",
    summary: "The plants will need uranium to generate electricity. Power companies may start lining up fuel supplies well before the plants open."
  },
  "NVIDIA EARNINGS OBLITERATE EXPECTATIONS — AI BOOM ACCELERATES": {
    title: "Nvidia’s AI chip sales beat forecasts",
    summary: "Companies are buying more chips to run AI software. Nvidia is a big part of the NASDAQ, so a rise in its shares can lift the index."
  },
  "NASDAQ HITS ALL-TIME HIGH — BULL MARKET CONFIRMED": {
    title: "Tech shares push the NASDAQ to a record",
    summary: "The NASDAQ tracks a group of stocks that includes many large tech companies. Their gains have pushed the group above its previous high."
  },
  "BTC BREAKS $60K — ANALYSTS SAY $100K BY YEAR END": {
    blurb: "Bitcoin broke through $60,000 as analysts raised year-end targets to $100,000, citing ETF inflows and halving-cycle dynamics.",
    analysis: "Bitcoin at $60K with $100K targets fuels maximum FOMO. Altcoins rally in sympathy. Institutional adoption narrative strengthens. The crypto bull cycle is in full swing."
  },
  "CRYPTO WHALES ACCUMULATING — ON-CHAIN DATA SHOWS RECORD HOLDINGS": {
    title: "Big crypto investors hold more coins than ever",
    summary: "Public records show the largest accounts have been buying. That can leave fewer coins for sale and push prices up."
  },
  "BROAD MARKET RALLY — EVERY SECTOR GREEN": {
    title: "Stocks rise across every industry",
    summary: "Buyers are picking up shares in many different businesses. That suggests confidence is spreading beyond the companies that rose first."
  },
  "EMERGING MARKETS JOIN THE PARTY — RECORD INFLOWS": {
    title: "Investors put record sums into developing economies",
    summary: "Funds are buying shares in countries where businesses are growing quickly. That demand can lift the game’s Emerging Mkt fund."
  },
  "LITHIUM DEMAND SURGES — EV TRANSITION UNSTOPPABLE": {
    title: "Electric car sales drive up demand for lithium",
    summary: "Most electric car batteries need lithium. If battery orders grow faster than mines can expand, manufacturers may have to pay more."
  },
  "MARKETS PAUSE — LIGHT VOLUME SESSION": {
    title: "Prices barely move as trading slows",
    summary: "Fewer people are buying and selling today. With fewer orders waiting, even one large trade could move the price."
  },
  "UNUSUAL SEISMIC ACTIVITY DETECTED NEAR YELLOWSTONE — USGS MONITORING": {
    title: "Scientists spot unusual tremors near Yellowstone",
    summary: "Scientists are checking for signs of an eruption. If roads or airports close, companies could struggle to deliver goods."
  },
  "FED SIGNALS CONTINUED PATIENCE — GOLDILOCKS ECONOMY": {
    title: "US central bank sees no rush to change rates",
    summary: "The economy is growing without a big jump in prices. Steady borrowing costs make it easier for businesses to plan new spending."
  },
  "YELLOWSTONE RECORDS 500 EARTHQUAKES IN 24 HOURS — ALERT LEVEL RAISED": {
    title: "Yellowstone raises alert after 500 quakes in a day",
    summary: "The surge in earthquakes has put scientists on alert. An eruption could disrupt travel and trade, but the quakes alone don’t prove one is coming."
  },
  "YELLOWSTONE SUPERVOLCANO ERUPTS — MASSIVE ERUPTION DETECTED": {
    title: "Yellowstone volcano erupts",
    summary: "Ash threatens roads, factories and farms across the region. Investors worried about business losses may move money from stocks into gold."
  },
  "ASH CLOUD COVERS WESTERN US — AIRPORTS SHUT DOWN NATIONWIDE": {
    title: "Volcanic ash shuts airports across the US",
    summary: "Planes can’t safely fly through the ash. Delayed deliveries mean lost sales for companies that rely on air freight."
  },
  "FEMA DECLARES NATIONAL EMERGENCY — SUPPLY CHAINS PARALYZED": {
    title: "US declares emergency as deliveries grind to a halt",
    summary: "Supplies are piling up far from the businesses that need them. Factories may have to stop work and shops could run short of goods."
  },
  "CROP FAILURES IMMINENT — FOOD PRICES SURGE": {
    title: "Food prices jump as crops face ruin",
    summary: "Ash threatens the next harvest. Buyers who fear shortages are willing to pay more now for crops such as coffee."
  },
  "INSURANCE INDUSTRY COLLAPSE — CLAIMS EXCEED RESERVES": {
    title: "Insurers face more claims than they can pay",
    summary: "Disaster claims now exceed the money insurers set aside. Without payouts, families and businesses may struggle to rebuild."
  },
  "CONGRESS PASSES $5 TRILLION EMERGENCY RELIEF BILL": {
    title: "Congress approves $5 trillion in disaster aid",
    summary: "Emergency money can help families pay bills and businesses reopen. That gives shops and suppliers a chance to start making sales again."
  },
  "GOLD RESERVES RUNNING LOW AT MAJOR MINTS": {
    title: "Major mints run low on gold",
    summary: "Mints need gold to make bars and coins. If buyers keep placing orders while supplies run low, they may have to pay more."
  },
  "RECONSTRUCTION EFFORTS BEGIN — DEFENSE CONTRACTORS MOBILIZE": {
    title: "Defense companies join the rebuilding effort",
    summary: "The government needs equipment and crews to restore damaged areas. Companies that win those contracts could earn more for years."
  },
  "SECOND ERUPTION REPORTED — GEOLOGISTS WARN OF WORSE TO COME": {
    title: "Reports point to a second eruption",
    summary: "Fresh ash could delay repairs and keep roads closed longer. More shortages would put pressure on food and fuel prices."
  },
  "GLOBAL FOOD CRISIS — UN CALLS EMERGENCY SESSION": {
    title: "UN calls urgent talks on food shortages",
    summary: "Failed harvests are leaving countries short of food. Buyers competing for a smaller supply can push crop prices higher."
  },
  "ASH CLOUD REACHES EUROPE — GLOBAL TRADE AT STANDSTILL": {
    title: "Ash reaches Europe and stalls world trade",
    summary: "More flights are grounded as the ash spreads. Exporters may miss sales while buyers pay more for goods already nearby."
  },
  "BITCOIN SURGES AS DOLLAR CONFIDENCE CRUMBLES": {
    title: "Bitcoin jumps as trust in the dollar falls",
    summary: "Some investors are moving savings out of dollars and into Bitcoin. The extra buying can lift its price even when stocks are struggling."
  },
  "TRUST IN US DOLLAR CRUMBLING — INVESTORS FLEE TO HARD ASSETS": {
    title: "Investors trade dollars for gold and other goods",
    summary: "People fear their cash will buy less in the future. Demand for gold can rise as savers look for something that might hold its value."
  },
  "VOLCANIC ACTIVITY SUBSIDING — SCIENTISTS CAUTIOUSLY OPTIMISTIC": {
    title: "Yellowstone starts to quiet down",
    summary: "Scientists are seeing fewer signs of another eruption. A longer calm spell could let businesses reopen and deliveries resume."
  },
  "MARKETS ATTEMPT RECOVERY — DEAD CAT BOUNCE OR REAL BOTTOM?": {
    title: "Stocks start to recover after the crash",
    summary: "Some traders are buying shares at much lower prices. A single day of gains doesn’t tell us whether the recovery will last."
  },
  "RECONSTRUCTION MEGA-SPENDING BILL — $10 TRILLION INFRASTRUCTURE": {
    title: "Congress backs $10 trillion for rebuilding",
    summary: "Repairing roads, buildings and power lines will take years. Contractors and suppliers now have a better chance of winning large orders."
  },
  "LITHIUM DEMAND SURGES FOR EMERGENCY INFRASTRUCTURE": {
    title: "Rebuilding crews need more lithium",
    summary: "Emergency power systems use large batteries to store electricity. The rush to build them is increasing demand for lithium."
  },
  "NEW NORMAL — MARKETS STABILIZE AT MUCH LOWER LEVELS": {
    title: "Prices settle well below their old highs",
    summary: "The big daily swings are slowing down. Investors who bought before the eruption may still be facing losses."
  },
  "MARKETS CLOSE — ASH SETTLES, REBUILDING BEGINS": {
    title: "Markets close as rebuilding begins",
    summary: "Businesses are starting to reopen as the ash clears. A return to work could help sales recover, even though much of the damage remains."
  },

  // SCRIPTED GAME 2 — World War III

  "MARKETS OPEN — LIGHT VOLUME, TRADERS OPTIMISTIC": {
    title: "Traders start cautiously but expect gains",
    summary: "Few people have placed orders so far. Traders may be waiting for stronger evidence before committing more money."
  },
  "CORPORATE EARNINGS SEASON KICKS OFF — ANALYSTS OPTIMISTIC": {
    title: "Companies start reporting profits this week",
    summary: "Investors expect a good quarter. Even a profitable business can see its shares fall if it earns less than buyers expected."
  },
  "TRADE TALKS BETWEEN US AND EU MAKING PROGRESS": {
    title: "US and Europe make progress on trade talks",
    summary: "A deal could make it cheaper to sell goods across the Atlantic. Exporters may benefit if negotiators settle the remaining issues."
  },
  "TECH EARNINGS SEASON BEGINS — MIXED RESULTS": {
    title: "Tech companies report mixed profits",
    summary: "Some companies earned more than expected and others fell short. Their shares can move in opposite directions and leave the NASDAQ little changed."
  },
  "SATELLITE IMAGERY SHOWS UNUSUAL RUSSIAN MILITARY BUILDUP NEAR BALTICS": {
    title: "Satellites spot Russian troops near the Baltic states",
    summary: "A military buildup could threaten local ports and trade routes. Governments may order more equipment if tensions grow."
  },
  "OIL INVENTORIES LOWER THAN EXPECTED": {
    title: "Oil supplies in storage fall short of forecasts",
    summary: "There’s less oil in reserve than traders expected. Buyers may pay more for the barrels still available."
  },
  "RUSSIA MOBILIZES 200,000 TROOPS NEAR BALTIC STATES": {
    title: "Russia sends 200,000 troops toward the Baltic states",
    summary: "Nearby countries may need more military supplies. Traders also fear fighting could delay fuel shipments through the region."
  },
  "NATO CALLS EMERGENCY SUMMIT — ARTICLE 5 DISCUSSIONS": {
    title: "NATO meets to discuss defending its members",
    summary: "Members are discussing whether an attack on one country would require help from the others. A wider conflict could mean more military orders."
  },
  "DEFENSE CONTRACTOR SHARES HIT ALL-TIME HIGHS ACROSS THE BOARD": {
    title: "Defense stocks hit record highs",
    summary: "Investors expect governments to order more weapons and equipment. Those hopes are lifting shares before the contracts arrive."
  },
  "DIPLOMATIC TALKS FAIL — RUSSIA ISSUES ULTIMATUM TO LATVIA": {
    title: "Russia issues demands to Latvia after talks fail",
    summary: "The two sides couldn’t reach a deal. A greater chance of fighting could push up the cost of shipping fuel through the region."
  },
  "TURKEY CLOSES BOSPHORUS STRAIT": {
    title: "Turkey closes a key shipping route",
    summary: "The Bosphorus connects the Black Sea to other shipping lanes. Tankers caught behind the closure can’t deliver their oil on time."
  },
  "RUSSIAN FORCES CROSS LATVIAN BORDER — WAR IN EUROPE": {
    title: "Russian forces enter Latvia",
    summary: "Fighting in Europe puts trade routes at risk. Governments may need more weapons while investors seek shelter in gold."
  },
  "NATO ACTIVATES ARTICLE 5 — ALL MEMBER STATES AT WAR WITH RUSSIA": {
    title: "NATO members join the war against Russia",
    summary: "NATO members have agreed to defend Latvia together. More countries fighting means more military orders and a greater threat to trade."
  },
  "EUROPEAN MARKETS HALTED — CIRCUIT BREAKERS TRIGGERED": {
    title: "Europe pauses trading after sharp price falls",
    summary: "Exchanges automatically paused trading because prices fell too quickly. Orders can build up during the pause, so prices may jump when trading restarts."
  },
  "DOCKWORKERS STRIKE SHUTS DOWN 30 PORTS": {
    title: "Dockworkers shut down 30 ports",
    summary: "Ships can’t unload while workers are on strike. Coffee and other imports may be harder to find until the ports reopen."
  },
  "ENERGY CRISIS — OIL SURGES AS RUSSIAN SUPPLY CUT OFF": {
    title: "Oil jumps as Russian deliveries stop",
    summary: "Buyers have to replace the missing Russian oil. Competition for supplies from other countries can drive prices higher."
  },
  "UNCONFIRMED: CHINESE NAVAL FORCES MASSING IN SOUTH CHINA SEA": {
    title: "Reports suggest China is moving warships into position",
    summary: "The reports are still unconfirmed. Fighting in the South China Sea could delay shipments of chips and fuel."
  },
  "SANCTIONS DEVASTATE GLOBAL SUPPLY CHAINS — RECESSION WARNINGS": {
    title: "Trade restrictions raise fears of a recession",
    summary: "New restrictions make it harder for factories to get parts. If enough businesses cut production and jobs, the whole economy could shrink."
  },
  "SHIPPING CRISIS: COFFEE CONTAINERS STRANDED": {
    title: "Coffee shipments get stuck at sea",
    summary: "Containers full of coffee can’t reach their destinations. Roasters may pay more for beans they can get right away."
  },
  "CHINA LAUNCHES INVASION OF TAIWAN — TWO-FRONT WORLD WAR": {
    title: "China invades Taiwan as war spreads",
    summary: "Taiwan supplies chips used in phones, cars and computers. Fighting can cut off those supplies and raise demand for military equipment."
  },
  "SEMICONDUCTOR SUPPLY DESTROYED — CHIP SHORTAGE CATASTROPHIC": {
    title: "War cuts off vital computer chip supplies",
    summary: "Without chips, companies can’t finish cars, computers or servers. Fewer products to sell could mean lower profits for tech companies."
  },
  "GOLD HITS ALL-TIME HIGH — SAFE HAVEN DEMAND UNPRECEDENTED": {
    title: "Gold hits a record as investors seek safety",
    summary: "Wartime losses have pushed buyers to look beyond stocks. More of them are choosing gold because they hope it will hold its value."
  },
  "CENTRAL BANKS BUYING RECORD GOLD — DE-DOLLARIZATION ACCELERATES": {
    title: "Central banks buy record amounts of gold",
    summary: "Banks are keeping less of their savings in US dollars. Shifting even a small share of those reserves into gold can create huge orders."
  },
  "UN EMERGENCY SESSION — CEASEFIRE RESOLUTION VETOED BY RUSSIA AND CHINA": {
    title: "Russia and China block a UN ceasefire proposal",
    summary: "The vote failed to secure a pause in fighting. Oil deliveries and chip shipments could face delays for longer."
  },
  "CYBER MERCENARY GROUP HACKS 40 CENTRAL BANKS": {
    title: "Hackers break into 40 central banks",
    summary: "People worry that payments and bank transfers could be disrupted. Some are turning to gold or Bitcoin to keep money outside the banking system."
  },
  "NUCLEAR THREAT LEVEL RAISED — DEFCON 2": {
    title: "US raises military alert over nuclear threat",
    summary: "The military is preparing for a possible escalation. Investors worried about a wider war may sell shares and move into gold."
  },
  "SOURCES: MICROSTRATEGY FACING MARGIN CALL ON MASSIVE BTC POSITION": {
    title: "MicroStrategy may have to sell Bitcoin",
    summary: "The company may need more cash to cover money it borrowed. Selling a large amount of Bitcoin at once could push the price down."
  },
  "BITCOIN SURGES AS ALTERNATIVE SAFE HAVEN — \"DIGITAL GOLD\"": {
    title: "Buyers turn to Bitcoin as war fears grow",
    summary: "Some savers want assets they can move without a bank. That demand can raise Bitcoin’s price even though it can still swing sharply."
  },
  "MICROSTRATEGY AVOIDS MARGIN CALL — SECURES EMERGENCY FUNDING": {
    title: "Emergency loan helps MicroStrategy keep its Bitcoin",
    summary: "The company found cash to meet its lenders’ demands. Traders now have less reason to worry about a huge Bitcoin sale."
  },
  "BACKCHANNEL TALKS — US AND CHINA AGREE TO SECRET NEGOTIATIONS": {
    title: "US and China agree to private peace talks",
    summary: "Negotiators have opened a way to discuss ending the fighting. A deal could help chip shipments resume, but talks may still fail."
  },
  "CEASEFIRE IN BALTICS — RUSSIA AGREES TO WITHDRAW FROM LATVIA": {
    title: "Russia agrees to leave Latvia as fighting pauses",
    summary: "A ceasefire could make Baltic ports safer for ships. If fuel deliveries restart, buyers may no longer need to pay extra for scarce oil."
  },
  "TRADERS RUSHING BACK INTO TECH — \"THE WAR IS OVER\" NARRATIVE": {
    title: "Traders buy tech stocks on hopes of peace",
    summary: "Buyers expect factories to get the chips they need again. Those gains could fade if talks break down or deliveries stay slow."
  },
  "TAIWAN STRAIT CEASEFIRE — CHINA PULLS BACK NAVAL FORCES": {
    title: "China pulls back warships under Taiwan ceasefire",
    summary: "Ships could soon carry computer chips through the strait again. Reliable supplies would help tech companies fill orders."
  },
  "RECONSTRUCTION BEGINS — MASSIVE DEFENSE SPENDING CONTINUES": {
    title: "Governments keep spending on defense as rebuilding starts",
    summary: "Restocking equipment and repairing damage both cost money. Defense contractors could keep getting orders even after fighting slows."
  },
  "CENTRAL BANKS ANNOUNCE COORDINATED RATE CUTS": {
    title: "Central banks cut interest rates together",
    summary: "Cheaper loans can help companies rebuild and expand. Investors may buy stocks if they expect that spending to lift profits."
  },
  "SEMICONDUCTOR REBUILDING — TSMC ANNOUNCES NEW FABS IN US AND JAPAN": {
    title: "TSMC plans chip factories in the US and Japan",
    summary: "The chipmaker wants to produce more chips outside Taiwan. That could make future disruptions less damaging for tech companies."
  },
  "POST-WAR COMMODITY UNWIND — OIL CRASHES BACK": {
    title: "Oil falls as wartime shipping delays ease",
    summary: "More barrels are getting to buyers on time. Buyers no longer need to pay as much extra to secure a delivery."
  },
  "MASSIVE SHORT SQUEEZE — BEARS TRAPPED IN RECOVERY RALLY": {
    title: "Traders betting on a fall rush to buy stocks",
    summary: "Traders who sold borrowed shares must buy them back. When prices rise, many buy at once to limit losses, pushing prices even higher."
  },
  "GLOBAL MARKETS RECOVERING — BEST WEEK IN HISTORY": {
    title: "World markets record their best week ever",
    summary: "Investors are buying again as the conflict eases. A large percentage gain after a crash can still leave prices below where they started."
  },
  "NEW WORLD ORDER — NATO EXPANDS, DEFENSE BUDGETS TRIPLE": {
    title: "NATO grows as defense budgets triple",
    summary: "More members are committing money to military equipment. That could bring a wave of orders to defense companies."
  },
  "PEACE TREATY SIGNED — FORMAL END TO HOSTILITIES": {
    title: "Countries sign treaty to end the war",
    summary: "Companies can start planning around safer trade routes. Investors may return to stocks they sold when war broke out."
  },
  "MARKETS STABILIZE — NEW NORMAL TAKES SHAPE": {
    title: "Markets settle as trade resumes",
    summary: "Prices are moving less sharply as supplies become more predictable. Businesses can plan new orders with less fear of sudden shortages."
  },
  "RECONSTRUCTION BOOM — INFRASTRUCTURE SPENDING AT RECORD": {
    title: "Rebuilding drives record construction spending",
    summary: "Governments are paying to restore transport and power networks. Construction companies and material suppliers stand to win new contracts."
  },
  "INSTITUTIONAL BUYERS FLOOD MARKET": {
    title: "Large investment funds return to stocks",
    summary: "Banks and pension funds are buying shares again. Their orders are large enough to lift prices across several markets at once."
  },
  "MARKETS CLOSE — SCARS REMAIN BUT HOPE RETURNS": {
    title: "Markets close on hopes of a lasting peace",
    summary: "Trade is recovering and companies are rebuilding. Some businesses still face years of repairs before sales can return to normal."
  },

  // SCRIPTED GAME 3 — The Rollercoaster

  "FDA FAST-TRACKS REVOLUTIONARY CANCER TREATMENT": {
    title: "US speeds up review of a new cancer treatment",
    summary: "The drug could reach patients sooner if the review goes well. Investors may buy biotech shares before the final decision."
  },
  "PHARMA MEGA-MERGER — LARGEST DEAL IN HISTORY ANNOUNCED": {
    title: "Two drugmakers plan the industry’s biggest merger",
    summary: "The companies want to combine their research and sales teams. The deal could make other biotech firms more attractive to buyers."
  },
  "BIOTECH ETF GOES PARABOLIC — 3RD STRAIGHT DAY OF GAINS": {
    title: "Biotech stocks jump for a third day",
    summary: "The Biotech ETF is a fund that owns shares in many drug developers. Buying shares across the industry can lift the whole fund."
  },
  "BIOTECH HEDGE FUNDS REPORT BEST QUARTER IN DECADE": {
    title: "Biotech funds have their best quarter in a decade",
    summary: "Funds that invested in drug developers made unusually large gains. Their results may attract new buyers to the same companies."
  },
  "CLINICAL TRIAL HALTED — SEVERE SIDE EFFECTS REPORTED": {
    title: "Severe side effects halt drug trial",
    summary: "The company must address safety concerns before testing can resume. A delay puts future sales at risk and can hurt biotech shares."
  },
  "FDA LAUNCHES INVESTIGATION INTO PHARMA FRAUD": {
    title: "US investigates drug companies for fraud",
    summary: "Regulators are checking whether companies misled the public. Fines or delays in drug approvals could hurt the biotech industry."
  },
  "MARKETS STABILIZE — ROTATION INTO ENERGY": {
    title: "Investors move money into energy as markets settle",
    summary: "Traders are selling some investments to buy energy instead. That can lift energy prices even when the wider market barely moves."
  },
  "REPORTS OF EXPLOSION NEAR EUROPEAN GAS PIPELINE — UNVERIFIED": {
    title: "Unconfirmed blast near European gas pipeline",
    summary: "Inspectors still need to check the pipeline. If gas supplies stop, buyers could pay more for alternative fuels such as oil."
  },
  "NORD STREAM 3 SABOTAGED — EUROPEAN ENERGY CRISIS": {
    title: "Sabotage cuts off gas supplies to Europe",
    summary: "Damage to the Nord Stream 3 pipeline leaves buyers looking for other energy sources. Extra demand could raise oil prices."
  },
  "OIL SURGES — OPEC REFUSES TO INCREASE PRODUCTION": {
    title: "Oil rises as producers refuse to pump more",
    summary: "Major oil producers have decided to keep output unchanged. Buyers looking for extra fuel must compete for the same supply."
  },
  "OIL TANKER EXPLODES IN STRAIT OF HORMUZ": {
    title: "Tanker explodes on a key oil route",
    summary: "The Strait of Hormuz carries oil to buyers around the world. Delays there could leave fewer barrels available elsewhere."
  },
  "WORST DROUGHT IN 500 YEARS — CROP FAILURES WORLDWIDE": {
    title: "Worst drought in 500 years ruins crops worldwide",
    summary: "Farms are producing less as water runs short. Coffee buyers may have to outbid one another to secure enough beans."
  },
  "ENERGY PRICES STABILIZE — STRATEGIC RESERVES RELEASED": {
    title: "Governments release stored fuel to steady prices",
    summary: "Extra fuel is reaching the market from emergency supplies. That gives buyers another source of oil while normal deliveries recover."
  },
  "TESLA PREPARING MASSIVE CYBERTRUCK RECALL OVER BATTERY DEFECT": {
    title: "Tesla may recall Cybertrucks over faulty batteries",
    summary: "Tesla could have to pay for repairs if the defect is confirmed. The cost and possible delays could hurt profits."
  },
  "TESLA CYBERTRUCK MASSIVE RECALL — BATTERY FIRES REPORTED": {
    title: "Tesla recalls Cybertrucks after battery fires",
    summary: "Tesla must fix trucks it already sold. Repairs cost money and safety worries could put off new buyers."
  },
  "BYD OVERTAKES TESLA IN GLOBAL EV SALES": {
    title: "BYD sells more electric cars than Tesla worldwide",
    summary: "A rival is winning more customers in the electric car market. Tesla may need to lower its prices to compete."
  },
  "TESLA HITS 52-WEEK LOW — IS THIS THE END?": {
    title: "Tesla shares hit their lowest price in a year",
    summary: "Investors worry about recalls and stronger competition. A cheaper share price alone doesn’t mean the business has recovered."
  },
  "TESLA UNVEILS $25K MODEL — ORDERS CRASH SERVERS": {
    title: "Orders for Tesla’s $25,000 car crash its website",
    summary: "The cheaper model is attracting more buyers than the website can handle. Filling those orders would also require more lithium for batteries."
  },
  "EV SALES SURPASS GAS VEHICLES FOR FIRST TIME": {
    title: "Electric cars outsell gas cars for the first time",
    summary: "More electric cars on the road mean more batteries to build. That helps explain why lithium and oil prices can move in opposite directions."
  },
  "TESLA RALLY CONTINUES — ANALYSTS UPGRADE TO STRONG BUY": {
    title: "Analysts expect Tesla’s gains to continue",
    summary: "More analysts think Tesla will sell enough cars to justify a higher share price. Buyers may act on that forecast before sales figures come in."
  },
  "GME MEME MANIA RETURNS — ROARING KITTY POSTS AGAIN": {
    title: "Roaring Kitty’s return revives interest in GameStop",
    summary: "An online trader known for backing GameStop has posted again. Excited fans may also buy popular crypto tokens just for the buzz."
  },
  "CRYPTO TWITTER ERUPTS — 'SHORT SQUEEZE INCOMING' TRENDING": {
    title: "Crypto traders expect a rush of forced buying",
    summary: "People betting on falling prices may have to buy coins back if prices rise. That extra buying could push prices up even faster."
  },
  "MEME STOCKS SURGE — SHORT SELLERS PANIC": {
    title: "Popular stocks jump as traders abandon bets against them",
    summary: "People who sold borrowed shares are buying them back to limit losses. Their orders add to the buying that started the rise."
  },
  "MEME BUBBLE POPS — RETAIL TRADERS LEFT HOLDING BAGS": {
    title: "Late buyers take losses as meme prices crash",
    summary: "Early buyers have started selling and new buyers aren’t keeping up. People who joined near the peak now hold coins worth much less."
  },
  "MASSIVE DEFI EXPLOIT DRAINS $2B": {
    title: "Hackers steal $2 billion from crypto apps",
    summary: "Customers may lose coins they deposited with these apps. Other users may rush to withdraw or sell their coins too."
  },
  "GOLD RUSH — CENTRAL BANKS BUYING RECORD AMOUNTS": {
    title: "Central banks buy more gold than ever",
    summary: "Central banks keep gold alongside their foreign currencies. Large purchases can leave less gold for other buyers and push prices up."
  },
  "GOLD ETFS SEE RECORD INFLOWS — BILLIONS POUR IN OVERNIGHT": {
    title: "Investors pour record sums into gold funds",
    summary: "People can buy shares in gold funds instead of storing bars at home. When demand grows, the funds may have to buy more gold."
  },
  "GOLD HITS ALL-TIME HIGH — SAFE HAVEN DEMAND SURGES": {
    title: "Gold reaches a record as buyers look for safety",
    summary: "Investors worried about losses elsewhere are buying gold. The rush can push prices higher even when mines produce the same amount."
  },
  "STUDY: LOOKING AT GOLD REDUCES ANXIETY": {
    title: "Study links looking at gold to lower anxiety",
    summary: "The story is getting people talking about gold. A catchy claim can attract attention without changing how much gold is available."
  },
  "ASTRONOMERS DETECT HIGH-METALLIC NEAR-EARTH ASTEROID — COULD CONTAIN GOLD": {
    title: "Scientists spot an asteroid that may contain gold",
    summary: "There’s no proof yet that anyone can bring the metal home. Even the possibility of a huge new supply could make buyers hesitate."
  },
  "NASA: GOLD-RICH ASTEROID APPROACHING — MINING MISSION PLANNED": {
    title: "NASA plans to mine a gold-rich asteroid",
    summary: "Traders are imagining a future with much more gold for sale. Prices can fall on that expectation years before any metal arrives."
  },
  "DEEP SEA MINING BEGINS — ALTERNATIVE MINERALS FLOODING MARKET": {
    title: "Deep-sea mining puts more metals on the market",
    summary: "New sources give buyers more choices. Existing mines may have to lower prices to compete."
  },
  "GOLD CRASHES 2ND DAY — PANIC SELLING": {
    title: "Gold falls for a second day as selling spreads",
    summary: "Falling prices are scaring more owners into selling. When sellers outnumber willing buyers, they may have to accept lower offers."
  },
  "MAJOR NATION ADOPTS BITCOIN AS LEGAL TENDER": {
    title: "A major country makes Bitcoin official money",
    summary: "People can now use Bitcoin to settle debts in that country. More shops and customers may start keeping coins for payments."
  },
  "VISA AND MASTERCARD PROCESS BITCOIN NATIVELY": {
    title: "Visa and Mastercard add direct Bitcoin payments",
    summary: "Card networks can now handle Bitcoin payments themselves. That makes it easier for shops to accept Bitcoin and gives customers more ways to spend it."
  },
  "CRYPTO RALLY ACCELERATES — MAINSTREAM ADOPTION SURGING": {
    title: "Crypto climbs as more people use it to pay",
    summary: "More businesses and customers are starting to use digital coins. New users can add to demand for Bitcoin and other cryptocurrencies."
  },
  "ETHEREUM COMPLETES MAJOR UPGRADE": {
    title: "Ethereum completes a major upgrade",
    summary: "Many crypto apps run on Ethereum. A smoother network could attract more users and increase demand for the coins those apps use."
  },
  "ALTCOINS EXPLODE — 'ALT SEASON' DECLARED": {
    title: "Smaller cryptocurrencies jump in price",
    summary: "Altcoins are cryptocurrencies other than Bitcoin. A rush of buyers can move their prices sharply because fewer people trade them."
  },
  "DEFI PROTOCOLS HIT ALL-TIME HIGH TOTAL VALUE LOCKED": {
    title: "Crypto apps hold record deposits",
    summary: "Users have put more money than ever into apps that let them lend or trade coins. That can increase demand for the tokens used in those apps."
  },
  "COORDINATED GLOBAL RATE CUTS — MARKETS EUPHORIC": {
    title: "Central banks worldwide cut borrowing costs",
    summary: "Lower interest rates make loans cheaper and savings less rewarding. Some investors may move money into stocks or crypto."
  },
  "MASSIVE SHORT SQUEEZE": {
    title: "Rising prices force more traders to buy",
    summary: "Traders who bet on a fall need to buy back what they borrowed. Their rush to limit losses can push prices up even faster."
  },
  "EVERYTHING RALLY — BEST DAY IN MARKET HISTORY": {
    title: "Markets have their best day ever",
    summary: "Buyers are returning to many different investments at once. A big gain today can still leave some prices below their earlier highs."
  },
  "SLIGHT PULLBACK — PROFIT TAKING AFTER HISTORIC RUN": {
    title: "Prices dip as investors cash in their gains",
    summary: "Some investors are selling after the record rise to keep their profits. Those sales can pull prices down even without bad news."
  },
  "MARKETS CLOSE ON A HIGH — WHAT A RIDE": {
    title: "Markets finish the month on a high",
    summary: "Buyers have returned after several sharp falls. What matters for your final score is how much your own investments are worth after debt."
  },
}
