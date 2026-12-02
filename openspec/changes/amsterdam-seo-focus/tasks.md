# Tasks

## 1. Placeholder facts single source

- [x] 1.1 Create `src/data/site.ts` exporting site name, placeholder domain (`https://goldencrust.demo`), address (12 Flour Street, Amsterdam), placeholder geo (lat/lng), opening hours, and contact email; verify the file is importable from the layout and pages
- [x] 1.2 Update `README.md` to mark the site as a demo and document that the domain/address/phone/hours are find-and-replace placeholders; verify the README wording appears in the file

## 2. Site config + sitemap

- [x] 2.1 `npm install -D @astrojs/sitemap`; wire it into `astro.config.mjs` and set `site: 'https://goldencrust.demo'`; verify `npm run build` completes
- [x] 2.2 Update `public/robots.txt` to reference the generated sitemap with the absolute placeholder URL; verify the file contains the `Sitemap:` line
- [x] 2.3 Verify `dist/sitemap-index.xml` (or `dist/sitemap.xml`) exists after build and lists the site's canonical URL

## 3. Layout metadata + structured data

- [x] 3.1 Rewrite `src/layouts/Layout.astro` title/description on the Amsterdam delivery focus; add canonical link (from `Astro.site`); keep OG/Twitter tags and make og:image/twitter:image absolute (verified in built output; fall back to a static `public/og-image.jpg` if the hero path isn't reachable); verify the built HTML contains canonical, og:url, og:image and twitter:image
- [x] 3.2 Extend the JSON-LD `Bakery` block: `url`, `geo`, `areaServed` (City: Amsterdam), `priceRange`, hours identical to the visible page; verify the built HTML's ld+json parses and contains these fields

## 4. Copy + delivery section

- [x] 4.1 Rewrite hero H1 and lede in `src/pages/index.astro` to name Amsterdam delivery in the first viewport; verify the hero-detail line and H1 mention Amsterdam
- [x] 4.2 Replace the commented-out Visit section with a "Delivery to Amsterdam" section (free over €15, address, hours, coming-soon note) and link the hero "Find us" link to it; verify the section renders with the threshold/note and the hero link resolves
- [x] 4.3 Re-enable/wire the nav links in `Header.astro` and `Footer.astro` (Breads → #breads, Delivery → #delivery); verify both files render the links and the header/footer look unchanged visually
- [x] 4.4 Verify the breads section heading/lede and delivery copy mention Amsterdam naturally (no stuffing); verify nothing else copies the placeholder facts without importing from `src/data/site.ts`

## 5. Final verification

- [x] 5.1 `npm run build` succeeds; run through the built `dist/index.html`: canonical, og:image/twitter:image, robots.txt, JSON-LD, delivery section all present and coherent; verify the build exit code is 0
