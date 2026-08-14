# Total War DLC & Lords Tracker

A local, no-build-step tracker for **Total War: WARHAMMER I / II / III** Immortal
Empires. Check off which base games and DLC you own, see which Legendary Lords
each one unlocks, and browse per-faction diagrams showing where every Lord
comes from — with live Steam pricing.

## How to run

The site is plain HTML/CSS/JS — no npm, no build step. The only thing to
decide is whether you want live Steam prices.

**With live prices (recommended):**

```bash
python3 server.py
```

Then open **http://127.0.0.1:8765**. `server.py` uses only the Python
standard library (no `pip install` needed) — it serves the static files and
also proxies price lookups to the Steam Store API (a browser can't call Steam
directly because Steam doesn't send CORS headers).

Pass a different port as an argument: `python3 server.py 9000`.

**Without prices:**

Just open `index.html` directly in a browser (double-click it, or
`xdg-open index.html`). Everything works except the price column — package
rows show a note that prices are unavailable, with a reminder to run
`server.py` instead.

## How it works

### Data model (`data.js`)

Everything the app knows lives in one global object, `window.TWW_DATA`:

- **`packages`** — every base game and DLC (42 total): `{ id, name, game, type, appId }`.
  `game` is `"TWW1" | "TWW2" | "TWW3"` (used to group the sidebar).
  `type` is `"base" | "race-pack" | "campaign-pack" | "lord-pack" | "free"`.
  `appId` is the Steam App ID used to fetch pricing; it's `null` for
  free/non-purchasable content.
- **`factions`** — every playable race (25 total): `{ id, name }`.
- **`lords`** — every Legendary Lord (110 total): `{ id, name, factionId, packageId }`.
  Each Lord belongs to exactly **one** package — this 1:1 mapping is what lets
  the app compute ownership, "new Lords per package", and per-Lord cost with
  simple set math instead of more complex AND/OR logic.

Some newer DLC waves (Shadows of Change, Thrones of Decay, Omens of
Destruction, Tides of Torment, Lords of the End Times) are actually sold on
Steam as separate per-Lord purchases rather than one bundle — those show up
as several `lord-pack` entries in `packages` instead of a single DLC.

### Frontend (`app.js`)

- **Ownership state**: a `Set` of owned `packageId`s, persisted to
  `localStorage` (`tww-owned-packages`) so your selections survive reloads.
- **Sidebar**: packages grouped by game, each row showing a checkbox, its
  price (see below), and a `+N lords` badge for how many *new* Lords you'd
  gain by buying it (already-owned Lords are excluded from the count, in case
  a Lord is ever reachable through more than one package). Clicking a
  package's name expands its full Lord list inline.
- **Faction diagrams**: each faction gets a small SVG "cluster" diagram — one
  circle per package that contributes a Lord to that faction, sized by Lord
  count and colored by ownership. It's an Euler-style diagram rather than a
  true Venn diagram: since a Lord belongs to exactly one package, the circles
  don't need to overlap. Clicking a circle toggles that package's ownership,
  same as the sidebar checkbox.
- **Pricing**: on load, the app collects every package's `appId` and calls the
  local proxy's `/api/prices` endpoint. Prices are cached client-side per
  region/currency (see below) so switching languages back and forth doesn't
  re-fetch every time.

### Backend (`server.py`)

A small stdlib-only HTTP server with two jobs:

1. Serve the static files (`index.html`, `styles.css`, `app.js`, `data.js`).
2. `GET /api/prices?appids=1,2,3&cc=us` — fetches each App ID's price from
   Steam's `appdetails` endpoint server-side (bypassing the browser CORS
   restriction), running requests in parallel via a thread pool, and caching
   each `(appid, cc)` result for 1 hour in memory.

## Adding a language / currency

The UI ships with **PT-BR** and **EN-US**. The two are wired together: each
language maps to a Steam country code, so switching language also switches
*real* regional pricing (not just number formatting) — e.g. PT-BR fetches
BRL pricing from Steam-BR, EN-US fetches USD pricing from Steam-US.

To add a new one (e.g. Spanish / Steam-Spain), edit **`app.js`**:

1. **Register the locale and currency region**, near the top of the file:

   ```js
   const LOCALE_BY_LANG = { pt: "pt-BR", en: "en-US", es: "es-ES" };
   const CC_BY_LANG = { pt: "br", en: "us", es: "es" };
   ```

   `LOCALE_BY_LANG` is only used as a fallback for `toLocaleString()` number
   formatting; `CC_BY_LANG` is the important one — it's the Steam country
   code (`cc` query param) passed to `/api/prices`, so it determines which
   real currency you get back. Use any [Steam-supported country
   code](https://partner.steamgames.com/doc/store/pricing/currencies).

2. **Add a translation block** to the `STRINGS` object, copying the shape of
   the existing `pt`/`en` entries exactly (same keys, same function
   signatures):

   ```js
   const STRINGS = {
     pt: { /* ... */ },
     en: { /* ... */ },
     es: {
       title: "Total War: Warhammer — DLC & Lords Tracker",
       subtitle: "...",
       typeLabels: { base: "...", "race-pack": "...", "campaign-pack": "...", "lord-pack": "...", free: "..." },
       lordsUnlocked: (n, total) => `...`,
       packagesSelected: (n, total) => `...`,
       pricesLoading: "...",
       pricesUnavailable: (cmd, url) => `...`,
       free: "...",
       perLordSuffix: "...",
       discountFrom: (final, initial, pct) => `...`,
       diagramTooltip: (name, count, isOwned) => `...`,
     },
   };
   ```

   Note: package, faction, and Lord *names* in `data.js` are left in their
   official English titles regardless of language (they're product/proper
   names) — only this `STRINGS` object needs translating.

3. **Widen the two language guards** so the new code is actually accepted:

   ```js
   function loadLang() {
     const saved = localStorage.getItem(LANG_STORAGE_KEY);
     return ["pt", "en", "es"].includes(saved) ? saved : "pt";
   }

   function setLang(next) {
     if (!["pt", "en", "es"].includes(next)) return;
     // ...
   }
   ```

4. **Add a toggle button** in `index.html`, inside `.lang-toggle`:

   ```html
   <button type="button" class="lang-btn" data-lang="es">ES-ES</button>
   ```

   No JS wiring needed here — `app.js` attaches the click handler and
   active/inactive styling to every `.lang-btn` it finds automatically.

That's it — no changes needed to `server.py` or `data.js`.
