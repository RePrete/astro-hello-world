// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Placeholder domain — replace with the real domain (and update src/data/site.ts)
// when the demo goes live. Find-and-replace friendly.
const site = 'https://goldencrust.demo';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [sitemap()],
});
