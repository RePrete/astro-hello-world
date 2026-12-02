# Proposal

## Why

The site is becoming real: `homebread.nl` is live and the audience is Amsterdam-based. Today there is no measurement at all — the archived `amsterdam-seo-focus` change explicitly deferred analytics. The business question we want to answer is demand: how many people add bread to their basket and click "Continue", and what is in their basket. Google Analytics gives us that signal, and Google Search Console gives us search visibility.

## What Changes

- **GA4 wiring**: load `gtag.js` (measurement ID `G-BWHHGPPJ0Q`) in production with GA4 Consent Mode v2 — defaults to denied, upgrades on consent.
- **Cookie consent**: a consent banner (MIT `cookieconsent` library) that gates all analytics. Accept grants `analytics_storage` + ad consent; decline keeps everything denied.
- **Events**: baseline `page_view` (automatic), `add_to_cart` (item + cart snapshot), and `continue_clicked` carrying the full cart payload (GA4 `items` array + `currency: 'EUR'` + `value: <total>`) — the signal for customer interest. Other cart events (`open_cart`, `change_qty`, `remove_from_cart`) stay console/endpoint-only.
- **Search Console**: `google-site-verification` meta tag wired through site config (token left empty until the Search Console property is created and the token is pasted). Sitemap submission remains a manual step in the Search Console UI; `robots.txt` already points at the sitemap.
- **Domain swap**: placeholder domain `https://goldencrust.demo` → `https://homebread.nl/` across `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt` and `README.md` (canonical/OG/JSON-LD/sitemap derive from `site` automatically).
- **Demo framing removed**: `README.md` and `src/data/site.ts` placeholder/demo-facts framing goes; the site stays honest without a fake checkout — the "Checkout is coming soon" note stays because no checkout flow exists.
- **Domain swap is part of this change** (not a separate one).

The site stays without checkout: no payment flow, the continue button stays disabled after one click with the "Checkout is coming soon" note.

## Capabilities

### New Capabilities
- `analytics`: GA4 loading with consent gating (Consent Mode v2), consent banner, and analytics events for page views and cart activity.
- `search-console-verification`: Search Console verification meta tag wired through site config for the `homebread.nl` domain.

### Modified Capabilities
- (none — no existing specs)

## Impact

- **Affected code**: `astro.config.mjs` (site URL), `src/data/site.ts` (domain/url/GA ID/search-console token, demo-facts comments), `public/robots.txt` (sitemap URL), `src/layouts/Layout.astro` (gtag + consent banner + verification tag), `src/components/CartDrawer.astro` (events + consent-gated tracking), `src/lib/analytics.ts` (event payload shaping for GA4), `README.md` (domain + framing)
- **Dependencies**: `cookieconsent` (MIT, new); GA4 via `gtag.js` (no package — hardcoded in the layout, matching the project's find-and-replace discipline)
- **External**: Search Console property creation + verification token paste + sitemap submission are manual steps in Google's UI, not code
- No changes to the cart UI, basket logic, or checkout state
