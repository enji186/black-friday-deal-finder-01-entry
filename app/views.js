// HTML templates for the list and the per-deal page. No network, no images:
// every visual is text and CSS. Prices and percentages come from filters.js.

import { CATEGORIES, STORES } from './data.js';
import { SIGNAL_LABEL, discountPct, money, saving } from './filters.js';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

function signalBadge(deal) {
  return `<span class="badge badge-${deal.signal}">${esc(SIGNAL_LABEL[deal.signal])}</span>`;
}

function priceLine(deal) {
  const pct = discountPct(deal);
  return `<p class="price"><strong>${money(deal.sale)}</strong>
    <span class="usual">was ${money(deal.usual)}</span>
    <span class="off">${pct}% off · save ${money(saving(deal))}</span></p>`;
}

function metaLine(deal) {
  return `<p class="meta">${esc(deal.store)} · ${esc(categoryLabel(deal.category))} ·
    checked ${esc(deal.checked)}</p>`;
}

// One deal card on the list page.
export function card(deal) {
  return `<article class="card">
    <div class="card-top">${signalBadge(deal)}<span class="store">${esc(deal.store)}</span></div>
    <h2><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h2>
    ${priceLine(deal)}
    <p class="evidence">${esc(deal.evidence)}</p>
    ${deal.note ? `<p class="note">${esc(deal.note)}</p>` : ''}
    <p class="links"><a class="detail-link" href="#/deal/${esc(deal.id)}">Why this is a deal →</a>
    <a class="store-link" href="${esc(deal.link)}" target="_blank" rel="noopener">Shop at ${esc(deal.store)} ↗</a></p>
    <p class="source">Source: ${esc(deal.source)} · checked ${esc(deal.checked)}</p>
  </article>`;
}

export function rows(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or
      lowering the minimum discount.</p>`;
  }
  return deals.map(card).join('\n');
}

// The list page: controls + the count + the cards.
export function list(deals, total, filters) {
  const f = filters || {};
  const catOptions = ['<option value="all">All categories</option>'].concat(
    CATEGORIES.map(
      (c) =>
        `<option value="${c.id}"${f.category === c.id ? ' selected' : ''}>${esc(c.label)}</option>`,
    ),
  );
  const storeOptions = ['<option value="all">All stores</option>'].concat(
    STORES.map(
      (s) => `<option value="${esc(s)}"${f.store === s ? ' selected' : ''}>${esc(s)}</option>`,
    ),
  );
  const discOptions = [0, 20, 30, 40, 50].map(
    (d) =>
      `<option value="${d}"${Number(f.minDiscount) === d ? ' selected' : ''}>${
        d === 0 ? 'Any discount' : d + '% off or more'
      }</option>`,
  );
  const sortOptions = [
    ['discount', 'Biggest discount %'],
    ['saving', 'Biggest saving ($)'],
    ['price', 'Lowest price'],
    ['newlow', 'New lows first'],
  ].map(
    ([v, label]) =>
      `<option value="${v}"${f.sort === v ? ' selected' : ''}>${label}</option>`,
  );
  return `<section class="controls" aria-label="Find a deal">
    <label>Search <input id="q" type="search" placeholder="Try “OLED”, “AirPods”, “Dyson”…" value="${esc(f.q || '')}" autocomplete="off"></label>
    <label>Category <select id="category">${catOptions.join('')}</select></label>
    <label>Store <select id="store">${storeOptions.join('')}</select></label>
    <label>Discount <select id="minDiscount">${discOptions.join('')}</select></label>
    <label>Sort <select id="sort">${sortOptions.join('')}</select></label>
  </section>
  <p class="count">Showing <strong>${deals.length}</strong> of ${total} verified deals · prices checked ${esc(
    deals.length ? deals[0].checked : 'Nov 28, 2026, 10:45 AM CST',
  )}</p>
  <div class="deals">${rows(deals)}</div>`;
}

// One deal, on its own page.
export function deal(deal) {
  return `<article class="detail">
    <p class="back"><a href="#/">← Back to all deals</a></p>
    <div class="card-top">${signalBadge(deal)}<span class="store">${esc(deal.store)}</span></div>
    <h1>${esc(deal.title)}</h1>
    ${priceLine(deal)}
    <h2>Is it really a deal?</h2>
    <p class="evidence big">${esc(deal.evidence)}</p>
    ${deal.note ? `<p class="note big">${esc(deal.note)}</p>` : ''}
    <h2>Where to buy</h2>
    <p><a class="store-link big" href="${esc(deal.link)}" target="_blank" rel="noopener">Shop this deal at ${esc(
      deal.store,
    )} ↗</a></p>
    <p class="meta">Category: ${esc(categoryLabel(deal.category))} · Store: ${esc(deal.store)}</p>
    <h2>How this was checked</h2>
    <p class="meta">Price read: ${esc(deal.checked)}.<br>
    Source: ${esc(deal.source)}.<br>
    Every price on this site was read from the store’s own product page or a deals roundup
    that names the store, on Nov 28, 2026. Prices change — confirm the price on the store
    page before you pay.</p>
  </article>`;
}

export function missing() {
  return `<p class="empty">That deal is not here. <a href="#/">Back to all deals</a>.</p>`;
}
