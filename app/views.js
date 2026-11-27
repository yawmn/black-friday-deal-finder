// Views: the deal card, the five pages, and the shared header/footer.
// Every price on every page comes from data.js; nothing here fetches
// anything. Icons are inline SVG (a 24x24 category mark), never emoji.
// Prices use the same format everywhere: $1,234.56.

import { deals, VERDICTS, CATEGORIES, STORES, percentOff, saving, totals, categoryAverages, storeTable, primaryStore, storeUrl } from './data.js';
import { categoryChart } from './charts.js';

export const MONEY = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const CHECKED_LABEL = 'Checked 28 Nov 2026';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function verdictPill(v) {
  const v2 = VERDICTS[v];
  return `<span class="verdict verdict-${v.toLowerCase().replace('_', '-')}">${esc(v2.label)}</span>`;
}

// One inline SVG mark per category (24x24 viewBox), used as the card's
// picture: no external images, no emoji, the same mark on every card of
// that category.
const CATEGORY_MARKS = {
  'TVs': '<rect x="2" y="4" width="20" height="13" rx="2"/><line x1="9" y1="21" x2="15" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  'Laptops': '<rect x="3" y="4" width="18" height="11" rx="1"/><line x1="1" y1="19" x2="23" y2="19"/>',
  'Headphones': '<path d="M4 14a8 8 0 0 1 16 0"/><rect x="2" y="13" width="4" height="7" rx="1"/><rect x="18" y="13" width="4" height="7" rx="1"/>',
  'Smart home': '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  'Kitchen': '<path d="M5 3h11v7a5 5 0 0 1-11 0z"/><path d="M16 4h2a2 2 0 0 1 0 4h-2"/><line x1="8" y1="21" x2="16" y2="21"/>',
  'Home / vacuum': '<path d="M4 20l3-9h8l3 9"/><path d="M9 11V7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4"/><line x1="6" y1="20" x2="18" y2="20"/>',
  'Gaming': '<path d="M6 9h4M10 7v4"/><circle cx="15" cy="8" r="1"/><circle cx="18" cy="11" r="1"/><path d="M7 5h10a5 5 0 0 1 5 5v3a3 3 0 0 1-5.5 1.5L15 13h-6l-1.5 1.5A3 3 0 0 1 2 13v-3a5 5 0 0 1 5-5z"/>',
  'Toys': '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.8-5.4 2.8 1-6.1L3.2 9.5l6.1-.9z"/>',
  'Fashion': '<path d="M6 4l6 3 6-3 3 3-3 5-6-2-6 2-3-5z"/><path d="M6 10v9h12v-9"/>',
};
function categoryMark(category) {
  const inner = CATEGORY_MARKS[category] || CATEGORY_MARKS.Toys;
  return `<svg class="tile-mark" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export function dealCard(d) {
  const pct = percentOff(d);
  const save = saving(d);
  const store = primaryStore(d);
  const checkLine = d.source_checked && d.source_checked !== '2026-11-28'
    ? `${CHECKED_LABEL} &middot; source checked ${formatDate(d.source_checked)}`
    : CHECKED_LABEL;
  const storeLine = d.stores.length > 1
    ? `<span class="card-store">Also at ${d.stores.slice(1).map((s) => esc(s.store)).join(', ')}</span>`
    : '';
  return `<article class="deal-card" data-id="${esc(d.id)}">
    <div class="card-tile">${categoryMark(d.category)}<span class="tile-category">${esc(d.category)}</span></div>
    <div class="card-body">
      ${verdictPill(d.verdict)}
      <h3 class="card-title"><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
      <p class="card-store-line">${esc(store)}${storeLine ? ' &middot; ' + storeLine : ''}</p>
      <p class="card-price"><span class="price-now">${MONEY.format(d.price)}</span> <span class="price-was">${MONEY.format(d.was)}</span> <span class="price-off">${pct}% off</span></p>
      <p class="card-save">You save ${MONEY.format(save)}</p>
      <p class="card-reason">${esc(d.verdict_reason)}</p>
      <p class="card-checked">${checkLine}</p>
      <p class="card-actions"><a class="button" href="${esc(storeUrl(d))}" target="_blank" rel="noopener">See it at ${esc(store)}</a> <a class="link" href="#/deal/${esc(d.id)}">Details</a></p>
    </div>
  </article>`;
}

export function formatDate(iso) {
  const [y, m, day] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${day} ${months[m - 1]} ${y}`;
}

