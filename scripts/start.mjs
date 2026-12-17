import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';
import { legacyGuideRedirects } from '../src/lib/crawl-paths.mjs';
import { featuredWorldsMarkup, utcDayLength, worldEdition, worldLineups } from './featured-worlds.mjs';

process.env.ASTRO_NODE_AUTOSTART = 'disabled';
process.env.APP_VERSION ||= JSON.parse(readFileSync(new URL('../dist/server/version.json', import.meta.url), 'utf8')).version;
const { handler } = await import('../dist/server/entry.mjs');
const homeTemplate = readFileSync(new URL('../dist/client/index.html', import.meta.url), 'utf8');
const featuredWorlds = /<nav\b[^>]*\bdata-world-edition="\d+"[^>]*>[\s\S]*?<\/nav>/;
if (!featuredWorlds.test(homeTemplate)) throw new Error('Missing featured worlds in the homepage build');
const codex = JSON.parse(readFileSync(new URL('../src/content/codex.json', import.meta.url), 'utf8'));
const homeEditions = worldLineups.map((_, edition) => {
  const html = Buffer.from(homeTemplate.replace(featuredWorlds, () => featuredWorldsMarkup(codex, edition)));
  return { html, br: brotliCompressSync(html, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }), gzip: gzipSync(html) };
});
const templates = JSON.parse(readFileSync(new URL('../src/content/templates.json', import.meta.url), 'utf8'));
const redirects = new Map([...templates.map(({ original, route }) => [original, route]), ...legacyGuideRedirects]);
redirects.set('/sitemap.xml', '/sitemap-index.xml');
const archivePosts = JSON.parse(readFileSync(new URL('../src/content/wordpress-posts.json', import.meta.url), 'utf8'));
const postPaths = new Map(archivePosts.map(({ wpId, slug }) => [String(wpId), '/' + slug + '/']));
for (const [path, target] of [['/home', '/'], ['/home-2', '/'], ['/blog', '/archive/'], ['/contact', '/legal/contact/']]) {
  redirects.set(path, target);
  redirects.set(path + '/', target);
}

const server = createServer((request, response) => {
  const url = new URL(request.url || '/', 'http://localhost');
  const nonce = randomBytes(18).toString('base64');
  response.setHeader('Strict-Transport-Security', 'max-age=31536000');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (process.env.STAGING === '1') response.setHeader('X-Robots-Tag', 'noindex, nofollow');
  response.setHeader('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' 'nonce-" + nonce + "' https://www.googletagmanager.com" +
      (url.pathname === '/search/' || url.pathname === '/pagefind/pagefind-worker.js' ? " 'wasm-unsafe-eval'" : ''),
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https://www.google-analytics.com",
    "connect-src 'self' https://*.google-analytics.com",
    "frame-src 'none'",
    "form-action 'self'", "base-uri 'self'", "frame-ancestors 'none'",
  ].join('; '));
  response.once('finish', () => console.info(JSON.stringify({
    method: request.method, status: response.statusCode,
    surface: url.pathname.startsWith('/api/') ? 'api' : 'page',
  })));
  const oldPost = url.pathname === '/' ? postPaths.get(url.searchParams.get('p')) : undefined;
  const target = oldPost ?? redirects.get(url.pathname);
  if (target) {
    if (oldPost) url.searchParams.delete('p');
    response.writeHead(301, { Location: target + url.search });
    response.end();
    return;
  }
  if (url.pathname === '/' && (request.method === 'GET' || request.method === 'HEAD')) {
    const accepted = new Map((request.headers['accept-encoding'] ?? '').split(',').map(field => {
      const [encoding, ...parameters] = field.trim().toLowerCase().split(';');
      const quality = parameters.map(value => value.trim()).find(value => value.startsWith('q='));
      return [encoding, quality ? Number(quality.slice(2)) : 1];
    }));
    const quality = encoding => accepted.get(encoding) ?? accepted.get('*') ?? 0;
    const encoding = quality('br') > 0 && quality('br') >= quality('gzip') ? 'br' : quality('gzip') > 0 ? 'gzip' : undefined;
    const now = Date.now();
    const home = homeEditions[worldEdition(now)];
    const payload = encoding ? home[encoding] : home.html;
    response.setHeader('Vary', 'Accept-Encoding');
    const maxAge = Math.min(300, Math.floor((utcDayLength - now % utcDayLength) / 1000));
    response.setHeader('Cache-Control', 'public, max-age=' + maxAge + ', must-revalidate');
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.setHeader('Content-Length', payload.length);
    if (encoding) response.setHeader('Content-Encoding', encoding);
    response.end(request.method === 'HEAD' ? undefined : payload);
    return;
  }
  if (/^\/api\/(?:health|contact|newsletter|ask)$/.test(url.pathname)) request.url = url.pathname + '/' + url.search;
  handler(request, response);
});
const port = Number(process.env.PORT || 4321);
const host = process.env.HOST || '0.0.0.0';
server.listen(port, host, () => console.log('IRPGUniverse listening on ' + host + ':' + port));

