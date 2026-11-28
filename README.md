# black-friday-deal-finder-01-entry

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/enji186/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/enji186/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder with 24 real deals from Best Buy, Walmart, Amazon and
Target — every price read from the store's own product page or a deals roundup that
names the store, on Nov 28, 2026. Each deal shows the sale price, the usual price,
the discount, when the price was checked, where it was read, and an honest verdict:
a new low, a strong price, or a routine sale that comes back every holiday.

Search, filter by category, store and discount, and sort by biggest discount, biggest
saving, lowest price, or new lows first. Every deal has its own page with the evidence
behind the verdict and a link straight to the product at its store.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

No build step, no network requests at runtime — the site is static files under `app/`.
`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` (see `main.ts`).

## Deals

24 deals across TVs, audio, gaming, phones, computing, tablets & e-readers, home and
wearables — including a 98" Hisense TV at $799.99 (was $2,499.99), the 55" LG C6 OLED
at $999.99 (the lowest tracked), AirPods Pro 3 at $149 (all-time low), and the Switch 2
bundle at $499 (the bundle costs the same as the console alone). Prices change fast on
Black Friday; confirm the price on the store page before you pay.

---

Built for [make.fun](https://make.fun/?ref=sanbg0sm)
