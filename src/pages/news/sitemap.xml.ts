import type { APIRoute } from 'astro';
import { readNewsroom } from '../../../scripts/newsroom-store.mjs';
export const prerender = false;

export const GET: APIRoute = async ({ site }) => {
  const stories = await readNewsroom().catch(() => []);
  const urls = stories.map(story => '<url><loc>' + new URL('/news/dispatch/' + story.id + '/', site).href
    + '</loc><lastmod>' + story.published + '</lastmod></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>',
  { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
};
