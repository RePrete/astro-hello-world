/**
 * Site facts — the single source of truth for every user-facing constant.
 *
 * Values here propagate to the layout, footer, delivery section, JSON-LD and
 * analytics. Search for `site.` to find every consumer.
 */

export const site = {
	name: 'HomeBread',
	url: 'https://homebread.nl',
	/** City served — delivery only, no street address is published. */
	locality: 'Amsterdam',
	/** Delivery schedule — local delivery from and to the city. */
	deliveryFrequency: 'every other day',
	email: 'contact@homebread.nl',
	/** Free-delivery threshold in EUR. */
	freeDeliveryThreshold: 15,
	description:
		'Hand-mixed sourdough, baguette, whole wheat and seeded rye — baked fresh every morning and delivered across Amsterdam. Parbaked Boule available for home finishing.',
	title: 'HomeBread — Fresh Bread Delivered in Amsterdam',
	/** Visible in the delivery section and cart note. */
	checkoutNote: "Checkout is coming soon — this site is in early access. If you\'d like to try before it launches, write us at contact@homebread.nl.",
	/** Umami website ID — included in the tracking script tag. */
	umamiWebsiteId: '87b6fb00-6bee-4734-90ff-4857461ff35c',
	/** Google Analytics 4 measurement ID — loaded only after cookie consent. */
	googleAnalyticsId: 'G-BWHHGPPJ0Q',
	/** Search Console verification token — empty until the Search Console property exists and the token is pasted. */
	searchConsoleVerification: '',
};
