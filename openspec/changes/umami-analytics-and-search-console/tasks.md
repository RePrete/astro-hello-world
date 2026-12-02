# Tasks

## 1. Domain & config sweep (done, keep)

- [x] 1.1 Update `astro.config.mjs` — replace placeholder `site` with `https://homebread.nl` and remove the placeholder comment
- [x] 1.2 Update `src/data/site.ts` — set `url`/`domain` to `https://homebread.nl`, remove placeholder/demo-facts comments
- [x] 1.3 Update `public/robots.txt` — sitemap URL to `https://homebread.nl/sitemap-index.xml`
- [x] 1.4 Update `README.md` — remove demo-site framing and placeholder-domain references; keep the honest "Checkout is coming soon" note

## 2. Umami wiring

- [x] 2.1 Install nothing — remove `cookieconsent` (already done) and confirm no tracker-specific npm dependency remains; verify dev server starts clean
- [x] 2.2 `src/layouts/Layout.astro` — remove gtag snippet, consent mode, `cookieconsent` import/CSS and the consent init script; add production-only Umami `<script defer src="https://cloud.umami.is/script.js" data-website-id="...">` gated on `site.umamiWebsiteId`; verify dev build has no umami and prod build has it
- [x] 2.3 `src/data/site.ts` — replace `gaMeasurementId` with `umamiWebsiteId: ''` (empty until the Umami website is created) and keep `searchConsoleVerification: ''`; verify the prod build renders the tracker only when the ID is set
- [x] 2.4 `src/layouts/Layout.astro` — keep the `google-site-verification` meta tag (rendered only when token is set); verify empty token → no tag

## 3. Events & payload

- [x] 3.1 `src/lib/analytics.ts` — replace the GA4 forwarder with a Umami forwarder: `continue_clicked` sends `revenue` + `currency: 'EUR'`; `add_to_cart` sends `item_id` + `qty`; unlisted events stay console/endpoint-only; empty basket → no `continue_clicked`; verify the built bundle and the live browser console
- [x] 3.2 `CartDrawer.astro` — no changes required; verify the `continue_clicked` call site stays as-is (payload comes from the cart snapshot); verify no debug console flag remains

## 4. Verification & docs

- [x] 4.1 `astro build` and `astro preview`; verify canvas/canonical/OG/JSON-LD/sitemap reference `homebread.nl`, Umami tracker present in prod HTML and absent in dev, no console errors; verify events fire in a real browser check
- [x] 4.2 README — document the Umami tracker setup (website ID constant, empty until created), the Search Console token workflow, and the domain/sitemap setup; verify the documented commands run as written

## Workflow follow-up

- Archive the change after review.
- Manual (owner, outside code): create the Umami website, paste its website ID into `site.ts`, rebuild/redeploy; create the Search Console property, paste the verification token, rebuild/redeploy; submit `sitemap-index.xml` in Search Console; confirm events in Umami's dashboard.
