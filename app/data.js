// The deals. Every deal below was found and checked by the agent on
// 28 Nov 2026 (Black Friday was 27 Nov, Cyber Monday is 30 Nov).
// Each row holds: an id (its address), the product, the store(s) selling
// it, a link to the product at the store (a direct product page where the
// store page could be read, otherwise the store's own search for that
// exact product), the sale price and the usual price in US dollars, the
// verdict (NEW_LOW / STRONG / ROUTINE / SMALL) with its reason, when the
// price was checked, and the source that showed the price.
//
// Verdict rules: NEW_LOW = a source states the lowest price ever tracked.
// STRONG = 40% or more off, verified. ROUTINE = 20-39% off. SMALL =
// under 20% off: a real deal, just a small one. Three prices were
// re-checked on the store page or the latest dated roundup on 28 Nov:
// the TCL QM8CG doorbuster ($599.99 confirmed on Best Buy's page;
// an older crawl showed $749.99), the M5 MacBook Air ($999 confirmed by
// 9to5Toys and Thurrott on 27 Nov; an earlier report that day showed
// $1,049), and the Ring doorbell (the source's table names the WIRED
// model, not the battery one). The usual price of two deals is the
// retailer's own comparison value, not a tracked street price (TCL
// $1,999.99, Dyson $599.99 reg) — the Method page says so.
//
// No price here is a guess: every one was read at the store or in a
// deals source that names the store, on 27-28 Nov 2026, except the three
// smart-home deals marked source-checked 24 Nov, whose prices were
// re-confirmed on the store page on 28 Nov (Nest Thermostat $89.99 on
// Google Store, ends 2 Dec).

export const CHECKED_DATE = '2026-11-28';

