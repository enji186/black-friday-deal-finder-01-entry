// A deal finder: 24 verified Black Friday deals, on hash routes.
//
//   #/            the list, with search, category / store / discount filters and sorting
//   #/deal/<id>   one deal, with the evidence behind its deal signal
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { CHECKED, deals } from './data.js';
import { categoryLabel, deal, list, missing, rows } from './views.js';
import { filterDeals, sortDeals } from './filters.js';

const app = document.getElementById('app');

const filters = { q: '', category: 'all', store: 'all', minDiscount: 0, sort: 'discount' };

function visibleDeals() {
  return sortDeals(filterDeals(deals, filters, categoryLabel), filters.sort);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Finder`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = 'Black Friday Deal Finder — 24 verified deals';
    app.innerHTML = list(visibleDeals(), deals.length, filters);
    wireControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  const q = document.getElementById('q');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minDiscount = document.getElementById('minDiscount');
  const sort = document.getElementById('sort');
  if (!q) return;
  q.addEventListener('input', () => {
    filters.q = q.value;
    rerenderList();
  });
  category.addEventListener('change', () => {
    filters.category = category.value;
    rerenderList();
  });
  store.addEventListener('change', () => {
    filters.store = store.value;
    rerenderList();
  });
  minDiscount.addEventListener('change', () => {
    filters.minDiscount = Number(minDiscount.value);
    rerenderList();
  });
  sort.addEventListener('change', () => {
    filters.sort = sort.value;
    rerenderList();
  });
}

// Re-render the list without touching the search box focus: only the cards
// and the count change, so typing in the search box stays smooth.
function rerenderList() {
  const shown = visibleDeals();
  const container = app.querySelector('.deals');
  const count = app.querySelector('.count');
  if (!container || !count) {
    render();
    return;
  }
  container.innerHTML = rows(shown);
  count.innerHTML = `Showing <strong>${shown.length}</strong> of ${deals.length} verified deals · prices checked ${CHECKED}`;
}

window.addEventListener('hashchange', render);
render();
