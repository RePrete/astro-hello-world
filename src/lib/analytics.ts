/**
 * Product analytics — single entry point for all event tracking.
 *
 * Events fire with a cart snapshot so demand can be measured later.
 * Whitelisted events (`continue_clicked`, `add_to_cart`) are forwarded to
 * Umami — only when the Umami tracker is present. Unlisted events stay
 * console/endpoint-only.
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

function forwardToUmami(event: string, payload: Record<string, unknown>): void {
	if (!FORWARDED_EVENTS.has(event)) return;
	const umami = (window as unknown as Record<string, any>).umami;
	if (!umami || typeof umami.track !== 'function') return;

	const cart = payload.cart as CartSnapshot | undefined;

	if (event === 'continue_clicked') {
		if (!cart || cart.count === 0) return; // empty basket: no event
		umami.track('continue_clicked', {
			revenue: cart.total,
			currency: 'EUR',
		});
		return;
	}

	if (event === 'add_to_cart') {
		umami.track('add_to_cart', {
			item_id: payload.item,
			qty: payload.qty,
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

	forwardToUmami(event, payload);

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
