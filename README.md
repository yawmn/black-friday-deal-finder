# Black Friday Price Desk

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yawmn/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yawmn/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

63 real Black Friday deals from 6 stores, each price-checked 28 Nov 2026 and judged against its usual price — new low, strong, routine, or small discount. Built for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) ($250 · 20 places paid).

## What it is

A shopper on Black Friday weekend deciding in seconds whether a discount is real. Every deal shows the sale price, the usual price, the saving, a verdict with its reason, when the price was checked, and a link to the product at the store. No affiliate links, no guessed prices.

- **63 deals, 6 stores** (Amazon, Best Buy, Walmart, Target, Google Store, Nordstrom Rack), 66 store listings in all.
- **3 new lows** (AirPods Pro 3 $149, Bose QuietComfort $199, LEGO F1 Collector's Pack $161.99), 43 strong, 14 routine, 3 small discounts.
- **$11,484.52 total savings** if you bought one of each; **45% average discount**.
- Search, category / store / minimum-discount / verdict filters, and five sorts (best first, biggest discount, lowest price, biggest saving, A–Z).
- **Best today** — the new lows and strong prices, ranked, with a "why it wins" line on each card.
- **Compare** — the two deals sold at several stores side by side, the average discount by category (hand-drawn SVG chart), and a store-balance table.
- **Method** — how each price was checked, what the verdicts mean, what was left out (no PS5 or Xbox console discount exists in 2026), and the limits.
- A detail page for every deal, with the source that showed the price and the sentence "this verdict holds at $X against a usual price of $Y".

## How prices were checked

Every price was read from the real store's product page or from a deals source that names the store, on 20–28 Nov 2026. Where the store page could be read directly, the card links to it; where it could not, the card links to the store's own search for that exact product and the source is named on the detail page. The full record is in `app/data-ledger.json` (price, usual price, source, verification method per deal; discount % and saving derived by formula).

## Run it

```sh
node serve.ts            # http://localhost:8080
```

No build step, no network at runtime, no external assets or fonts. Plain static files in `app/` (ES modules + CSS), Node 22.

## Build the dossier

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This stages `app/` and `screenshots/` into the output directory and writes `dossier.json` directly with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).
