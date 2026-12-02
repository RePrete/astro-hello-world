/**
 * Demo facts — the single source of truth for every placeholder on the page.
 *
 * EVERYTHING in this file is placeholder demo data. To go live, replace the
 * values here (domain, address, phone, geo, hours, email) and the facts
 * propagate to the layout, footer, delivery section and JSON-LD. Search for
 * `site.` / `demo-facts` to find every consumer.
 */

export const site = {
	name: 'Golden Crust',
	/** Placeholder domain — clearly marked, find-and-replace when a real one exists. */
	domain: 'https://goldencrust.demo',
	url: 'https://goldencrust.demo',
	address: {
		streetAddress: '12 Flour Street',
		addressLocality: 'Amsterdam',
		addressCountry: 'NL',
	},
	/** Placeholder coordinates for Amsterdam (demo only). */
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
	/** Placeholder contact — do not ship as if real. */
	email: 'hello@goldencrust.example',
	phone: '(555) 012-3456',
	/** Free-delivery threshold in EUR. */
	freeDeliveryThreshold: 15,
	description:
		'Hand-mixed sourdough, baguette, whole wheat and seeded rye — baked fresh every morning and delivered across Amsterdam. Parbaked Boule available for home finishing.',
	title: 'Golden Crust — Fresh Bread Delivered in Amsterdam',
	/** Demo note: checkout is coming soon. Visible in the delivery section. */
	demoNote: 'Checkout is coming soon — this is a demo site testing interest in Amsterdam bread delivery.',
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
