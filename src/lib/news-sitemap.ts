import { readNewsroom } from '../../scripts/newsroom-store.mjs';
import briefings from '../content/news-briefings.json';

type Story = Awaited<ReturnType<typeof readNewsroom>>[number];
type SitemapStory = { path: string; title: string; published: string };
const maxNewsAge = 2 * 24 * 60 * 60 * 1000;
const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&apos;');

const editorialNews: SitemapStory[] = briefings.flatMap(story => story.kind === 'News' && story.publishedAt
  ? [{ path: '/news/briefings/' + story.id + '/', title: story.title, published: story.publishedAt }]
  : []);

export function buildDispatchSitemap(stories: Story[], site: URL, recent: boolean, now = Date.now(), editorial: SitemapStory[] = []) {
  const dispatches = stories.map(story => ({ path: '/news/dispatch/' + story.id + '/', title: story.title, published: story.published }));
  const entries = new Map<string, SitemapStory>();
  const ordered = [...dispatches, ...(recent ? editorial : [])].sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
  for (const story of ordered) {
    const age = now - Date.parse(story.published);
    if (age < 0 || (recent && age > maxNewsAge)) continue;
    if (!entries.has(story.path)) entries.set(story.path, story);
  }
  const urls = [...entries.values()].slice(0, recent ? 1000 : entries.size).map(story => {
    const location = escapeXml(new URL(story.path, site).href);
    const details = recent
      ? '<news:news><news:publication><news:name>IRPGUniverse</news:name><news:language>en</news:language></news:publication>'
        + '<news:publication_date>' + escapeXml(story.published) + '</news:publication_date>'
        + '<news:title>' + escapeXml(story.title) + '</news:title></news:news>'
      : '<lastmod>' + escapeXml(story.published) + '</lastmod>';
    return '<url><loc>' + location + '</loc>' + details + '</url>';
  });
  const newsNamespace = recent ? ' xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"' : '';
  return '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"' + newsNamespace + '>\n'
    + urls.join('\n') + '\n</urlset>\n';
}

export async function dispatchSitemap(site: URL, recent: boolean) {
  try {
    const stories = await readNewsroom();
    return new Response(buildDispatchSitemap(stories, site, recent, Date.now(), editorialNews), {
      headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
    });
  } catch {
    return new Response('Sitemap temporarily unavailable.', {
      status: 503, headers: { 'Retry-After': '300', 'Cache-Control': 'no-store' },
    });
  }
}
