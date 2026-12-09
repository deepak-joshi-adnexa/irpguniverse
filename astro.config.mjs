import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

import { readFileSync } from 'node:fs';

const archive = JSON.parse(readFileSync(new URL('./src/content/wordpress-posts.json', import.meta.url), 'utf8'));
const excluded = new Set(['/search/', ...archive.filter(post => /lorem ipsum/i.test(post.html)).map(post => '/'+post.slug+'/')]);

export default defineConfig({
  site: process.env.SITE_URL || 'https://irpguniverse.com',
  output: 'static',
  trailingSlash: 'always',
  vite: { build: { assetsInlineLimit: 0 } },
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap({ filter: page => !excluded.has(new URL(page).pathname) })],
});
