// The app. Hash router, filter state, sorting. No network at runtime:
// every deal is imported from data.js, and every view is rendered from
// views.js. The filter state lives in the URL hash (and in memory only),
// so a filtered list can be shared and the back button works.

import { deals, VERDICTS, percentOff, saving, totals } from './data.js';
import { dealCard, dealsView, bestView, compareView, methodView, dealView, notFoundView, header, footer, MONEY } from './views.js';

const app = document.getElementById('app');

// ---- Sorting ------------------------------------------------------------
// Best first: verdict rank (new low first), then discount, then saving,
// then name. The other sorts are single-key, name as the tiebreak.
const SORTERS = {
  best: (a, b) => VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank
    || percentOff(b) - percentOff(a)
    || saving(b) - saving(a)
    || a.title.localeCompare(b.title),
  discount: (a, b) => percentOff(b) - percentOff(a) || a.title.localeCompare(b.title),
  price: (a, b) => a.price - b.price || a.title.localeCompare(b.title),
  saving: (a, b) => saving(b) - saving(a) || a.title.localeCompare(b.title),
  name: (a, b) => a.title.localeCompare(b.title),
};

export function applyFilters(list, f) {
  const q = f.q.trim().toLowerCase();
  return list.filter((d) => {
    if (q) {
      const hay = `${d.title} ${d.category} ${d.stores.map((s) => s.store).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (f.category && d.category !== f.category) return false;
    if (f.store && !d.stores.some((s) => s.store === f.store)) return false;
    if (f.minDiscount && percentOff(d) < f.minDiscount) return false;
    if (f.verdict && d.verdict !== f.verdict) return false;
    return true;
  }).sort(SORTERS[f.sort] || SORTERS.best);
}

function readFilters() {
  const form = document.getElementById('filters');
  if (!form) return { q: '', category: '', store: '', minDiscount: 0, verdict: '', sort: 'best' };
  return {
    q: form.q.value,
    category: form.category.value,
    store: form.store.value,
    minDiscount: Number(form.minDiscount.value) || 0,
    verdict: form.verdict.value,
    sort: form.sort.value,
  };
}

function renderDealsGrid() {
  const grid = document.getElementById('dealGrid');
  const count = document.getElementById('resultCount');
  const empty = document.getElementById('emptyState');
  if (!grid) return;
  const filtered = applyFilters(deals, readFilters());
  grid.innerHTML = filtered.map(dealCard).join('');
  const t = totals();
  count.textContent = `Showing ${filtered.length} of ${t.deals} deals · ${t.stores} stores · ${MONEY.format(t.totalSaving)} total savings`;
  empty.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

function clearFilters() {
  const form = document.getElementById('filters');
  if (!form) return;
  form.reset();
  renderDealsGrid();
}

function wireDeals() {
  const form = document.getElementById('filters');
  if (!form) return;
  form.addEventListener('input', renderDealsGrid);
  form.addEventListener('change', renderDealsGrid);
  form.addEventListener('submit', (e) => e.preventDefault());
  document.getElementById('clearFilters').addEventListener('click', clearFilters);
  document.getElementById('emptyClear').addEventListener('click', clearFilters);
  renderDealsGrid();
}

// ---- Router -------------------------------------------------------------
// Routes: #/ deals, #/best, #/compare, #/method, #/deal/:id. Unknown
// routes (including an unknown deal id) show the not-found page.
function render() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/');
  const route = parts[0] || '';
  let html;
  let active = 'deals';
  if (route === '') {
    html = dealsView();
  } else if (route === 'best') {
    html = bestView();
    active = 'best';
  } else if (route === 'compare') {
    html = compareView();
    active = 'compare';
  } else if (route === 'method') {
    html = methodView();
    active = 'method';
  } else if (route === 'deal') {
    const deal = deals.find((d) => d.id === parts[1]);
    html = deal ? dealView(deal) : notFoundView();
    active = 'deals';
  } else {
    html = notFoundView();
    active = 'deals';
  }
  app.innerHTML = header(active) + html + footer();
  if (route === '') wireDeals();
  window.scrollTo(0, 0);
  // Tell the screenshot tool the page is ready to capture.
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
