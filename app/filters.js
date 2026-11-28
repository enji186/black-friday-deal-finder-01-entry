// Pure deal math and filtering — no DOM here, so Node can test these directly.
// Every number shown on the page comes from these functions, never from
// a hand-typed percentage, so the % always matches the two prices.

// Discount %, rounded to the nearest whole number.
export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

// Dollars saved.
export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

// Case-insensitive match against the product name, store and category label.
export function matchesQuery(deal, q, categoryLabel) {
  if (!q) return true;
  const hay = `${deal.title} ${deal.store} ${categoryLabel}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

// Filters: { q, category ('all' or id), store ('all' or name),
//           minDiscount (0, 20, 30, 40, 50) }
export function filterDeals(deals, filters, categoryLabelOf) {
  const f = filters || {};
  const q = (f.q || '').trim();
  return deals.filter((deal) => {
    if (f.category && f.category !== 'all' && deal.category !== f.category) return false;
    if (f.store && f.store !== 'all' && deal.store !== f.store) return false;
    if (f.minDiscount && discountPct(deal) < f.minDiscount) return false;
    if (!matchesQuery(deal, q, categoryLabelOf(deal.category))) return false;
    return true;
  });
}

// Sort keys: 'discount' (biggest % first), 'saving' (most $ first),
// 'price' (lowest sale price first), 'newlow' (new lows first, then biggest %).
export function sortDeals(deals, key) {
  const rank = { 'new-low': 0, strong: 1, routine: 2 };
  const out = [...deals];
  switch (key) {
    case 'saving':
      out.sort((a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a));
      break;
    case 'price':
      out.sort((a, b) => a.sale - b.sale || discountPct(b) - discountPct(a));
      break;
    case 'newlow':
      out.sort(
        (a, b) => rank[a.signal] - rank[b.signal] || discountPct(b) - discountPct(a),
      );
      break;
    case 'discount':
    default:
      out.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
      break;
  }
  return out;
}

export const SIGNAL_LABEL = {
  'new-low': 'New low',
  strong: 'Strong price',
  routine: 'Routine sale',
};