export function header(active) {
  const links = [
    ['#/', 'Deals', 'deals'],
    ['#/best', 'Best today', 'best'],
    ['#/compare', 'Compare', 'compare'],
    ['#/method', 'Method', 'method'],
  ];
  const nav = links.map(([href, label, key]) =>
    `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="masthead">
    <div class="wrap masthead-inner">
      <a class="brand" href="#/">Black Friday <span>Price Desk</span></a>
      <nav class="site-nav" aria-label="Main">${nav}</nav>
    </div>
  </header>`;
}

export function footer() {
  return `<footer class="site-footer">
    <div class="wrap">
      <p><strong>Black Friday Price Desk.</strong> 63 deals from 6 stores, price-checked 28 Nov 2026. Prices change — re-check at the store before buying. This site takes no affiliate commission and links to stores only.</p>
      <p>Built for the make.fun bounty <a href="https://make.fun/bounty/black-friday-deal-finder-01" target="_blank" rel="noopener">black-friday-deal-finder-01</a>. All prices in US dollars.</p>
    </div>
  </footer>`;
}

export function heroStats() {
  const t = totals();
  // Featured deal: the NEW LOW every roundup leads with. Compact card
  // reusing the deal-card markup/classes (pill, title, price, save,
  // reason, actions) — no tile and no checked line, because the hero
  // itself already says the list was checked 28 Nov 2026.
  const featured = deals.find((d) => d.id === 'airpods-pro-3');
  const feature = featured ? `<aside class="hero-feature" aria-label="Featured deal">
      <p class="hero-feature-kicker">Featured deal</p>
      <article class="deal-card hero-feature-card">
        <div class="card-body">
          ${verdictPill(featured.verdict)}
          <h3 class="card-title"><a href="#/deal/${esc(featured.id)}">${esc(featured.title)}</a></h3>
          <p class="card-price"><span class="price-now">${MONEY.format(featured.price)}</span> <span class="price-was">${MONEY.format(featured.was)}</span> <span class="price-off">${percentOff(featured)}% off</span></p>
          <p class="card-save">You save ${MONEY.format(saving(featured))}</p>
          <p class="card-reason">${esc(featured.verdict_reason)}</p>
          <p class="card-actions"><a class="button" href="${esc(storeUrl(featured))}" target="_blank" rel="noopener">See it at ${esc(primaryStore(featured))}</a> <a class="link" href="#/deal/${esc(featured.id)}">Details</a></p>
        </div>
      </article>
    </aside>` : '';
  return `<section class="hero" aria-label="Summary">
    <div class="wrap">
      <div class="hero-top">
        <div class="hero-copy">
          <p class="hero-kicker">Black Friday 2026 &middot; checked 28 November 2026</p>
          <h1>Every discount, checked against the real price.</h1>
          <p class="hero-dek">63 deals from 6 stores. Each one read at the store or in a deals source that names the store — and judged against its usual price, not the store's padded "was".</p>
        </div>
        ${feature}
      </div>
      <dl class="stats">
        <div class="stat"><dt>Deals checked</dt><dd>${t.deals}</dd></div>
        <div class="stat"><dt>Stores</dt><dd>${t.stores}</dd></div>
        <div class="stat"><dt>New lows</dt><dd>${t.verdictCounts.NEW_LOW}</dd></div>
        <div class="stat"><dt>Total savings</dt><dd>${MONEY.format(t.totalSaving)}</dd></div>
        <div class="stat"><dt>Average discount</dt><dd>${t.avgDiscount}%</dd></div>
      </dl>
      <p class="stats-scope">Totals count one of each of the 63 deals, using the lowest price where a deal is sold at several stores. ${t.listings} store listings in all.</p>
    </div>
  </section>`;
}

export function filterBar() {
  const catOpts = CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  const storeOpts = STORES.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
  return `<search><form class="filters" id="filters" aria-label="Filter deals">
    <div class="field field-search">
      <label for="q">Search</label>
      <input id="q" name="q" type="search" placeholder="Product, store or category" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search">
    </div>
    <div class="field">
      <label for="category">Category</label>
      <select id="category" name="category"><option value="">All categories</option>${catOpts}</select>
    </div>
    <div class="field">
      <label for="store">Store</label>
      <select id="store" name="store"><option value="">All stores</option>${storeOpts}</select>
    </div>
    <div class="field">
      <label for="minDiscount">Min. discount</label>
      <select id="minDiscount" name="minDiscount">
        <option value="0">Any</option><option value="20">20%+</option><option value="30">30%+</option><option value="40">40%+</option><option value="50">50%+</option>
      </select>
    </div>
    <div class="field">
      <label for="verdict">Verdict</label>
      <select id="verdict" name="verdict">
        <option value="">All verdicts</option><option value="NEW_LOW">New low</option><option value="STRONG">Strong</option><option value="ROUTINE">Routine</option><option value="SMALL">Small discount</option>
      </select>
    </div>
    <div class="field">
      <label for="sort">Sort</label>
      <select id="sort" name="sort">
        <option value="best">Best first</option><option value="discount">Biggest discount</option><option value="price">Lowest price</option><option value="saving">Biggest saving</option><option value="name">A&ndash;Z</option>
      </select>
    </div>
    <button class="button button-secondary" type="button" id="clearFilters">Clear filters</button>
  </form></search>`;
}

export function dealsView() {
  // The hero is a sibling of <main>, not a child of .wrap: its black
  // background must span the full viewport width (like the masthead),
  // while the inner content keeps the 1200px wrap alignment.
  return `${heroStats()}
  <main class="wrap" id="main-content" tabindex="-1">
    <h2 class="section-title">All deals</h2>
    ${filterBar()}
    <p class="result-count" id="resultCount" aria-live="polite"></p>
    <div class="deal-grid" id="dealGrid"></div>
    <p class="empty-state" id="emptyState" hidden>No deals match — try a different search or clear the filters. <button class="button button-secondary" type="button" id="emptyClear">Clear filters</button></p>
  </main>`;
}

export function bestView() {
  const t = totals();
  const ranked = [...deals]
    .filter((d) => d.verdict === 'NEW_LOW' || d.verdict === 'STRONG')
    .sort((a, b) => VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank || percentOff(b) - percentOff(a) || saving(b) - saving(a) || a.title.localeCompare(b.title));
  const cards = ranked.map((d) => {
    const why = d.verdict === 'NEW_LOW'
      ? `Why it wins: the lowest price ever tracked for this product — ${MONEY.format(saving(d))} saved.`
      : `Why it wins: ${percentOff(d)}% off, ${MONEY.format(saving(d))} saved, verified at ${esc(primaryStore(d))}.`;
    return dealCard(d).replace('</article>', `<p class="card-why">${why}</p></article>`);
  }).join('');
  return `<main class="wrap" id="main-content" tabindex="-1">
    <section class="page-intro">
      <h1>Best today</h1>
      <p>The ${ranked.length} deals worth buying first: ${t.verdictCounts.NEW_LOW} new lows and ${t.verdictCounts.STRONG} strong prices, ranked by verdict, then by discount. Every price checked 28 Nov 2026.</p>
    </section>
    <div class="deal-grid">${cards}</div>
  </main>`;
}

export function compareView() {
  const multi = deals.filter((d) => d.stores.length > 1);
  // One column per store that sells any multi-store deal, in the order
  // the stores first appear. Every row renders a cell per column (a dash
  // where that store does not sell the product), so prices never slide
  // under the wrong store's heading.
  const cols = [...new Set(multi.flatMap((d) => d.stores.map((s) => s.store)))];
  const rows = multi.map((d) => {
    const cells = cols.map((col) => {
      const s = d.stores.find((x) => x.store === col);
      if (!s) return '<td>&mdash;</td>';
      const best = s.store === primaryStore(d);
      return `<td${best ? ' class="best-price"' : ''}>${esc(s.store)}<br><strong>${MONEY.format(d.price)}</strong>${best ? ' &larr; best' : ''}</td>`;
    }).join('');
    return `<tr><th scope="row"><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a><br><span class="muted">usual ${MONEY.format(d.was)} &middot; save ${MONEY.format(saving(d))}</span></th>${cells}</tr>`;
  }).join('');
  const storeRows = storeTable().map((r) =>
    `<tr><td>${esc(r.store)}</td><td>${r.listings}</td><td>${r.unique}</td><td>${r.avg}%</td><td>${r.newLows}</td></tr>`).join('');
  return `<main class="wrap" id="main-content" tabindex="-1">
    <section class="page-intro">
      <h1>Compare</h1>
      <p>Two deals are sold at more than one store — and both cost the same everywhere. The chart below shows the average discount by category, and the table shows how each store stacks up.</p>
    </section>
    <h2 class="section-title">Same product, several stores</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="multiTitle">
      <table class="compare-table">
        <caption id="multiTitle">Deals sold at more than one store, with each store's price</caption>
        <thead><tr><th scope="col">Product</th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr>
        ${rows}
      </table>
    </div>
    <p class="note">Every other deal in this list is sold at one store only, so there is nothing to compare — that is why only two rows are here.</p>
    <h2 class="section-title">Average discount by category</h2>
    ${categoryChart(categoryAverages())}
    <h2 class="section-title">Store balance</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="storeTitle">
      <table class="compare-table">
        <caption id="storeTitle">Listings, unique products, average discount and new lows per store</caption>
        <thead><tr><th scope="col">Store</th><th scope="col">Listings</th><th scope="col">Unique products</th><th scope="col">Avg discount</th><th scope="col">New lows</th></tr></thead>
        <tbody>${storeRows}</tbody>
      </table>
    </div>
  </main>`;
}

export function methodView() {
  return `<main class="wrap" id="main-content" tabindex="-1">
    <section class="page-intro">
      <h1>Method</h1>
      <p>How each price was checked, what the verdicts mean, and what this list does not do.</p>
    </section>
    <section class="method-block">
      <h2>How a price was checked</h2>
      <ol>
        <li>Every price was read from the real store's product page or from a deals source that names the store — between 20 and 28 Nov 2026, the Black Friday weekend. No price here is a guess.</li>
        <li>Where the store page could be read directly, the card links to that page. Where it could not, the card links to the store's own search for that exact product, and the source is named on the deal's detail page.</li>
        <li>The "usual" price is the price the product normally sells for — not the store's padded "was". Where the usual price is the retailer's own comparison or reference value (the TCL TV's $1,999.99, the Dyson V9's $599.99 regular price, the Acer Aspire 16 AI's $799.99 Amazon reference price, and the Echo Dot Max's $119.99 Amazon list against its $99.99 launch price), the card says so.</li>
        <li>Three smart-home prices come from a source that checked the store page on 24 Nov; the Nest Thermostat price was re-confirmed on Google Store's page on 28 Nov. A few other prices come from sources that checked the store on 20–26 Nov (Bose QuietComfort 1st gen, KitchenAid Artisan, Vitamix 5200, Acer Aspire 16 AI, Sony WH-1000XM6, Echo Dot Max); each was re-confirmed by a second source at build on 28 Nov. Prices move hourly over Black Friday — re-check at the store before buying.</li>
      </ol>
    </section>
    <section class="method-block">
      <h2>What the verdicts mean</h2>
      <dl class="verdict-list">
        <dt>${verdictPill('NEW_LOW')} New low</dt><dd>A source states this is the lowest price ever tracked for the product. Three deals qualify.</dd>
        <dt>${verdictPill('STRONG')} Strong</dt><dd>40% or more off, verified at the store. Forty-three deals qualify.</dd>
        <dt>${verdictPill('ROUTINE')} Routine</dt><dd>20–39% off — a real discount, but an ordinary Black Friday one. Fourteen deals.</dd>
        <dt>${verdictPill('SMALL')} Small discount</dt><dd>Under 20% off — a real deal, just a small one. Three deals.</dd>
      </dl>
      <p>No deal in this list was found to be inflated — a price higher than its usual price. If one had been, it would be listed as inflated, not hidden.</p>
    </section>
    <section class="method-block">
      <h2>What was left out</h2>
      <ul>
        <li><strong>PS5 and Xbox consoles:</strong> there is no console discount in 2026. The Switch 2 bundle is the only console deal here, and only 9% off.</li>
        <li><strong>Samsung Galaxy S26 FE:</strong> sources conflicted on the configuration and price, so it was left out rather than listed with a wrong price.</li>
        <li><strong>Bose QuietComfort at Target, $169.99:</strong> a second Target listing showed $219.99 for the same model, so the Target price was not trusted; the Amazon price ($199) is the one listed.</li>
      </ul>
    </section>
    <section class="method-block">
      <h2>Sources</h2>
      <ul>
        <li>Store product pages: Walmart, Best Buy, Target, Google Store, Nordstrom Rack (read 28 Nov 2026).</li>
        <li>9to5Toys Black Friday hub and Best Buy main event, 26–27 Nov 2026.</li>
        <li>Thurrott, TradingView / Benzinga, Mashable, Sun Report, PopSci, DigitalCitizen, DealNews, Consequence, 2ndShift, HomeAutomationWeekly, QRazy Deals live check — all 24–27 Nov 2026, each naming the store it checked.</li>
        <li>The full source for each deal is named on its detail page.</li>
      </ul>
    </section>
    <section class="method-block">
      <h2>Limits</h2>
      <ul>
        <li>Prices move hourly over Black Friday weekend; a price checked at 02:00 may be gone by noon. Every card shows when it was checked.</li>
        <li>Stock was not verified for every deal — a price can be real and the item still sold out.</li>
        <li>This site takes no affiliate commission. Links go to the store, and no link carries a referral tag.</li>
      </ul>
    </section>
  </main>`;
}

export function dealView(d) {
  const pct = percentOff(d);
  const save = saving(d);
  const store = primaryStore(d);
  const checkLine = d.source_checked && d.source_checked !== '2026-11-28'
    ? `${CHECKED_LABEL} &middot; source checked ${formatDate(d.source_checked)}`
    : CHECKED_LABEL;
  const detailCheckLine = checkLine.replace(/^Checked /, '');
  const storeLinks = d.stores.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.store)} — ${MONEY.format(d.price)}</a></li>`).join('');
  const related = deals.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  const relatedHtml = related.length
    ? `<section class="related"><h2>More in ${esc(d.category)}</h2><div class="deal-grid">${related.map(dealCard).join('')}</div></section>`
    : '';
  return `<main class="wrap" id="main-content" tabindex="-1">
    <p class="breadcrumb"><a href="#/">&larr; All deals</a> &middot; ${esc(d.category)}</p>
    <article class="deal-detail">
      ${verdictPill(d.verdict)}
      <h1>${esc(d.title)}</h1>
      <p class="detail-price"><span class="price-now big">${MONEY.format(d.price)}</span> <span class="price-was">${MONEY.format(d.was)}</span> <span class="price-off">${pct}% off</span></p>
      <p class="detail-save">You save ${MONEY.format(save)} against the usual price.</p>
      <p class="detail-reason"><strong>Verdict: ${esc(VERDICTS[d.verdict].label)}.</strong> ${esc(d.verdict_reason)}</p>
      <p class="detail-verdict-change">This verdict holds at ${MONEY.format(d.price)} against a usual price of ${MONEY.format(d.was)}. If the sale price rises, or a lower price appears elsewhere, the verdict changes — re-check at the store before buying.</p>
      <dl class="detail-facts">
        <div><dt>Store${d.stores.length > 1 ? 's' : ''}</dt><dd>${esc(d.stores.map((s) => s.store).join(', '))}</dd></div>
        <div><dt>Checked</dt><dd>${detailCheckLine}</dd></div>
        <div><dt>Source</dt><dd>${esc(d.source)}</dd></div>
        ${d.ends ? `<div><dt>Sale ends</dt><dd>${esc(d.ends.replace(/^Ends /, ''))}</dd></div>` : ''}
      </dl>
      <h2>Buy it</h2>
      <ul class="store-links">${storeLinks}</ul>
      <p class="note">Links go to the store's product page, or to the store's search for this exact product where the product page could not be read directly. No affiliate links.</p>
    </article>
    ${relatedHtml}
  </main>`;
}

export function notFoundView() {
  return `<main class="wrap" id="main-content" tabindex="-1">
    <section class="page-intro">
      <h1>Page not found</h1>
      <p>This deal or page doesn't exist. <a href="#/">Back to all deals</a>.</p>
    </section>
  </main>`;
}
