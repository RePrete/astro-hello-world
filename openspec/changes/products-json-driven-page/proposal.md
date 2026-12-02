# Proposal

## Why

The four real product photos (`bread.jpeg`, `focaccia.png`, `sandwitch.jpeg`,
`whole_wheat_bread.png`) just landed in `src/assets/`. Today's menu — placeholder
names/prices and hand-drawn SVG illustrations — has nothing to do with these
products. Product data is scattered across `src/data/breads.ts`, the parbaked
section (`parbakedBreads[0]`, hard-coded) and the cart. The site needs a single,
data-driven source of truth for the product catalog, populated from the images.

## What Changes

- Add a product catalog defined as JSON (`src/data/products.json`) — array of
  `{ id, name, description, image, price, parbaked }` — using the 4 real images
  as keys. This becomes the single source of truth for products.
- Typed loader (`src/data/products.ts`) that reads the JSON, maps each `image`
  key to the imported asset via `import.meta.glob`, and exports typed products
  with an Astro-ready `Image` src.
- `index.astro`: render the grid from non-parbaked products and the `#parbaked`
  section from parbaked products (generalized from `parbakedBreads[0]`).
- `BreadCard.astro`: replace the SVG illustration with the real `<Image>`.
- Cart (`CartDrawer.astro`) sources its items from the same JSON (via the loader).
- Parbaked capability: only the 2 loaf products (Country Loaf, Whole Wheat)
  carry `parbaked: true`; focaccia and rolls stay fresh-only.
- **BREAKING (content, not API)**: the old placeholder product set, SVG
  illustrations and the `breads.ts` model are retired; prices/descriptions in
  the JSON are invented placeholders to be replaced with real data.

## Capabilities

### New Capabilities
- `product-catalog`: the product catalog as a data-driven source of truth —
  product identity (id/name/description/price/image), the parbaked flag, and
  how products render on the page and feed the cart.

### Modified Capabilities
<!-- No existing specs in this project (verified: `openspec list --specs` is empty). -->

## Impact

- Affected code: `src/data/breads.ts` (retired), new `src/data/products.json` +
  `src/data/products.ts`, `src/pages/index.astro`, `src/components/BreadCard.astro`,
  possibly `src/components/CartDrawer.astro`, `src/components/BreadIllustration.astro` (retired).
- `src/assets/` images: 2 are multi-MB PNGs; rendering via `<Image />` optimizes them.
- No new dependencies — Astro's built-in `astro:assets` handles optimization.
