import { expect, test } from '@playwright/test';
import { load } from 'cheerio';
import { readFileSync } from 'node:fs';

const archive: { slug: string }[] = JSON.parse(readFileSync('src/content/wordpress-posts.json', 'utf8'));
const setup: { id: string }[] = JSON.parse(readFileSync('src/content/setup-guides.json', 'utf8'));
const missables: { id: string }[] = JSON.parse(readFileSync('src/content/missables.json', 'utf8'));

test('@smoke exposes the sitemap index through robots.txt', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(robots.headers()['content-type']).toContain('text/plain');
  expect(await robots.text()).toMatch(/Sitemap: https:\/\/irpguniverse\.com\/sitemap-index\.xml/);
  expect(await robots.text()).toContain('Disallow: /api/');
  expect(await robots.text()).not.toMatch(/^Disallow: \/$/m);

  const alias = await request.get('/sitemap.xml', { maxRedirects: 0 });
  expect(alias.status()).toBe(301);
  expect(alias.headers().location).toBe('/sitemap-index.xml');

  const index = await request.get('/sitemap-index.xml');
  expect(index.ok()).toBe(true);
  const $ = load(await index.text(), { xml: true });
  expect($('sitemapindex > sitemap > loc').toArray().map(node => new URL($(node).text()).pathname))
    .toEqual(expect.arrayContaining(['/sitemap-0.xml', '/news/sitemap.xml', '/news/dispatch-sitemap.xml']));
});

test('sitemaps expose canonical guide paths and separate news discovery', async ({ request }) => {
  const sitemap = await request.get('/sitemap-0.xml');
  expect(sitemap.ok()).toBe(true);
  const $ = load(await sitemap.text(), { xml: true });
  const locations = $('urlset > url > loc').toArray().map(node => new URL($(node).text()).pathname);
  expect(new Set(locations).size).toBe(locations.length);
  expect(locations).toEqual(expect.arrayContaining(['/walkthroughs/', '/news/dispatch/', '/games/stardew-valley/stage/1/']));
  expect(locations.some(path => path.endsWith('/stage/0/'))).toBe(false);
  expect(locations).not.toContain('/search/');
  expect(locations).not.toContain('/game/');
  expect(locations).toEqual(expect.arrayContaining(archive.map(post => '/' + post.slug + '/')));
  expect(locations).toEqual(expect.arrayContaining(['/settings/', ...setup.map(guide => '/games/' + guide.id + '/settings/')]));
  expect(locations).toEqual(expect.arrayContaining(['/missables/', ...missables.map(guide => '/games/' + guide.id + '/missables/')]));
  expect($('url').filter((_, node) => $(node).children('loc').text().endsWith('/games/stardew-valley/stage/1/'))
    .find('image\\:loc').text()).toMatch(/\/game-art\/stardew-valley\.webp$/);

  for (const path of ['/news/dispatch-sitemap.xml', '/news/sitemap.xml']) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/xml');
  }
  expect(await (await request.get('/news/sitemap.xml')).text()).toContain('xmlns:news=');
  const overview = await request.get('/games/stardew-valley/stage/0/');
  expect(overview.ok()).toBe(true);
  expect(await overview.text()).toMatch(/<meta name="robots" content="noindex, follow"/);
});
