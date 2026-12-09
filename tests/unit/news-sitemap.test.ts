import { expect, it } from 'vitest';
import { buildDispatchSitemap } from '../../src/lib/news-sitemap';
import { newsroomEntry } from '../../scripts/newsroom-store.mjs';
import seed from '../../src/content/newsroom-seed.json';

const site = new URL('https://irpguniverse.com');
const story = newsroomEntry.parse(seed[0]);
const now = Date.parse('2026-12-09T13:00:00Z');
const stories = [
  { ...story, id: '10', title: 'Sword & shield <patch>', published: '2026-12-09T12:00:00.000Z' },
  { ...story, id: '11', published: '2026-12-06T11:00:00.000Z' },
  { ...story, id: '12', published: '2026-12-10T11:00:00.000Z' },
  { ...story, id: '10', published: '2026-12-09T11:00:00.000Z' },
];

it('keeps all published URLs in the general feed, once each', () => {
  const xml = buildDispatchSitemap(stories, site, false, now);
  expect(xml).toContain('/news/dispatch/11/');
  expect(xml).not.toContain('/news/dispatch/12/');
  expect(xml.match(/\/news\/dispatch\/10\//g)).toHaveLength(1);
  expect(xml).not.toContain('<news:news>');
});

it('publishes only the last two days in the news feed and escapes XML', () => {
  const xml = buildDispatchSitemap(stories, site, true, now);
  expect(xml).toContain('<news:title>Sword &amp; shield &lt;patch&gt;</news:title>');
  expect(xml).toContain('<news:publication_date>2026-12-09T12:00:00.000Z</news:publication_date>');
  expect(xml).not.toContain('/news/dispatch/11/');
  expect(xml).not.toContain('/news/dispatch/12/');
});
