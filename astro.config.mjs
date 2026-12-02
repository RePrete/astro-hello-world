// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://homebread.nl';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [sitemap()],
});
