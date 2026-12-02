# Tasks

## 1. Catalog data + typed loader

- [x] 1.1 Create `src/data/products.json` — 4 catalog entries (Country Loaf, Whole Wheat, Olive Oil Focaccia, Bakery Rolls) with `id`, `name`, `description`, `image` key (`bread`, `whole_wheat_bread`, `focaccia`, `sandwitch`), `price`, `parbaked` flag and `parbakedPrice` where true — and verify the file parses with valid JSON (`node -e "JSON.parse(require('fs').readFileSync('src/data/products.json','utf8'))"`)
- [x] 1.2 Implement `src/data/products.ts` — typed loader: reads the JSON, resolves each `image` key via `import.meta.glob` against `src/assets/`, validates required fields (and that `parbaked: true` carries `parbakedPrice`), derives parbaked variants (`<id>-parbaked`, price `parbakedPrice`), exports `products` / `freshProducts` / `parbakedProducts` / `allProducts` / `formatPrice` — and verify the build fails fast with a clear error on an intentionally broken entry (then restore)
- [x] 1.3 Add `resolveJsonModule` to `tsconfig.json` if needed for the JSON import — and verify `npx astro check` (or the build) passes

## 2. Page + card rendering

- [x] 2.1 Refactor `src/components/BreadCard.astro` — accept a product object with an `Image` src (from the loader), render it via `<Image widths={[640,1024]} ... />` with descriptive alt text, and retire `BreadIllustration.astro` usage — and verify the page renders every card with its real photo (no SVG placeholder)
- [x] 2.2 Refactor `src/pages/index.astro` — grid from `freshProducts`, parbaked section from `parbakedProducts` (no hard-coded `[0]`), note link on loaves with a parbaked sibling — and verify the parbaked section shows exactly Country Loaf and Whole Wheat

## 3. Cart + docs

- [x] 3.1 Refactor `src/components/CartDrawer.astro` — import `allProducts`/`formatPrice` from `products.ts` (not `breads.ts`), drop the color swatch, keep quantity controls / localStorage / free-delivery threshold behavior — and verify add-to-basket, quantity, subtotal and progress bar work for fresh and parbaked items (`npm run build` + manual check in preview)
- [x] 3.2 Retire `src/data/breads.ts` and `src/components/BreadIllustration.astro`; update README's menu section to describe `products.json` as the source of truth — and verify no remaining imports of the retired files (`grep -r "breads" src` returns no code references)

## 4. Integration check

- [x] 4.1 Run `npm run build` and `npm run preview`; confirm the page renders with real photos, the parbaked section lists exactly 2 loaves, and the basket works for fresh and parbaked items — and verify the production build succeeds
