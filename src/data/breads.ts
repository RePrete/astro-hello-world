/**
 * The bread menu — single source of truth for the landing page and the cart.
 * Prices are in EUR.
 */

export type BreadVariant = 'sourdough' | 'baguette' | 'wheat' | 'rye';

export interface Bread {
	id: string;
	name: string;
	description: string;
	/** Price in EUR (e.g. 7.5) */
	price: number;
	variant: BreadVariant;
	/** Crust colour used for the cart item swatch */
	art: string;
	/** Rendered with the larger featured layout */
	featured?: boolean;
}

/** Fully-baked loaves — the main menu grid. */
export const breads: Bread[] = [
	{
		id: 'sourdough',
		name: 'Sourdough Boule',
		description:
			'Forty-eight hours in the fridge before the oven — thick, crackling crust, soft open crumb.',
		price: 7.5,
		variant: 'sourdough',
		art: '#c99a5b',
		featured: true,
	},
	{
		id: 'baguette',
		name: 'Crusty Baguette',
		description:
			'Thin, crisp and airy. Good with butter, better with a sharp cheese.',
		price: 4.5,
		variant: 'baguette',
		art: '#b98a4e',
	},
	{
		id: 'wheat',
		name: 'Whole Wheat',
		description:
			'Whole grain milled dark, a little nutty. Keeps for days — the weekday loaf.',
		price: 5.75,
		variant: 'wheat',
		art: '#8a6a44',
	},
	{
		id: 'rye',
		name: 'Seeded Rye',
		description:
			'Dark, a little sour, loaded with caraway, flax and sunflower. Built for a long lunch.',
		price: 5.25,
		variant: 'rye',
		art: '#4b392e',
	},
];

/**
 * Parbaked variants — partially baked, frozen, finished at home.
 * Only the Sourdough Boule is offered this way.
 */
export const parbakedBreads: Bread[] = [
	{
		id: 'sourdough-parbaked',
		name: 'Sourdough Boule — Parbaked',
		description:
			'Part-baked to about 80%, then rapidly cooled and frozen. Finish it in a hot oven for a normal, crusty loaf — no morning-hours effort.',
		price: 6.5,
		variant: 'sourdough',
		art: '#c99a5b',
	},
];

/** Everything that can be added to the cart. */
export const allBreads: Bread[] = [...breads, ...parbakedBreads];

/** Format a price in EUR, e.g. 7.5 → "€7.50" */
export const formatPrice = (value: number): string =>
	new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(value);
