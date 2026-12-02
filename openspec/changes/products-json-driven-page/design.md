# Design

## Context

See proposal.md — Why. Current state: `src/data/breads.ts` holds the placeholder
catalog (id, name, description, price, svg `variant`, cart swatch color, optional
`featured`) and 4 SVG illustrations in `BreadIllustration.astro`. `index.astro`
renders the grid from `breads` and the parbaked section from
`parbakedBreads[0]` (hard-coded single item). `CartDrawer.astro` imports
`allBreads`/`formatPrice` from `breads.ts` and swatches items by color.

## Goals / Non-Goals

**Goals:**
- Single data source (`src/data/products.json`) for the 4 real products.
- Real photos rendered via Astro's built-in image pipeline (responsive, WebP).
- Parbaked section generalized: all flagged products, not `[0]`.
- Cart fed from the same source (no parallel catalog).

**Non-Goals:**
- No checkout, payments or inventory.
- No client-side data fetching — everything is baked at build time.
- No renaming `sandwitch.jpeg` (placeholder content, not a naming decision).
- Real prices/descriptions (invented placeholders ship now; real data is a later content change).

## Decisions

### JSON holds metadata; TS maps image keys to imports
JSON cannot hold a live image import, so the catalog stores an `image` key
(e.g. `"bread"`) and a loader in `src/data/products.ts` resolves each key with
`import.meta.glob('../assets/*.{jpeg,png}', { eager: true, as: 'url' })`.

- *Alternative considered:* `public/` copies with plain string paths (simplest) —
  rejected: no optimization, no responsive widths, and the 2 MB+ PNGs would ship as-is.
- *Alternative considered:* static named imports in the JSON via a TS module —
  rejected: the JSON would no longer be the source of truth; every edit to one
  image would mean a code change.

### Flat JSON + parbaked flag (derived variants, not catalog entries)
Each catalog entry carries `parbaked: boolean` and, when true, `parbakedPrice`.
The loader derives the parbaked variant (id `<id>-parbaked`, name `<name> — Parbaked`,
same image, `parbakedPrice`). The parbaked section renders the derived variants.

- *Alternative considered:* separate catalog entries for the two parbaked loaves —
  rejected: duplicates name/description/image; JSON becomes 6 hand-maintained rows.
- The cart keeps the current swatch-free layout but now identifies items by catalog id
  (the derived parbaked id for parbaked items). Color swatches are dropped.

### Loader validates at build time
`products.ts` checks every entry for required fields, that `image` resolves via
the glob, and that `parbaked: true` entries carry a `parbakedPrice`. The build
fails fast with a clear message if the catalog is broken — no silent partial render.

### `<Image />` everywhere images appear
Cards and parbaked section use `<Image widths={[640, 1024]} sizes="..." />`;
`format` left at Astro's default (WebP). The hero already uses `<Image />` and is
unchanged.

### Placeholder copy is invented, clearly marked
Names, descriptions and prices in the JSON are invented placeholders (see
proposal.md), clearly marked in-code with a comment and in the README's menu
table, so they are find-and-replace friendly. The site copy on the page
(delivery section, hero, parbaked explainer) stays unchanged.

## Risks / Trade-offs

- [Risk] `import.meta.glob` with `as: 'url'` vs `as: 'image'` — depending on usage, `<Image />` may want the import object, not a string URL.
  → Mitigation: verify the exact shape against the installed Astro's `astro:assets` during implementation (check `node_modules/astro` types if needed); prefer `as: 'image'` if available, else pass the imported `ImageMetadata` through the JSON->module mapping.
- [Risk] Parbaked cards derived in the loader mean the cart and page both need the derived collection — the loader must export it, not re-derive it.
  → Mitigation: `products.ts` exports all three views (`products`, `freshProducts`, `parbakedProducts`) plus `allProducts` for the cart.
- [Risk] `tsconfig` extends `astro/tsconfigs/strict` without explicit `resolveJsonModule`; JSON import may need a tsconfig tweak.
  → Mitigation: confirm at implementation time; if missing, add `"resolveJsonModule": true` to tsconfig.json.
- [Risk] Multi-MB PNGs (`whole_wheat_bread.png` 2.8 MB, `focaccia.png` 2.4 MB) are processed at build; build time may rise slightly.
  → Mitigation: accept; `<Image />` emits small WebP outputs; no runtime cost.
