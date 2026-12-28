import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';
import { legacyGuideRedirects } from './src/lib/crawl-paths.mjs';

const site = new URL(process.env.SITE_URL || 'https://irpguniverse.com');
const readContent = name => JSON.parse(readFileSync(new URL('./src/content/' + name + '.json', import.meta.url), 'utf8'));
const archive = readContent('wordpress-posts');
const fieldNotes = new Map(readContent('field-notes').map(note => [note.id, note]));
const briefings = new Map(readContent('news-briefings').map(note => [note.id, note]));
const archiveImages = new Map(archive.map(post => [post.slug, post.image]));
const excluded = new Set([
  '/search/',
  ...legacyGuideRedirects.keys(),
]);

export default defineConfig({
  site: site.href,
  output: 'static',
  trailingSlash: 'always',
  vite: { build: { assetsInlineLimit: 0 } },
  adapter: node({ mode: 'standalone' }),
  integrations: [sitemap({
    filter: page => {
      const { pathname } = new URL(page);
      return !excluded.has(pathname) && !/^\/games\/[^/]+\/stage\/0\/$/.test(pathname);
    },
    customPages: [new URL('/news/dispatch/', site).href],
    customSitemaps: ['/news/dispatch-sitemap.xml', '/news/sitemap.xml'].map(path => new URL(path, site).href),
    namespaces: { image: true, news: false, video: false, xhtml: false },
    serialize(item) {
      const [section, slug, id] = new URL(item.url).pathname.split('/').filter(Boolean);
      const briefing = section === 'news' && slug === 'briefings' ? briefings.get(id) : undefined;
      const note = section === 'guides' ? fieldNotes.get(slug) : briefing;
      const game = section === 'games' ? slug : note?.game;
      const image = note?.image?.src ?? (game ? '/game-art/' + game + '.webp' : archiveImages.get(section));
      const lastmod = briefing?.updatedAt ?? briefing?.publishedAt ?? briefing?.date;
      return {
        ...item,
        ...(lastmod ? { lastmod } : {}),
        ...(image && existsSync(new URL('./public' + image, import.meta.url)) ? { img: [new URL(image, site).href] } : {}),
      };
    },
  })],
});
