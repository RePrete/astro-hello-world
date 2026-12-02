/**
 * Product analytics — single entry point for all event tracking.
 *
 * Events fire with a cart snapshot so demand can be measured later.
 * To ship data: set ENDPOINT (or replace the implementation) —
 * call sites don't need to change.
 */

/** Where events are POSTed as JSON. null = log to console only. */
const ENDPOINT: string | null = null;
// e.g. 'https://your-collector.example/events'

export interface CartSnapshot {
	items: Array<{ id: string; qty: number; price: number }>;
	count: number;
	total: number;
}

export interface TrackOptions {
	/** Log the full payload to the console in all environments (default: dev-only debug). */
	console?: boolean;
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