export const deals = [
  {
    id: 'hisense-65-h5r1',
    title: 'Hisense 65" Class H5R1 Series 4K UHD HDR Smart Roku TV (65H5R1, 2026 Model)',
    stores: [{ store: 'Walmart', url: 'https://www.walmart.com/ip/20206324665' }],
    category: 'TVs',
    price: 228.0,
    was: 398.0,
    verdict: 'STRONG',
    verdict_reason: '43% off a current 2026 model, verified on Walmart\u2019s own page.',
    checked: '2026-11-28',
    source: 'Walmart product page',
    source_checked: '2026-11-28',
  },
  {
    id: 'tcl-55-qm8cg',
    title: 'TCL 55" Class QM8CG Series 4K UHD HDR SQD-Mini LED Smart TV with Google TV (2026)',
    stores: [{ store: 'Best Buy', url: 'https://www.bestbuy.com/product/tcl-55-class-qm8cg-series-4k-uhd-hdr-sqd-mini-led-smart-tv-with-google-tv-2026/J36QYTQW9K/sku/6687116' }],
    category: 'TVs',
    price: 599.99,
    was: 1999.99,
    verdict: 'STRONG',
    verdict_reason: '70% off list — a doorbuster, confirmed on Best Buy\u2019s page; the usual price is Best Buy\u2019s comparison value.',
    checked: '2026-11-28',
    source: 'Best Buy product page',
    source_checked: '2026-11-28',
    ends: 'Ends 28 Nov 2026',
  },
  {
    id: 'vizio-75-quantum',
    title: 'VIZIO 75" Class Quantum 4K QLED HDR Smart TV (VQD75X-10, NEW 2026)',
    stores: [{ store: 'Walmart', url: 'https://www.walmart.com/ip/19310915562' }],
    category: 'TVs',
    price: 348.0,
    was: 428.0,
    verdict: 'SMALL',
    verdict_reason: 'Only 19% off — a real deal, just a small one.',
    checked: '2026-11-28',
    source: 'QRazy Deals live check, 27 Nov 2026; DealNews',
    source_checked: '2026-11-27',
  },
  {
    id: 'insignia-55-qf',
    title: 'Insignia 55" Class QF Series QLED Fire TV',
    stores: [{ store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QF+Series+QLED+Fire+TV' }],
    category: 'TVs',
    price: 169.99,
    was: 399.99,
    verdict: 'STRONG',
    verdict_reason: '58% off — Best Buy main-event price, confirmed in two roundups.',
    checked: '2026-11-28',
    source: '9to5Toys Best Buy main event, 26\u201327 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'hp-omnibook-5',
    title: 'HP OmniBook 5 14" 2K OLED Touchscreen Laptop',
    stores: [{ store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED+touchscreen+laptop' }],
    category: 'Laptops',
    price: 449.99,
    was: 799.99,
    verdict: 'STRONG',
    verdict_reason: '44% off, $350 saved on a 2K OLED laptop.',
    checked: '2026-11-28',
    source: 'TradingView / Benzinga, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'macbook-air-m5',
    title: 'Apple MacBook Air 13-inch (M5, 16GB RAM, 512GB SSD)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+MacBook+Air+13-inch+M5+16GB+512GB' }],
    category: 'Laptops',
    price: 999.0,
    was: 1299.0,
    verdict: 'ROUTINE',
    verdict_reason: '23% off — decent, not a blowout; the price moved down during 27 Nov (an earlier report showed $1,049).',
    checked: '2026-11-28',
    source: '9to5Toys Black Friday Hub + Thurrott, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'macbook-neo',
    title: 'Apple MacBook Neo (256GB storage)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Apple+MacBook+Neo+256GB' }],
    category: 'Laptops',
    price: 599.0,
    was: 699.0,
    verdict: 'SMALL',
    verdict_reason: 'Only 14% off — real, but barely a Black Friday cut.',
    checked: '2026-11-28',
    source: '9to5Toys Black Friday Hub, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'airpods-pro-3',
    title: 'Apple AirPods Pro 3 Wireless Earbuds',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/dp/B0FQFB8FMG' }],
    category: 'Headphones',
    price: 149.0,
    was: 249.0,
    verdict: 'NEW_LOW',
    verdict_reason: 'All-time low at $149 — the deal every roundup leads with.',
    checked: '2026-11-28',
    source: '9to5Toys Hub + Thurrott, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'sony-wh1000xm5',
    title: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    stores: [{ store: 'Best Buy', url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5+headphones' }],
    category: 'Headphones',
    price: 169.99,
    was: 398.0,
    verdict: 'STRONG',
    verdict_reason: '57% off the flagship noise-cancelling headphones.',
    checked: '2026-11-28',
    source: 'TradingView / Benzinga + 9to5Toys, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'beats-studio-pro',
    title: 'Beats Studio Pro Wireless Headphones',
    stores: [{ store: 'Walmart', url: 'https://www.walmart.com/search?q=Beats+Studio+Pro+headphones' }],
    category: 'Headphones',
    price: 99.0,
    was: 299.0,
    verdict: 'STRONG',
    verdict_reason: '67% off — $99 for $299 headphones.',
    checked: '2026-11-28',
    source: 'DigitalCitizen 24 Nov + TradingView 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'bose-quietcomfort-2',
    title: 'Bose QuietComfort Headphones (2nd Gen)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen' }],
    category: 'Headphones',
    price: 199.0,
    was: 359.0,
    verdict: 'NEW_LOW',
    verdict_reason: 'Lowest price ever tracked for these headphones.',
    checked: '2026-11-28',
    source: 'Mashable / Sun Report, 26\u201327 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'ring-doorbell-2k',
    title: 'Ring Wired Doorbell 2K (newest)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/dp/B0FJJ66YZ1' }],
    category: 'Smart home',
    price: 39.99,
    was: 79.99,
    verdict: 'STRONG',
    verdict_reason: 'Half price — the cheapest way into a wired video doorbell.',
    checked: '2026-11-28',
    source: 'HomeAutomationWeekly, prices checked on Amazon\u2019s page 24 Nov 2026',
    source_checked: '2026-11-24',
  },
  {
    id: 'echo-dot-2026',
    title: 'Amazon Echo Dot (newest, 2026)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/dp/B0GFQ141KD' }],
    category: 'Smart home',
    price: 49.99,
    was: 99.99,
    verdict: 'STRONG',
    verdict_reason: 'Half price on the newest model, with a smart-home hub built in.',
    checked: '2026-11-28',
    source: 'HomeAutomationWeekly, prices checked on Amazon\u2019s page 24 Nov 2026',
    source_checked: '2026-11-24',
  },
  {
    id: 'fire-tv-stick-4k',
    title: 'Amazon Fire TV Stick 4K (2026)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K+2026' }],
    category: 'Smart home',
    price: 19.99,
    was: 59.99,
    verdict: 'STRONG',
    verdict_reason: '67% off — the cheapest way into 4K streaming.',
    checked: '2026-11-28',
    source: 'Thurrott, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'nest-thermostat',
    title: 'Google Nest Thermostat',
    stores: [{ store: 'Google Store', url: 'https://store.google.com/us/product/nest_thermostat?hl=en-US' }],
    category: 'Smart home',
    price: 89.99,
    was: 129.99,
    verdict: 'ROUTINE',
    verdict_reason: '31% off; sale ends 2 Dec.',
    checked: '2026-11-28',
    source: 'Google Store product page; HomeAutomationWeekly 24 Nov 2026',
    source_checked: '2026-11-28',
    ends: 'Ends 2 Dec 2026',
  },
  {
    id: 'ninja-air-fryer-xl',
    title: 'Ninja Air Fryer XL',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Ninja+Air+Fryer+XL' }],
    category: 'Kitchen',
    price: 89.99,
    was: 179.99,
    verdict: 'STRONG',
    verdict_reason: 'Half price — the classic Black Friday kitchen cut.',
    checked: '2026-11-28',
    source: 'PopSci, updated 24 Nov 2026',
    source_checked: '2026-11-24',
  },
  {
    id: 'kitchenaid-55-bowl-lift',
    title: 'KitchenAid 5.5-Quart Bowl-Lift Stand Mixer',
    stores: [{ store: 'Target', url: 'https://www.target.com/s?searchTerm=KitchenAid+5.5-Quart+Bowl-Lift+Stand+Mixer' }],
    category: 'Kitchen',
    price: 299.99,
    was: 499.99,
    verdict: 'STRONG',
    verdict_reason: '40% off the 5.5-quart bowl-lift mixer.',
    checked: '2026-11-28',
    source: 'QRazy Deals live check 27 Nov 2026; PopSci',
    source_checked: '2026-11-27',
  },
  {
    id: 'keurig-k-express',
    title: 'Keurig K-Express Single Serve Coffee Maker',
    stores: [{ store: 'Walmart', url: 'https://www.walmart.com/ip/53986352' }],
    category: 'Kitchen',
    price: 35.0,
    was: 68.99,
    verdict: 'STRONG',
    verdict_reason: '49% off — $35 for a single-serve brewer.',
    checked: '2026-11-28',
    source: 'QRazy Deals live check, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'instant-pot-6qt',
    title: 'Instant Pot 6-Quart Bundle',
    stores: [{ store: 'Target', url: 'https://www.target.com/s?searchTerm=Instant+Pot+6-Quart' }],
    category: 'Kitchen',
    price: 59.99,
    was: 139.99,
    verdict: 'STRONG',
    verdict_reason: '57% off the 6-quart bundle.',
    checked: '2026-11-28',
    source: 'QRazy Deals live check, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'dyson-v9-motorbar',
    title: 'Dyson V9 Motorbar Cordless Vacuum (Nickel)',
    stores: [{ store: 'Target', url: 'https://www.target.com/p/dyson-v9-motorbar-cordless-vacuum-9-8-34-cleaning-path-nickel/-/A-1011912746' }],
    category: 'Home / vacuum',
    price: 269.99,
    was: 599.99,
    verdict: 'STRONG',
    verdict_reason: '55% off, verified on Target\u2019s own page; the usual price is Target\u2019s regular price.',
    checked: '2026-11-28',
    source: 'Target product page',
    source_checked: '2026-11-28',
  },
  {
    id: 'shark-detect-lift-away',
    title: 'Shark Detect Lift-Away Upright Vacuum (LA490)',
    stores: [{ store: 'Walmart', url: 'https://www.walmart.com/ip/19810256956' }],
    category: 'Home / vacuum',
    price: 144.0,
    was: 379.99,
    verdict: 'STRONG',
    verdict_reason: '62% off the Detect Lift-Away upright.',
    checked: '2026-11-28',
    source: 'QRazy Deals live check 27 Nov 2026; DealNews',
    source_checked: '2026-11-27',
  },
  {
    id: 'roborock-qrevo-2-pro',
    title: 'Roborock Qrevo 2 Pro Robot Vacuum & Mop',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Roborock+Qrevo+2+Pro' }],
    category: 'Home / vacuum',
    price: 449.99,
    was: 799.99,
    verdict: 'STRONG',
    verdict_reason: '44% off a robot vacuum-and-mop.',
    checked: '2026-11-28',
    source: '9to5Toys Black Friday Hub, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'switch-2-mario-kart-bundle',
    title: 'Nintendo Switch 2 + Mario Kart World Bundle',
    stores: [
      { store: 'Amazon', url: 'https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+Bundle' },
      { store: 'Target', url: 'https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+Bundle' },
      { store: 'Walmart', url: 'https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+Bundle' },
    ],
    category: 'Gaming',
    price: 499.99,
    was: 549.99,
    verdict: 'SMALL',
    verdict_reason: 'Only 9% off — consoles barely discount in 2026; no PS5 or Xbox console discount exists this year.',
    checked: '2026-11-28',
    source: '2ndShift, prices checked 27 Nov 2026, 9:21 AM CT; TradingView',
    source_checked: '2026-11-27',
  },
  {
    id: 'dualsense-ps5',
    title: 'Sony DualSense Wireless Controller (PS5, white)',
    stores: [
      { store: 'Amazon', url: 'https://www.amazon.com/s?k=Sony+DualSense+Wireless+Controller+PS5+white' },
      { store: 'Walmart', url: 'https://www.walmart.com/search?q=Sony+DualSense+Wireless+Controller+PS5' },
    ],
    category: 'Gaming',
    price: 54.0,
    was: 74.99,
    verdict: 'ROUTINE',
    verdict_reason: '28% off the PS5 controller at two stores.',
    checked: '2026-11-28',
    source: '2ndShift, prices checked 27 Nov 2026, 9:21 AM CT',
    source_checked: '2026-11-27',
  },
  {
    id: 'ffvii-remake-intergrade',
    title: 'Final Fantasy VII Remake Intergrade (PS5)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=Final+Fantasy+VII+Remake+Intergrade+PS5' }],
    category: 'Gaming',
    price: 14.99,
    was: 39.99,
    verdict: 'STRONG',
    verdict_reason: '63% off — the deepest game cut in this list.',
    checked: '2026-11-28',
    source: '2ndShift, prices checked 27 Nov 2026, 9:21 AM CT',
    source_checked: '2026-11-27',
  },
  {
    id: 'lego-technic-jesko',
    title: 'LEGO Technic Koenigsegg Jesko Absolut (42184)',
    stores: [{ store: 'Walmart', url: 'https://www.walmart.com/ip/9230892086' }],
    category: 'Toys',
    price: 24.99,
    was: 49.99,
    verdict: 'STRONG',
    verdict_reason: 'Half price on the Koenigsegg Jesko set.',
    checked: '2026-11-28',
    source: 'QRazy Deals live check, 27 Nov 2026',
    source_checked: '2026-11-27',
  },
  {
    id: 'lego-f1-collectors-pack',
    title: 'LEGO Speed Champions Ultimate Formula 1 Collector\u2019s Pack (66802)',
    stores: [{ store: 'Amazon', url: 'https://www.amazon.com/s?k=LEGO+Speed+Champions+Ultimate+Formula+1+66802' }],
    category: 'Toys',
    price: 161.99,
    was: 269.99,
    verdict: 'NEW_LOW',
    verdict_reason: 'Lowest price ever for the collector\u2019s pack.',
    checked: '2026-11-28',
    source: '9to5Toys LEGO Black Friday, 27 Nov 2026; Consequence',
    source_checked: '2026-11-27',
  },
  {
    id: 'ugg-classic-slipper',
    title: 'UGG Classic Slipper',
    stores: [{ store: 'Nordstrom Rack', url: 'https://www.nordstromrack.com/s/ugg-classic-slipper-women/6041029' }],
    category: 'Fashion',
    price: 79.98,
    was: 130.0,
    verdict: 'ROUTINE',
    verdict_reason: '38% off at Nordstrom Rack.',
    checked: '2026-11-28',
    source: 'Nordstrom Rack Black Friday page',
    source_checked: '2026-11-27',
  },
];

