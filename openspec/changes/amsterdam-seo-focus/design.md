# Design

## Context

See proposal.md — the single-page site needs Amsterdam-first SEO signals on
the current Astro site. It is a demo: placeholder facts (domain, address,
hours) are intentional, must be coherent, and must be easy to find and
replace. Placeholder domain: `https://goldencrust.demo`.

## Goals / Non-Goals

**Goals:**
- National/local-search-legible single page: title/description, canonical,
  OG/Twitter, JSON-LD, sitemap, robots.
- One coherent source of truth for demo facts so they are find-and-replaceable.
- Single page stays single-page (no new routes).

**Non-Goals:**
- No new pages (no delivery/neighborhood landing pages).
- No analytics wiring (deferred; `ENDPOINT` stays null).
- No fake real-business facts (radius, real phone, verified geo coordinates).

## Decisions

- **Dependency**: add `@astrojs/sitemap` (dev) — Astro-native sitemap, one config line, gives `dist/sitemap-index.xml`. Alternative: hand-rolled sitemap — rejected (no gain, duplicate source of truth).
- **`site` in astro.config.mjs**: set to placeholder `https://goldencrust.demo`. Astro generates canonical/OG/sitemap URLs from it. Placeholder is intentional; README documents it.
- **Placeholder facts in one file**: a new `src/data/site.ts` exporting `site` (name, domain, address, geo, hours, email). Layout, footer, visit section, JSON-LD all read from it. Alternative: inline everywhere — rejected (duplicated facts drift and are hard to find).
- **JSON-LD (local bakery)**: keep the existing `Bakery` block, extend it with `url`, `geo` (placeholder lat/lng for Amsterdam), `areaServed: {'@type':'City','name':'Amsterdam'}`, `hasOfferCatalog`/`servesCuisine` light, `priceRange: '€€'`, keep hours in sync with the visible page. Alternative: `LocalBusiness` — not a type in schema.org for bakeries; `Bakery` is correct.
- **og:image**: use the hero image (`hero-bakery.jpeg`). Astro can emit it only as an absolute URL when `site` is set, so the image is constructed via `Astro.site` + a public/hero path. If the built image path is unreliable, fall back to a static `public/og-image.jpg` (copy of the hero) whose path is stable. Decision at apply time; both are placeholder-friendly.
- **The Visit section**: repurpose the commented-out Visit section in index.astro into "Delivery to Amsterdam" — address, hours, free-over-€15 threshold, coming-soon note. Reuse the same section shell rather than building new markup.
- **Copy restraint**: "Amsterdam" appears in H1/lede, section heading, structured data, title/description — not in every paragraph. Keyword stuffing is counterproductive.
- **og:locale**: keep `en_US`. Amsterdam, English-language demo; no locale machinery being added.

## Risks / Trade-offs

- [Placeholder domain leaking into production] → README + code comments mark it clearly; README states the site is a demo.
- [og:image absolute URL wrong] → verify in `npm run build` output; fall back to static `public/og-image.jpg` if the astro:assets hero isn't reachable.
- [Demo presented as real business] → visible demo note + README disclaimer keep the honesty requirement.

## Migration Plan

Single deploy step: `npm run build` then serve `dist/`. No rollback beyond reverting the change.

## Open Questions

(none — deferred questions would not change the specs or tasks)
