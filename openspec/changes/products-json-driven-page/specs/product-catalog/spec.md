# Spec Delta

## Purpose

Defines the product catalog as the single source of truth for the bakery's
menu: what each product is, which ones can be parbaked, and how products are
presented on the page and consumed by the cart.

## ADDED Requirements

### Requirement: Products are sourced from the catalog
The page SHALL render its food products exclusively from the product catalog
(name, description, image, price, parbaked flag), with no hard-coded product
list elsewhere in the code.

#### Scenario: Page renders the full catalog
- **WHEN** the landing page is built
- **THEN** a card is rendered for every catalog entry, using its name, description, price and image

### Requirement: Loaf products can be parbaked
The page SHALL offer only the products flagged parbaked in the catalog as
parbaked options; products not flagged parbaked SHALL NOT appear in the parbaked section or as parbaked variants.

#### Scenario: Parbaked section shows only loaf products
- **WHEN** the page is built
- **THEN** the parbaked section lists exactly the catalog entries flagged parbaked (Country Loaf and Whole Wheat)

#### Scenario: Fresh-only products excluded
- **WHEN** the page is built
- **THEN** the focaccia and rolls never appear in the parbaked section or as parbaked variants

### Requirement: Products render with their real images
Each product SHALL render its photo via the build's image pipeline (responsive, optimized), not a hand-drawn illustration.

#### Scenario: Product card shows the real product photo
- **WHEN** a product card is rendered
- **THEN** it displays the product's photo as an optimized responsive image with descriptive alt text, with no SVG placeholder

### Requirement: Catalog products feed the cart
Every catalog product SHALL be addable to the basket, matching the current cart behavior (quantity controls, localStorage persistence, free-delivery threshold).

#### Scenario: Cart carries catalog product identity
- **WHEN** a user adds a product to the basket
- **THEN** the basket item is identified by the product's catalog id and shows its name and price

### Requirement: Placeholder content is clearly placeholder
Until real product data (names, prices, descriptions) replaces invented
placeholder values, the catalog SHALL be the single find-and-replace target.

#### Scenario: One file governs the menu
- **WHEN** a developer edits a product's name, description or price
- **THEN** the change propagates to the grid, parbaked section and cart without touching component code