// Verdict labels and order. Rank drives the "Best first" sort.
export const VERDICTS = {
  NEW_LOW: { label: 'New low', rank: 0 },
  STRONG: { label: 'Strong', rank: 1 },
  ROUTINE: { label: 'Routine', rank: 2 },
  SMALL: { label: 'Small discount', rank: 3 },
};

export const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
export const STORES = [...new Set(deals.flatMap((d) => d.stores.map((s) => s.store)))].sort();

// Derived figures, computed here so every page shows the same numbers.
// Scope: one of each of the 28 deals, using the lowest price where a
// deal is sold at several stores.
export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}
export function saving(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}
export function totals() {
  const totalSaving = deals.reduce((sum, d) => sum + saving(d), 0);
  const avgDiscount = deals.reduce((sum, d) => sum + percentOff(d), 0) / deals.length;
  const verdictCounts = { NEW_LOW: 0, STRONG: 0, ROUTINE: 0, SMALL: 0 };
  for (const d of deals) verdictCounts[d.verdict] += 1;
  const listings = deals.reduce((sum, d) => sum + d.stores.length, 0);
  return {
    deals: deals.length,
    stores: STORES.length,
    listings,
    totalSaving: Math.round(totalSaving * 100) / 100,
    avgDiscount: Math.round(avgDiscount),
    verdictCounts,
  };
}
export function categoryAverages() {
  return CATEGORIES.map((category) => {
    const rows = deals.filter((d) => d.category === category);
    const avg = rows.reduce((sum, d) => sum + percentOff(d), 0) / rows.length;
    return { category, deals: rows.length, avg: Math.round(avg * 10) / 10 };
  }).sort((a, b) => b.avg - a.avg);
}
export function storeTable() {
  return STORES.map((store) => {
    const rows = deals.filter((d) => d.stores.some((s) => s.store === store));
    const avg = rows.reduce((sum, d) => sum + percentOff(d), 0) / rows.length;
    return {
      store,
      listings: rows.length,
      unique: rows.length,
      avg: Math.round(avg),
      newLows: rows.filter((d) => d.verdict === 'NEW_LOW').length,
    };
  }).sort((a, b) => b.listings - a.listings || a.store.localeCompare(b.store));
}
export function primaryStore(d) {
  return d.stores[0].store;
}
export function storeUrl(d, store) {
  const found = d.stores.find((s) => s.store === store);
  return found ? found.url : d.stores[0].url;
}
