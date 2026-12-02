# Proposal

## Why

Golden Crust currently reads as a generic artisan bakery: the H1, hero lede and
section copy never mention Amsterdam, the structured data lacks local/delivery
signals, and there is no sitemap, canonical URL or share image. This demo
exists to test interest in Amsterdam bread delivery, so the site must read as
that product from the first viewport.

## What Changes

- **Layout/head**: keyword-focused title and description, canonical link,
  og:url/og:image/twitter:image, and a richer JSON-LD `Bakery` block
  (url, geo, areaServed Amsterdam, priceRange, hours).
- **Copy (single page, natural wording, no stuffing)**:
  - H1 and hero lede anchored on Amsterdam bread delivery.
  - Breads section heading and delivery section copy mention Amsterdam.
  - Commented-out Visit section repurposed as a "Delivery to Amsterdam" section
    (free delivery over €15, hours, address, coming-soon note).
  - Nav links (Header/Footer) re-enabled: Breads, Delivery.
- **Infrastructure**:
  - `astro.config.mjs`: `site` set to a clearly-marked demo placeholder domain.
  - `@astrojs/sitemap` added so `dist/sitemap-index.xml` is generated.
  - `robots.txt`: real sitemap line.
  - README: demo nature + placeholder domain flagged; placeholder facts
    (address, phone, hours) called out as find-and-replace placeholders.
- Placeholder domain: `https://goldencrust.demo` everywhere (README-documented,
  easy to search-and-replace). No new pages; no analytics work (deferred).

## Capabilities

### New Capabilities
- `local-seo`: Amsterdam-focused search and social visibility for the single-page site (metadata, structured data, canonical/sitemap/robots, demo-data honesty).

### Modified Capabilities
- (none — no existing specs)

## Impact

- Affected code: `astro.config.mjs`, `src/layouts/Layout.astro`,
  `src/pages/index.astro`, `src/components/Header.astro`,
  `src/components/Footer.astro`, `public/robots.txt`, `README.md`
- Dependencies: `@astrojs/sitemap` (dev)
- No behavioral changes to cart, breads or analytics.
