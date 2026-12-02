# Spec Delta

## Purpose

Measures real demand for the bakery: baseline page views, basket activity and full cart payloads on the "Continue" action, delivered to Google Analytics 4 only after the visitor consents, with a privacy-honest default.

## ADDED Requirements

### Requirement: Consent-gated GA4 loading
The site SHALL load the GA4 tag only for production builds, configured with a measurement ID, and analytics storage SHALL default to denied; only an explicit visitor accept decision SHALL grant analytics and advertising storage.

#### Scenario: Production page load without consent
- **WHEN** a visitor loads the site in production
- **THEN** the GA4 tag is present but `analytics_storage` and advertising storage default to denied, and no analytics event is sent

#### Scenario: Visitor accepts consent
- **WHEN** a visitor accepts the cookie consent banner
- **THEN** GA4 analytics and advertising storage upgrade to granted and subsequent events are sent

#### Scenario: Visitor declines consent
- **WHEN** a visitor declines the cookie consent banner
- **THEN** GA4 storage remains denied and subsequent events are not sent

#### Scenario: Development build
- **WHEN** the site is served in development
- **THEN** no GA4 tag is loaded and all event tracking stays local (console only)

### Requirement: Consent banner
The site SHALL present a cookie consent banner that lets visitors accept or decline analytics storage, with the decision persisted across visits.

#### Scenario: First visit
- **WHEN** a visitor loads the site for the first time and no consent decision is stored
- **THEN** the banner is visible and defaults to no choice selected

#### Scenario: Returning visitor
- **WHEN** a visitor loads the site with a stored consent decision
- **THEN** the banner is not shown and the decision is applied

### Requirement: Cart payload on Continue
When the visitor clicks "Continue" with a non-empty basket, the site SHALL send a GA4 event carrying the full cart contents.

#### Scenario: Continue with basket contents
- **WHEN** the visitor clicks "Continue" with items in the basket
- **THEN** a GA4 event is sent with the event name `continue_clicked`, an `items` array (item_id, item_name, price, quantity), `currency: 'EUR'` and `value` equal to the basket total

### Requirement: Basket activity events forwarded to GA4
The site SHALL send GA4 events for the primary basket-activity signals, and SHALL NOT send low-value noise events.

#### Scenario: Add to cart
- **WHEN** the visitor adds an item to the basket
- **THEN** a GA4 event `add_to_cart` is sent with the item identifier and its quantity plus a cart snapshot

#### Scenario: Low-value events are not forwarded
- **WHEN** the visitor opens the basket, changes quantity or removes an item
- **THEN** no `open_cart`, `change_qty` or `remove_from_cart` event is sent to GA4
