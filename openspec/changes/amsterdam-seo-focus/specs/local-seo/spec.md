# Spec Delta

## Purpose

The single-page site presents Golden Crust as an Amsterdam-focused bread
delivery business and carries the local, social and technical SEO signals
search engines and link-previewers rely on, with placeholder demo data clearly
marked and find-and-replaceable.

## ADDED Requirements

### Requirement: Amsterdam-first visible copy
The site SHALL present the page as Amsterdam bread delivery in the first
viewport (H1 and hero lede), and SHALL anchor the main sections on Amsterdam
delivery without keyword stuffing — mentions SHALL stay natural and limited
to where they describe real intent.

#### Scenario: First viewport names Amsterdam
- **WHEN** a visitor first loads the page
- **THEN** the H1 or hero lede contains the words "Amsterdam" and "delivery" (or equivalent delivery framing) within the first viewport

#### Scenario: Delivery section exists
- **WHEN** the visitor scrolls past the breads
- **THEN** the page shows a delivery section stating free delivery over €15 within Amsterdam, opening hours, the address, and a coming-soon/demo note

### Requirement: Search metadata and share cards
The site SHALL ship a canonical URL, title and description focused on Amsterdam bread delivery, and Open Graph/Twitter tags (including an absolute og:image and twitter:image) so the page is legible and shareable.

#### Scenario: Share card renders
- **WHEN** the page URL is shared (or inspected in a link-preview tool)
- **THEN** the card uses the site's canonical URL, its Amsterdam-focused title/description, and a valid absolute og:image

#### Scenario: Canonical present
- **WHEN** the page HTML is rendered
- **THEN** a `<link rel="canonical">` is present with the site's absolute URL

### Requirement: Local structured data
The site SHALL provide JSON-LD structured data describing the business as an Amsterdam bakery with delivery intent, including the site URL, street address/locality, geo, opening hours, areaServed, and priceRange.

#### Scenario: Structured data present
- **WHEN** the page HTML is rendered
- **THEN** one `application/ld+json` block describes the business as a `Bakery` located in Amsterdam with areaServed Amsterdam, hours consistent with the visible page, and a geo coordinate

### Requirement: Sitemap and robots
The site SHALL be discoverable by crawlers: `dist/sitemap-index.xml` exists after build, and `robots.txt` references it with the site's absolute URL.

#### Scenario: Build emits sitemap
- **WHEN** `npm run build` completes
- **THEN** `dist/sitemap-index.xml` (or `dist/sitemap.xml`) exists and lists the site's canonical URL

#### Scenario: robots.txt points at sitemap
- **WHEN** a crawler fetches `/robots.txt`
- **THEN** the response contains a `Sitemap:` line with the absolute URL of the generated sitemap

### Requirement: Placeholder data is honestly marked
The site SHALL keep placeholder demo facts (domain, address, phone) find-and-replaceable and clearly labeled as placeholders, so no placeholder reads as a real, established business.

#### Scenario: Placeholders findable
- **WHEN** a maintainer searches the codebase for demo facts
- **THEN** the placeholder domain and address appear in a small number of clearly labeled places (README + site config + one copy source), and the README states the site is a demo

#### Scenario: Demo note visible
- **WHEN** a visitor reads the delivery/visit section
- **THEN** the page states that checkout is coming soon / the site is a demo, without fabricating a delivery radius or real business credentials
