# Spec Delta

## Purpose

Makes the site verifiable in Google Search Console for the `homebread.nl` domain, so search performance and index coverage can be monitored without manual fetching of the source.

## ADDED Requirements

### Requirement: Search Console verification meta tag
The site SHALL render a `google-site-verification` meta tag in the head, configured through site config. The tag SHALL be present but carry a placeholder-empty token until the Search Console property exists and the token is pasted.

#### Scenario: Site built with a verification token configured
- **WHEN** the site config sets a Search Console verification token
- **THEN** the `<head>` contains `<meta name="google-site-verification" content="<token>" />`

#### Scenario: Token not yet configured
- **WHEN** the site config has no Search Console verification token
- **THEN** the site still builds and no verification tag is rendered

### Requirement: Sitemap and robots.txt point at the live domain
The site SHALL generate a sitemap at the root path and `robots.txt` SHALL reference it with the `https://homebread.nl/` URL, so the site can be submitted to Search Console at that URL.

#### Scenario: Production build
- **WHEN** the site is built for production
- **THEN** `dist/sitemap-index.xml` exists and references `https://homebread.nl/`, and `robots.txt` references the same sitemap URL
