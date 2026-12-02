# Spec Delta

## Purpose

Measures real demand for the bakery — page views, basket activity and the cart value of "Continue" clicks — through Umami, without cookies, consent gates or third-party surveillance.

## ADDED Requirements

### Requirement: Production-only Umami tracker
The site SHALL load the Umami tracker only for production builds, gated on a website ID configured in site config. The tracker SHALL NOT be loaded in development.

#### Scenario: Production page load
- **WHEN** a visitor loads the site in production and a website ID is configured
- **THEN** the Umami tracker script is present in the page and records the page view automatically

#### Scenario: Development build
- **WHEN** the site is served in development
- **THEN** no Umami tracker is loaded and no events are sent to Umami

#### Scenario: Website ID not configured
- **WHEN** no website ID is configured
- **THEN** the site builds and no Umami tracker is rendered

### Requirement: No cookies or consent banner
The site SHALL NOT set cookies or a cookie consent banner for analytics. The tracker SHALL be cookieless.

#### Scenario: First visit
- **WHEN** a visitor loads the site
- **THEN** no cookie banner is shown and no analytics-related cookie is set by the page

### Requirement: Continue click with cart value
When the visitor clicks "Continue" with a non-empty basket, the site SHALL send a Umami event carrying the basket value, with `revenue` equal to the basket total and `currency: 'EUR'`.

#### Scenario: Continue with basket contents
- **WHEN** the visitor clicks "Continue" with items in the basket
- **THEN** a Umami event `continue_clicked` is sent with `revenue` = basket total and `currency` = `EUR`

#### Scenario: Continue with empty basket
- **WHEN** the visitor clicks "Continue" with an empty basket
- **THEN** no `continue_clicked` event is sent

### Requirement: Basket activity events
The site SHALL send a Umami event when the visitor adds an item to the basket, and SHALL NOT send low-value noise events.

#### Scenario: Add to cart
- **WHEN** the visitor adds an item to the basket
- **THEN** a Umami event `add_to_cart` is sent with the item identifier and its quantity

#### Scenario: Low-value events are not tracked
- **WHEN** the visitor opens the basket, changes quantity or removes an item
- **THEN** no `open_cart`, `change_qty` or `remove_from_cart` event is sent to Umami
