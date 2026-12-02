# Tasks

## 1. Domain & config sweep

- [x] 1.1 Update `astro.config.mjs` — replace placeholder `site` with `https://homebread.nl` and remove the placeholder comment; verify `astro build` produces sitemap/canonical/og URLs against `homebread.nl`
- [x] 1.2 Update `src/data/site.ts` — set `url`/`domain` to `https://homebread.nl`, remove placeholder/demo-facts comments, add `gaMeasurementId: 'G-BWHHGPPJ0Q'` and an empty-by-default `searchConsoleVerification: ''` constant; verify the file compiles and `astro build` succeeds
- [x] 1.3 Update `public/robots.txt` — sitemap URL to `https://homebread.nl/sitemap-index.xml`; verify by grep and build
- [x] 1.4 Update `README.md` — remove demo-site framing and placeholder-domain references; keep the honest "Checkout is coming soon" note; verify the demo strings are gone (`grep -ri "goldencrust.demo\|demo site\|demo facts"` returns nothing under src/ and README.md)

## 2. Consent & GA4 wiring

- [x] 2.1 Install `cookieconsent` (MIT 3.x); verify `npm ls cookieconsent` resolves and the dev server still starts
- [x] 2.2 Layout head — add `gtag.js` snippet (measurement ID from `site.ts`, production-only via `import.meta.env.PROD`), with `analytics_storage`/`ad_storage`/`ad_user_data`/`ad_personalization` defaulting to `denied`; verify dev build contains no gtag and prod build contains it (`astro build` + grep dist/)
- [x] 2.3 Layout body — load `cookieconsent` with `onAccept`/`onReject`/`onInitialise` that call `gtag('consent', 'update', ...)`; the banner is visible only when no decision is stored; verify with dev inspection of the built page and a consent accept flow in the browser
- [x] 2.4 Layout head — add `google-site-verification` meta tag rendered only when a token is configured (empty token → no tag); verify with empty token (no tag) and with a token (tag present) in `astro build`

## 3. Events & payload

- [x] 3.1 `src/lib/analytics.ts` — add a GA4 forwarder: whitelisted events `add_to_cart` and `continue_clicked` are dispatched to `window.gtag` only when the tag exists and consent is granted; unlisted events keep console/endpoint behavior; verify by reading the built client bundle and console-checking dev mode (no gtag in dev)
- [x] 3.2 `src/lib/analytics.ts` — reshape `continue_clicked` payload: event `continue_clicked` with `items: [{ item_id, item_name, price, quantity }]`, `currency: 'EUR'`, `value` = basket total; skip sending for empty baskets; verify by calling the handler in a test/preview page and confirming the exact payload shape
- [x] 3.3 `CartDrawer.astro` — remove the `console: true` debug flag from the `continue_clicked` call so the standard path forwards it; verify by `astro build` and grep that no dev-only debug flag remains on that call

## 4. Verification & docs

- [ ] 4.1 `astro build` and `astro preview`; verify sitemap/robots/canonical/OG/JSON-LD all reference `https://homebread.nl`, GA4 tag present in prod HTML and absent in dev, banner + consent flow works, and `continue_clicked`/`add_to_cart` payloads fire in GA4 Realtime (check manually); capture evidence in the PR/change
- [x] 4.2 README — document the GA measurement ID constant, the consent setup, the Search Console token workflow, and the domain/sitemap setup; verify the documented commands run as written

## Workflow follow-up

- Archive the change after review.
- Manual (owner, outside code): create the Search Console property for `homebread.nl`, paste the verification token into `site.ts`, rebuild/redeploy, submit `sitemap-index.xml` in Search Console, and confirm Realtime events in GA4.
