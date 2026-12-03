/**
 * Product catalog — the single source of truth for the menu.
 *
 * Data lives in `products.json` (id, name, description, weight, image key,
 * price, parbaked flag + parbakedPrice). This module resolves image keys to
 * Astro-ready image metadata, validates the catalog at build time, and
 * derives the parbaked variants shown in the #parbaked section.
 *
 * To add or update a product, edit products.json — nothing else.
 */

import productsJson from './products.json';
import type { ImageMetadata } from 'astro:assets';

/** Shape of a raw catalog entry in products.json. */
interface ProductDefinition {
	id: string;
	name: string;
	description: string;
	/** Approx. portion size, shown on the card, e.g. "≈ 800 g" */
	weight: string;
	/** Key for an image in src/assets (file stem, without extension) */
	image: string;
	price: number;
	parbaked?: boolean;
	parbakedPrice?: number;
}

/** A validated catalog entry with a resolved image. */
export interface Product {
	id: string;
	name: string;
	description: string;
	/** Approx. portion size, e.g. "≈ 800 g" */
	weight: string;
	image: ImageMetadata;
	/** Price in EUR */
	price: number;
	parbaked: boolean;
	parbakedPrice?: number;
}

// Resolve every bundled image once — keys are file stems ("bread", "whole_wheat_bread", ...)
const assetModules = import.meta.glob('../assets/*.{jpeg,jpg,png,webp,avif}', {
	eager: true,
}) as Record<string, { default: ImageMetadata }>;

const imageByKey = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(assetModules)) {
	const file = path.split('/').pop() ?? '';
	const stem = file.replace(/\.[^.]+$/, '');
	imageByKey.set(stem, mod.default);
}

const failures: string[] = [];
const seen = new Set<string>();

const _freshProducts: Product[] = (productsJson as ProductDefinition[]).map((entry, index) => {
	const label = entry?.id ?? `entry #${index + 1}`;

	if (!entry || typeof entry !== 'object') {
		failures.push(`${label}: not an object`);
		return null as unknown as Product;
	}
	if (typeof entry.id !== 'string' || entry.id.trim() === '') {
		failures.push(`${label}: "id" must be a non-empty string`);
	} else if (seen.has(entry.id)) {
		failures.push(`${entry.id}: duplicate id`);
	} else {
		seen.add(entry.id);
	}
	if (typeof entry.name !== 'string' || entry.name.trim() === '') {
		failures.push(`${label}: "name" must be a non-empty string`);
	}
	if (typeof entry.description !== 'string' || entry.description.trim() === '') {
		failures.push(`${label}: "description" must be a non-empty string`);
	}
	if (typeof entry.weight !== 'string' || entry.weight.trim() === '') {
		failures.push(`${label}: "weight" must be a non-empty string`);
	}
	const image = typeof entry.image === 'string' ? imageByKey.get(entry.image) : undefined;
	if (!image) {
		failures.push(`${label}: image key "${entry.image}" not found in src/assets (available: ${[...imageByKey.keys()].join(', ')})`);
	}
	if (typeof entry.price !== 'number' || !Number.isFinite(entry.price) || entry.price <= 0) {
		failures.push(`${label}: "price" must be a positive number`);
	}
	if (entry.parbaked === true) {
		if (typeof entry.parbakedPrice !== 'number' || !Number.isFinite(entry.parbakedPrice) || entry.parbakedPrice <= 0) {
			failures.push(`${label}: parbaked entry must carry a positive "parbakedPrice"`);
		}
	}
	if (entry.parbaked !== true && entry.parbaked !== false && entry.parbaked !== undefined) {
		failures.push(`${label}: "parbaked" must be a boolean`);
	}

	if (failures.length > 0) return entry as Product; // placeholder, discarded below

	return {
		id: entry.id,
		name: entry.name,
		description: entry.description,
		weight: entry.weight,
		image: image as ImageMetadata,
		price: entry.price,
		parbaked: entry.parbaked === true,
		...(entry.parbaked === true && typeof entry.parbakedPrice === 'number' && entry.parbakedPrice > 0
			? { parbakedPrice: entry.parbakedPrice }
			: {}),
	};
});

if (failures.length > 0) {
	throw new Error(`products.json is invalid:\n  - ${failures.join('\n  - ')}`);
}

/** Fresh products — the main grid. */
export const freshProducts: Product[] = _freshProducts;
/** The full catalog (fresh products). Alias for `freshProducts`. */
export const products: Product[] = _freshProducts;

/** Parbaked variants — one per flagged fresh product. */
export const parbakedProducts: Product[] = _freshProducts
	.filter((p) => p.parbaked === true && p.parbakedPrice !== undefined)
	.map((p) => ({
		...p,
		id: `${p.id}-parbaked`,
		name: `${p.name} — Parbaked`,
		price: p.parbakedPrice as number,
		parbaked: true,
	}));

/** Everything that can be added to the cart. */
export const allProducts: Product[] = [..._freshProducts, ...parbakedProducts];

/** Format a price in EUR, e.g. 7.5 → "€7.50" */
export const formatPrice = (value: number): string =>
	new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(value);
