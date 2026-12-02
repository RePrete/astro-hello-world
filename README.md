# Golden Crust — Artisan Bakery (Amsterdam Bread Delivery Demo)

> **Demo site** — see *Demo facts* below. Placeholder data; checkout is coming soon.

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

## Demo facts (find-and-replace)

This is a **demo website** testing interest in Amsterdam bread delivery. The
facts on the page are placeholders, all defined in a single file:
`src/data/site.ts`.

| Fact | Placeholder value |
|------|-------------------|
| Domain | `https://goldencrust.demo` |
| Address | 12 Flour Street, Amsterdam |
| Geo | 52.3676, 4.9041 (placeholder) |
| Hours | Mon–Fri 7:00–18:00 · Sat 8:00–17:00 · Sun 8:00–16:00 |
| Email | hello@goldencrust.example |
| Phone | (555) 012-3456 |

To go live, edit `src/data/site.ts` and rebuild — the layout, copy, footer,
delivery section and JSON-LD all read from it.
