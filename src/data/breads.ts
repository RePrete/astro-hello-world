/**
 * The bread menu — single source of truth for the landing page and the cart.
 * Prices are in EUR.
 */

export type BreadVariant = 'sourdough' | 'baguette' | 'wheat' | 'rye';

export interface Bread {
	id: string;
	name: string;
	tagline: string;
	description: string;
	/** Price in EUR (e.g. 7.5) */
	price: number;
	variant: BreadVariant;
	/** Crust colour used for the cart item swatch */
	art: string;
	bestseller?: boolean;
}

export const breads: Bread[] = [
	{
		id: 'sourdough',
		name: 'Sourdough Boule',
		tagline: 'Long-fermented',
		description:
			'A 48-hour slow ferment, a crackling crust and a custardy, open crumb. Our signature loaf.',
		price: 7.5,
		variant: 'sourdough',
		art: '#c99a5b',
		bestseller: true,
	},
	{
		id: 'baguette',
		name: 'Crusty Baguette',
		tagline: 'Classic French',
		description:
			'Long, crisp and airy with a deep golden crust — made for sandwiches and olive oil.',
		price: 4.5,
		variant: 'baguette',
		art: '#b98a4e',
	},
	{
		id: 'wheat',
		name: 'Whole Wheat',
		tagline: 'Stone-milled',
		description:
			'Gentle, nutty and hearty. Stone-milled whole grain with a soft crumb that keeps well.',
		price: 5.75,
		variant: 'wheat',
		art: '#8a6a44',
	},
	{
		id: 'rye',
		name: 'Seeded Rye',
		tagline: 'Malt & seeds',
		description:
			'Dark, tangy rye with caraway, flax and sunflower seeds. Slightly sweet, deeply satisfying.',
		price: 5.25,
		variant: 'rye',
		art: '#4b392e',
	},
];

/** Format a price in EUR, e.g. 7.5 → "€7.50" */
export const formatPrice = (value: number): string =>
	new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(value);
