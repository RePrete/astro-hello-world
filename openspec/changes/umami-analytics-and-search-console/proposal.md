# Proposal

## Why

The site is live and Amsterdam-based. We want to measure real demand: how many people add bread to their basket and click "Continue", and what those baskets are worth. The archived SEO change (`amsterdam-seo-focus`) deferred analytics. GA4 was tried and abandoned — the gtag loader is routinely blocked (privacy extensions, Brave), so the baseline page view and cart events never reach the property, and the cookie-consent machinery adds friction. Umami is privacy-first (no cookies, no consent needed), fits a tiny site on its free tier, and carries values on events (cart total) directly.

## What Changes

- **Analytics backend: GA4 → Umami** (Cloud, self-hosted is a possible alternative). The `gtag.js` snippet, Consent Mode v2, the `cookieconsent` banner and the consent-gating layer are all removed. No cookies are set, so no banner is needed.
- **Umami tracker**: `<script>` from the Umami CDN in production (and only in production), gated on a `umamiWebsiteId` constant in `site.ts` (empty until the Umami website is created — the tag renders only when set).
- **Events**: automatic page views; `add_to_cart` (item id + quantity, no value) for the funnel step; `continue_clicked` with `revenue: <basket total>` and `currency: 'EUR'` — the customer-interest and average-cart-value signal. Empty basket → no event. Other events (`open_cart`, `change_qty`, `remove_from_cart`) stay console/endpoint-only.
- **Search Console (kept)**: `google-site-verification` meta tag wired through `site.ts` (token empty until the property is created). Sitemap submission remains a manual step in the Search Console UI. Umami Cloud's Search Console integration is NOT a substitute for verification; verification still happens in Google's side.
- **Domain swap**: placeholder domain `https://goldencrust.demo` → `https://homebread.nl/` in `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt` and `README.md` (canonical/OG/JSON-LD/sitemap derive from `site`).
- **Demo framing removed**: `README.md` and `src/data/site.ts` demo/placeholder comments go. The site stays without checkout — the "Checkout is coming soon" note remains.

## Capabilities

### New Capabilities
- `analytics`: Umami tracker loading (production-only, gated on website ID), privacy-first cookieless page views, and cart events (`add_to_cart`, `continue_clicked`) with cart value.
- `search-console-verification`: Search Console verification meta tag wired through site config for the `homebread.nl` domain.

### Modified Capabilities
- (none)

## Impact

- **Affected code**: `astro.config.mjs` (site URL), `src/data/site.ts` (domain, `umamiWebsiteId`, `searchConsoleVerification`, demo comments), `public/robots.txt` (sitemap URL), `src/layouts/Layout.astro` (Umami tracker + verification tag), `src/components/CartDrawer.astro` (event payloads), `src/lib/analytics.ts` (event shaping), `README.md` (domain + framing + analytics docs)
- **Dependencies**: `cookieconsent` removed; no npm analytics dependency (Umami via CDN script)
- **External**: Umami Cloud signup + website ID paste + Search Console property + verification token paste + sitemap submission are manual steps outside code
- No changes to the cart UI, basket logic, or checkout state
