# Golden Crust — Artisan Bakery (Amsterdam Bread Delivery)

> **Early access** — checkout is coming soon; the site is in early access.

A single landing page for a bakery selling four hand-mixed products (country loaf,
whole wheat, olive oil focaccia and bakery rolls), built with [Astro](https://astro.build).
Includes a working basket (localStorage cart) with quantity controls and free-delivery progress.

## Commands

| Command           | Action                                              |
| :---------------- | :-------------------------------------------------- |
| `npm install`     | Install dependencies                                |
| `npm run dev`     | Start the dev server at `localhost:4321`            |
| `npm run build`   | Build the production site to `./dist/`              |
| `npm run preview` | Preview the production build locally                |

## Design system

The whole site is driven by a small design system — no inline hex values in
components:

- **`src/styles/tokens.css`** — the single source of truth. Colors, fonts, text
  scale, radii, shadows and the container width as CSS custom properties.
  Re-theme the entire page by editing this file (and nothing else).
- **`src/styles/base.css`** — global reset plus shared classes: `.container`,
  `.eyebrow`, `.btn` / `.btn--solid` / `.btn--sm` / `.link-arrow`,
  `.section-head`, focus rings and reduced-motion handling.
- **`src/styles/cart.css`** — styles for the slide-in basket drawer.
- **Components** (`src/components/`) — presentational, token-only styles.

| Token group            | Examples                                              |
| :--------------------- | :---------------------------------------------------- |
| Colors                 | `--color-cream`, `--color-ink`, `--color-accent`, `--color-gold-soft` |
| Typography             | `--font-sans`, `--text-hero`, `--text-xl` |
| Radii                  | `--radius-card`, `--radius-pill`                      |
| Shadows                | `--shadow-drawer`                                     |
| Layout                 | `--container-max`                                     |

## The menu & cart

- **`src/data/products.json`** — the single source of truth for the products:
  id, name, description, image key (file stem in `src/assets/`), price (EUR),
  and the parbaked flag + parbaked price. Only the country loaf and whole wheat
  are parbakable; the focaccia and rolls stay fresh-only.
- **`src/data/products.ts`** — resolves the JSON against `src/assets/` (typed
  `ImageMetadata` per product, validated at build time) and derives the
  parbaked variants.
- Change the menu here and both the cards and the cart stay in sync.
  Prices are formatted in EUR via `formatPrice()`.
- **Basket** — `src/components/CartDrawer.astro` renders a slide-in drawer
  (`#cart-drawer`) wired to the "Add to basket" buttons and the header cart
  button. It persists to `localStorage` (key `golden-crust:cart`), supports
  add / increase / decrease / remove, shows a subtotal and a free-delivery
  progress bar (€15 threshold). Checkout is intentionally not wired up.

## Project structure

```text
/
├── public/
│   ├── favicon.svg
│   └── favicon.png
├── src
│   ├── assets/
│   │   ├── hero-bakery.jpeg          # hero photo (astro:assets)
│   │   ├── bread.jpeg                # country loaf
│   │   ├── whole_wheat_bread.png     # whole wheat
│   │   ├── focaccia.png              # olive oil focaccia
│   │   └── sandwitch.jpeg            # bakery rolls
│   ├── data/
│   │   ├── products.json             # menu data (EUR prices)
│   │   └── products.ts               # loader: JSON -> typed, validated, image-resolved
│   ├── styles/
│   │   ├── tokens.css                # design tokens (single source of truth)
│   │   ├── base.css                  # reset + shared classes
│   │   └── cart.css                  # basket drawer styles
│   ├── components/
│   │   ├── BreadCard.astro           # product card (Add to basket)
│   │   ├── CartDrawer.astro          # slide-in basket (JS, localStorage)
│   │   ├── Footer.astro
│   │   └── Header.astro              # sticky nav + cart button
│   ├── layouts/
│   │   └── Layout.astro              # HTML shell + design-system imports
│   └── pages/
│       └── index.astro               # the landing page
└── package.json
```

## Site facts

All user-facing facts live in a single file: `src/data/site.ts` (name, url,
address, geo, hours, email, phone, free-delivery threshold, title/description,
Umami website ID and Search Console token). The layout, copy, footer, delivery
section, JSON-LD and analytics all read from it — edit that one file and rebuild.
The canonical domain itself is set once in `astro.config.mjs` (used for the
sitemap, canonical and OG links).

| Fact | Value |
|------|-------|
| Address | 12 Flour Street, Amsterdam |
| Geo | 52.3676, 4.9041 |
| Hours | Mon–Fri 7:00–18:00 · Sat 8:00–17:00 · Sun 8:00–16:00 |
| Email | hello@goldencrust.example |
| Phone | (555) 012-3456 |

## Analytics & Search Console

**Umami** — a privacy-first, cookieless analytics platform. No cookies are set,
no consent banner is needed. The tracker script loads only in production and
when `umamiWebsiteId` is set in `src/data/site.ts` (it is currently set to the
site's website ID; leaving it empty disables analytics cleanly in dev and in
any build where the ID isn't provisioned).

Events sent to Umami:
- page view — automatic
- `add_to_cart` — item identifier and quantity (for the funnel step)
- `continue_clicked` — with `revenue` (basket total) and `currency: 'EUR'`

All other tracked events (`open_cart`, `change_qty`, `remove_from_cart`) stay
console/endpoint-only. The POST `ENDPOINT` in `src/lib/analytics.ts` is still
`null` — setting one forwards all events there.

Umami has no structured per-item basket contents (its event strings cap at
500 characters and arrays are stringified) — cart value carries the signal.
The Search Console integration in Umami Cloud is for search query data and is
not a substitute for Search Console verification.

**Google Search Console** — `robots.txt` references the generated sitemap at
`https://homebread.nl/sitemap-index.xml`. Search Console verification is a meta
tag in `<head>`, rendered only when `searchConsoleVerification` is set in
`src/data/site.ts` (it is intentionally empty until the Search Console property
exists). To go live:

1. Create the Search Console property for `https://homebread.nl`.
2. Paste the verification token into `site.ts` and rebuild/redeploy.
3. Submit `sitemap-index.xml` in Search Console (manual UI step).
4. Confirm events appear in the Umami dashboard.

Domain, sitemap, canonical, OG and JSON-LD links are all derived from `site` in
`astro.config.mjs` (`https://homebread.nl`) — change it in one place.
