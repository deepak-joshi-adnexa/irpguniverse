import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = ({ site }) => {
  const staging = process.env.STAGING === '1';
  const robots = staging ? 'User-agent: *\nDisallow: /\n' : [
    '# Public pages and assets are crawlable by search and answer engines, including OAI-SearchBot.',
    'User-agent: *',
    'Disallow: /api/',
    '',
    'Sitemap: ' + new URL('/sitemap-index.xml', site).href,
    '',
  ].join('\n');
  return new Response(robots, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': staging ? 'no-store' : 'public, max-age=900' },
  });
};
