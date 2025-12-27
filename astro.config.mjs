// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Update this to your GitHub Pages URL or custom domain
	// For GitHub Pages: https://libertras.github.io
	// For custom domain: https://libertras.com
	site: 'https://libertras.github.io',
	// If deploying to a subpath (e.g., /blog), uncomment:
	// base: '/blog',
	integrations: [mdx(), sitemap()],
	// Build output for GitHub Pages
	output: 'static',
});
