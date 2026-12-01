# Golden Crust — Artisan Bakery

A single landing page for a bakery selling four hand-mixed breads (sourdough,
baguette, whole wheat and seeded rye), built with [Astro](https://astro.build).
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

- **`src/data/breads.ts`** — the single source of truth for the breads: id,
  name, tagline, description, price (EUR), SVG variant and cart swatch color.
  Change the menu here and both the cards and the cart stay in sync.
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
│   │   └── hero-bakery.jpeg          # hero photo (astro:assets)
│   ├── data/
│   │   └── breads.ts                 # menu data (EUR prices)
│   ├── styles/
│   │   ├── tokens.css                # design tokens (single source of truth)
│   │   ├── base.css                  # reset + shared classes
│   │   └── cart.css                  # basket drawer styles
│   ├── components/
│   │   ├── BreadCard.astro           # bread menu card (Add to basket)
│   │   ├── BreadIllustration.astro   # SVG art for each loaf
│   │   ├── CartDrawer.astro          # slide-in basket (JS, localStorage)
│   │   ├── Footer.astro
│   │   └── Header.astro              # sticky nav + cart button
│   ├── layouts/
│   │   └── Layout.astro              # HTML shell + design-system imports
│   └── pages/
│       └── index.astro               # the landing page
└── package.json
```
