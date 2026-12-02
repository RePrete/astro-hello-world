# Design

## Context

See proposal.md — Why. The project is an Astro single-page site (`@astrojs/sitemap` already integrated) that currently has an `analytics.ts` seam (`track()` with a null POST endpoint, cart snapshots already computed) but no measurement backend, no consent, and a placeholder domain. The site is now real (`homebread.nl`) and audience-relevant to EU-style consent expectations.

## Goals / Non-Goals

**Goals:**
- GA4 measurement live in production with a consent banner in front of it
- The two signals that matter: baseline page views and full cart payloads on "Continue", plus `add_to_cart`
- Consent-honest default: denied until accept

**Non-Goals:**
- No checkout flow (site stays without checkout)
- No custom backend event collector (the existing null `ENDPOINT` seam is untouched)
- No GA4 ad-tracking speculation — ad consent granted on accept is required by GA4 but no ad features used
- No Search Console API automation — property creation/token/sitemap submission stay manual

## Decisions

### D1: GA4 via hand-wired `gtag.js` in the layout — not a package
- **Why**: `@astrojs/google-analytics` does not exist in the registry (404); `@astrojs/cloudflare`/adapters are irrelevant here. GA4's standard snippet is stable and Google-documented; hardcoding it matches the project's find-and-replace discipline (`site.ts` constants + `astro.config.mjs`).
- **Alternatives**: a third-party wrapper package (registry 404s for the obvious ones; adds a dependency for a 4-line snippet). Rejected.

### D2: Consent Mode v2 with `cookieconsent` (MIT, 3.x) as the banner
- **Why**: cookieconsent is a small, MIT-licensed, maintained consent manager with accept/decline hooks and localStorage persistence. GA4 Consent Mode v2 is Google's recommended pattern: load `gtag` with `analytics_storage`/`ad_*` set to `denied` by default, then upgrade via `gtag('consent', 'update', ...)` on accept — this keeps pre-consent page-view measurement honest and is the pattern Search Console/GA4 guidance points to.
- **Alternatives**: hand-rolled banner (~60 lines, full control, but more code to own); `vanilla-cookie-consent` (registry 404); load gtag only after accept (rejected — loses baseline measurement, not Google's recommended pattern).

### D3: `track()` becomes a GA4 gateway
- **Why**: the existing `track('continue_clicked', { cart })` call sites already exist. Rather than duplicate tracking logic, `analytics.ts` gains a short GA4 forwarder: whitelisted events (`add_to_cart`, `continue_clicked`) are reshaped into gtag payloads and dispatched only when `window.gtag` exists and consent has been granted. Unlisted events keep console/endpoint behavior unchanged.
- **Alternatives**: calling `gtag` from `CartDrawer.astro` directly (duplicated wiring, easy to miss in dev). Rejected.

### D4: `continue_clicked` payload shape
- **Why**: GA4's `items` array (`item_id`, `item_name`, `price`, `quantity`) + `currency: 'EUR'` + `value: <total>` is the e-commerce-compatible shape for customer-interest demand; the event name stays `continue_clicked` (not `begin_checkout`) because the site must stay without checkout.
- **Alternatives**: `begin_checkout` (rejected — implies a checkout flow that does not exist); JSON-string payload (rejected — unmaintainable in GA4 reports).

### D5: Constants in `site.ts` — GA ID, domain, Search Console token
- **Why**: measurement ID and domain are public (visible in page source/response headers) and the project already uses find-and-replace discipline for exactly these constants. Alternative: `PUBLIC_GA_ID` env vars (rejected — non-reproducible builds for a public constant; the placeholder-domain pattern is cleaner).
- **Note**: Search Console verification token stays empty until the owner creates the property and pastes it — the tag renders only when a token is set.

### D6: Domain swap is part of this change
- **Why**: the user decided the domain swap belongs in this change; every absolute URL (canonical, og, JSON-LD, sitemap, robots.txt) derives from `astro.config.mjs`'s `site` plus `site.ts`, so the sweep is one `astro.config.mjs` line + `site.ts` + `robots.txt` + README.

### D7: Dev/prod gating
- **Why**: dev builds (`import.meta.env.DEV`) never load gtag and keep console-only tracking; `import.meta.env.PROD` gates the gtag snippet. This matches the existing analytics seam and avoids polluting dev analytics.

### D8: No new dependencies besides `cookieconsent`
- **Why**: `gtag.js` is a hardcoded script; only the consent banner is a package. Explicitly avoided: an analytics backend (the null `ENDPOINT` seam stays as-is).

## Risks / Trade-offs

- [Risk] `cookieconsent` CSS/JS injection into Astro's head/body — [Mitigation] import it as a client-side module in the Layout bundle (Astro/Vite bundles it); verify no duplicate style leakage during build; fall back to a `<link>` to its style asset if the bundle misbehaves.
- [Risk] Consent state out of sync with gtag across tabs — [Mitigation] cookieconsent persists to localStorage; gtag consent update is applied on accept/reject and on page load from the stored decision.
- [Risk] `items` array items exceed GA4 limits — [Mitigation] cart is bounded (4 products × 1 item each, images 1 each); snapshot is validated; quantity is capped by the UI's own controls.
- [Risk] Demo-framing removal leaves stale README/comment debt — [Mitigation] explicit sweep of demo/placeholder language in the same tasks, verified by grep.
- [Risk] `continue_clicked` event never fires if basket is empty — [Mitigation] spec: event is only sent for non-empty baskets; empty-basket continue is a no-op.

## Migration Plan

1. Implement change on a branch; `astro build` and `astro preview` at the new domain — verify sitemap, canonical, og, JSON-LD, verification tag, gtag absence in dev.
2. Deploy to `homebread.nl`.
3. Owner creates Search Console property for the domain, pastes verification token into `site.ts`, rebuilds/redeploys.
4. Owner submits `sitemap-index.xml` in Search Console (manual).
5. Verify: page view + `continue_clicked`/`add_to_cart` visible in GA4 Realtime.
6. Rollback: revert the commit; no data migration; gtag removal is clean.

## Open Questions

- Search Console verification token and site ownership are the owner's to provide; the code path is wired and honest about being incomplete until the token exists.
