import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://irpguniverse.com',
  output: 'static',
  trailingSlash: 'always',
  vite: { build: { assetsInlineLimit: 0 } },
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap({ filter: page => new URL(page).pathname !== '/search/' })],
});
