import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';

process.env.ASTRO_NODE_AUTOSTART = 'disabled';
process.env.APP_VERSION ||= JSON.parse(readFileSync(new URL('../dist/server/version.json', import.meta.url), 'utf8')).version;
const { handler } = await import('../dist/server/entry.mjs');
const templates = JSON.parse(readFileSync(new URL('../src/content/templates.json', import.meta.url), 'utf8'));
const redirects = new Map(templates.map(({ original, route }) => [original, route]));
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
  if (/^\/api\/(?:health|contact|newsletter|ask)$/.test(url.pathname)) request.url = url.pathname + '/' + url.search;
  handler(request, response);
});
const port = Number(process.env.PORT || 4321);
const host = process.env.HOST || '0.0.0.0';
server.listen(port, host, () => console.log('IRPGUniverse listening on ' + host + ':' + port));

