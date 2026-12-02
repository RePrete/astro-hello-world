/**
 * Site facts — the single source of truth for every user-facing constant.
 *
 * Values here propagate to the layout, footer, delivery section, JSON-LD and
 * analytics. Search for `site.` to find every consumer.
 */

export const site = {
	name: 'Golden Crust',
	domain: 'https://homebread.nl',
	url: 'https://homebread.nl',
	address: {
		streetAddress: '12 Flour Street',
		addressLocality: 'Amsterdam',
		addressCountry: 'NL',
	},
	/** Coordinates for Amsterdam. */
	geo: {
		latitude: 52.3676,
		longitude: 4.9041,
	},
	/** Opening hours — keep in sync with the visible page. */
	hours: [
		{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '18:00' },
		{ days: ['Saturday'], opens: '08:00', closes: '17:00' },
		{ days: ['Sunday'], opens: '08:00', closes: '16:00' },
	],
	email: 'hello@goldencrust.example',
	phone: '(555) 012-3456',
	/** Free-delivery threshold in EUR. */
	freeDeliveryThreshold: 15,
	description:
		'Hand-mixed sourdough, baguette, whole wheat and seeded rye — baked fresh every morning and delivered across Amsterdam. Parbaked Boule available for home finishing.',
	title: 'Golden Crust — Fresh Bread Delivered in Amsterdam',
	/** Visible in the delivery section and cart note. */
	checkoutNote: "Checkout is coming soon — this site is in early access. If you\'d like to try before it launches, write us at hello@goldencrust.example.",
	/** Umami website ID — included in the tracking script tag. */
	umamiWebsiteId: '87b6fb00-6bee-4734-90ff-4857461ff35c',
	/** Search Console verification token — empty until the Search Console property exists and the token is pasted. */
	searchConsoleVerification: '',
};

/** Human-readable hours string, e.g. "Mon–Fri 7:00–18:00 · Sat 8:00–17:00 · Sun 8:00–16:00". */
export const hoursLabel = site.hours
	.map((h) => {
		const days =
			h.days.length === 1
				? h.days[0].slice(0, 3)
				: `${h.days[0].slice(0, 3)}–${h.days[h.days.length - 1].slice(0, 3)}`;
		const fmt = (t: string) => t.replace(/^0/, '');
		return `${days} ${fmt(h.opens)}–${fmt(h.closes)}`;
	})
	.join(' · ');
