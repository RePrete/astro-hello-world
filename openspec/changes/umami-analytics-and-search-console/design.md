# Design

## Context

See proposal.md — Why. The site previously had GA4 with consent mode; it was abandoned because the gtag loader is routinely blocked (privacy extensions, Brave) so no data reaches the property, and the consent banner adds friction. Umami is the replacement: privacy-first, cookieless, free tier fits one site.

## Goals / Non-Goals

**Goals:**
- Live analytics (page views, cart events) with no consent machinery and no cookies
- `continue_clicked` carries the basket value (cart total) — the key demand signal, matching Umami's revenue model
- Dev stays clean: no tracker in development

**Non-Goals:**
- No custom event backend/POST endpoint (the null `ENDPOINT` seam stays)
- No GA4 — the gtag snippet, consent mode, banner and `cookieconsent` dependency are removed
- No structured per-item basket contents (Umami strings cap at 500 chars; arrays are stringified) — cart value is the carried metric
- No deployment pipeline — deploy stays manual
- No Search Console automation — property creation/token/sitemap stay manual

## Decisions

### D1: Umami tracker via CDN `<script>` — not a package
- **Why**: Umami Cloud serves `script.js` from its cloud CDN; the documented pattern is a plain `<script defer src="..." data-website-id="...">` tag in the head. A package adds a dependency for a four-line snippet. Gate it on `import.meta.env.PROD` so dev builds carry nothing.
- **Alternatives**: npm `umami-tracker` package (rejected — the official pattern is the CDN script, and dev exclusion is a concern); self-hosted tracker (rejected — infra we don't want).

### D2: No consent machinery
- **Why**: Umami doesn't set cookies or collect personal data. Removing the consent banner simplifies the UX (no prompt) and eliminates a third-party dependency. The verification meta tag stays — it's unrelated.
- **Alternatives**: keep the banner (rejected — meaningless with no cookies; most visitors decline, losing everything).

### D3: Event design
- **Why**: `continue_clicked` → `umami.track('continue_clicked', { revenue: <total>, currency: 'EUR' })`. This is what Umami's revenue report aggregates. `add_to_cart` → `umami.track('add_to_cart', { item_id: <id>, qty: <n> })` for the funnel step only — carrying no value would inflate the revenue report; carrying revenue on add events would double-count.
- **Alternatives**: revenue on add_to_cart (rejected — inflated totals); items as a stringified JSON array (rejected — ~500-char cap and a string, which can't be filtered in reports).

### D4: Constants in `site.ts`
- **Why**: website ID and Search Console token are public-ish constants; keep the find-and-replace discipline. `umamiWebsiteId: ''` and `searchConsoleVerification: ''` — rendered only when set, so the build is safe pre-provisioning.

### D5: Domain swap stays in this change
- **Why**: every absolute URL derives from `site` in `astro.config.mjs`; the sweep stays as one change.

## Risks / Trade-offs

- [Risk] Umami website ID is empty until the owner pastes it — [Mitigation] tag renders only when set; the rest of the site is unaffected; documented in README.
- [Risk] Users with gtag/ad-blockers historically blocked trackers — [Mitigation] Umami is cookieless and lightweight; still subject to browser blocking, but no consent gate depends on it either way.
- [Risk] Revenue report double-counts if Continue is clicked twice — [Mitigation] the button disables after one click (by design); basket re-open doesn't re-fire.
- [Risk] No structured basket contents for reporting — [Mitigation] documented; revenue + currency + funnel are the carried signals.

## Migration Plan

1. Implement on a branch; `astro build` + `astro preview` — verify tracker absent in dev, present in prod, events fire in the browser console.
2. Deploy to `homebread.nl`.
3. Owner creates the Umami website, pastes the website ID into `site.ts`, rebuilds/redeploys.
4. Verify in Umami Cloud (real-time events).
5. Search Console: create property, paste verification token, submit sitemap.
6. Rollback: revert the commit.

## Open Questions

- The website ID and Search Console token are owner-provided; the code path is wired and honest about being incomplete until both exist.
