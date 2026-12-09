import { readNewsroom } from '../../scripts/newsroom-store.mjs';

type Story = Awaited<ReturnType<typeof readNewsroom>>[number];
const maxNewsAge = 2 * 24 * 60 * 60 * 1000;
const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function buildDispatchSitemap(stories: Story[], site: URL, recent: boolean, now = Date.now()) {
  const entries = new Map<string, Story>();
  for (const story of [...stories].sort((a, b) => b.published.localeCompare(a.published))) {
    const age = now - Date.parse(story.published);
    if (age < 0 || (recent && age > maxNewsAge)) continue;
    if (!entries.has(story.id)) entries.set(story.id, story);
  }
  const urls = [...entries.values()].map(story => {
    const location = escapeXml(new URL('/news/dispatch/' + story.id + '/', site).href);
    const details = recent
      ? '<news:news><news:publication><news:name>IRPGUniverse</news:name><news:language>en</news:language></news:publication>'
        + '<news:publication_date>' + escapeXml(story.published) + '</news:publication_date>'
        + '<news:title>' + escapeXml(story.title) + '</news:title></news:news>'
      : '';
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
    return new Response(buildDispatchSitemap(stories, site, recent), {
      headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
    });
  } catch {
    return new Response('Sitemap temporarily unavailable.', {
      status: 503, headers: { 'Retry-After': '300', 'Cache-Control': 'no-store' },
    });
  }
}
