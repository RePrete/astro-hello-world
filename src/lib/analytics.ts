/**
 * Product analytics — single entry point for all event tracking.
 *
 * Events fire with a cart snapshot so demand can be measured later.
 * Whitelisted events (`continue_clicked`, `add_to_cart`) are forwarded to
 * Google Analytics 4 — only when the GA tag is present and the visitor has
 * granted consent. Unlisted events stay console/endpoint-only.
 *
 * To ship events to a custom endpoint: set ENDPOINT (or replace the
 * implementation) — call sites don't need to change.
 */

/** Where events are POSTed as JSON. null = log to console only. */
const ENDPOINT: string | null = null;
// e.g. 'https://your-collector.example/events'

export interface CartSnapshot {
	items: Array<{ id: string; name: string; qty: number; price: number }>;
	count: number;
	total: number;
}

export interface TrackOptions {
	/** Log the full payload to the console in all environments (default: dev-only debug). */
	console?: boolean;
}

const FORWARDED_EVENTS = new Set(['continue_clicked', 'add_to_cart']);

function ga4Items(cart: CartSnapshot) {
	return cart.items.map((i) => ({
		item_id: i.id,
		item_name: i.name,
		price: i.price,
		quantity: i.qty,
	}));
}

function forwardToGA4(event: string, payload: Record<string, unknown>): void {
	if (!FORWARDED_EVENTS.has(event)) return;
	const w = window as unknown as Record<string, any>;
	const gtag = w.gtag;
	if (typeof gtag !== 'function') return;
	if (!w.__consentGranted) return;

	const cart = payload.cart as CartSnapshot | undefined;

	if (event === 'continue_clicked') {
		if (!cart || cart.count === 0) return; // empty basket: no event
		gtag('event', 'continue_clicked', {
			currency: 'EUR',
			value: cart.total,
			items: ga4Items(cart),
		});
		return;
	}

	if (event === 'add_to_cart') {
		gtag('event', 'add_to_cart', {
			currency: 'EUR',
			value: cart?.total ?? 0,
			items: ga4Items(cart ?? { items: [], count: 0, total: 0 }),
			item_id: payload.item,
			quantity: payload.qty,
		});
	}
}

export function track(
	event: string,
	payload: Record<string, unknown> = {},
	opts: TrackOptions = {},
): void {
	const body: Record<string, unknown> = {
		event,
		...payload,
		timestamp: new Date().toISOString(),
	};

	if (opts.console) console.log(`[analytics] ${event}`, body);
	else if (import.meta.env.DEV) console.debug('[analytics]', body);

	forwardToGA4(event, payload);

	if (ENDPOINT && typeof fetch !== 'undefined') {
		fetch(ENDPOINT, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(body),
			keepalive: true,
		}).catch(() => {
			/* never block the user on analytics */
		});
	}
}
