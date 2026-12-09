import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { load } from 'cheerio';
import { marked } from 'marked';

const root = 'source/mockup';
const sourceData = JSON.parse(execFileSync(process.env.PYTHON || 'python3', ['scripts/read-source.py'], { encoding: 'utf8' })) as {
  games: { slug: string; name: string; genre: string; art: string; bosses: unknown; build: unknown; endings: unknown; checked?: string[]; online?: boolean }[];
  news: [string,string,string,string,string,string[],string,boolean][];
};
if (sourceData.games.length !== 30) throw new Error('Expected 30 games');
const rows: Record<string, unknown>[] = [];
const ask: Record<string, unknown>[] = [];

async function write(path: string, value: string) {
  await mkdir(posix.dirname(path), { recursive: true });
  await writeFile(path, value);
}
const json = (data: unknown) => JSON.stringify(data, null, 2) + '\n';
const urlFor = (path: string) => '/' + path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '/');
function rewrite(file: string, raw: string) {
  if (/^(?:[a-z]+:|\/\/|#|$)/i.test(raw)) return raw;
  const [path, tail = ''] = raw.split(/(?=[?#])/s, 2);
  const resolved = posix.normalize(posix.join(posix.dirname(file), path));
  return (resolved.endsWith('.html') ? urlFor(resolved) : '/' + resolved) + tail;
}

const files = (await readdir(root, { recursive: true })).map(path => path.replaceAll('\\', '/')).sort();
for (const file of files.filter(path => /\.(?:css|js)$/.test(path))) {
  await write('public/' + file, await readFile(root + '/' + file, 'utf8'));
}
for (const file of files.filter(path => path.endsWith('.html'))) {
  const html = await readFile(root + '/' + file, 'utf8');
  const $ = load(html);
  const route = urlFor(file);
  const id = route.slice(1, -1).replaceAll('/', '--') || 'home';
  const title = $('h1').first().text().trim() || $('title').text().trim();
  const description = $('main p, .lead, .hero p').first().text().trim().slice(0, 225) || title + ' · IRPGUniverse gaming guides';
  $('a[href], link[href], script[src], img[src]').each((_, node) => {
    const item = $(node);
    const key = item.attr('href') === undefined ? 'src' : 'href';
    const raw = item.attr(key);
    if (raw) item.attr(key, rewrite(file, raw));
  });
  const styles = $('head link[rel="stylesheet"]').map((_, node) => $(node).attr('href') || '').get();
  const inlineCss = $('style').map((_, node) => $(node).text()).get().join('\n');
  if (inlineCss) {
    const css = '/mockup-css/' + createHash('sha256').update(inlineCss).digest('hex').slice(0, 16) + '.css';
    await write('public' + css, inlineCss);
    styles.push(css);
  }
  const inlineJs = $('script:not([src])').map((_, node) => $(node).text()).get().join('\n');
  const scripts = $('script[src]').map((_, node) => $(node).attr('src') || '').get();
  if (inlineJs && file !== 'index.html') {
    const script = '/mockup-js/' + id + '.js';
    await write('public' + script, inlineJs);
    scripts.push(script);
  }
  $('script, style').remove();
  $('a[href="#"]').each((_, node) => {
    const item = $(node);
    if (!item.text().trim()) return;
    const label = item.text().trim().toLowerCase();
    item.attr('href', /cookie/.test(label) ? '/legal/cookies/' : /search|guide/.test(label) ? '/search/' : '/games/');
  });
  $('a').filter((_, node) => $(node).text().trim() === 'Search').attr('href', '/search/');
  const body = $('body').html() || '';
  const game = file.match(/^games\/([^/]+)\//)?.[1];
  if (game) {
    const guide = $('main').text().replace(/\s+/g, ' ').trim();
    ask.push({ id, url: route, title, game, text: guide, stage: null });
  }
  rows.push({ id, route, original: '/' + file, title, description, body, styles, scripts });
}

const games = [];
const stageFiles = (await readdir('source/walkthroughs')).filter(file => /^\d+-.*\.md$/.test(file)).sort();
for (const file of stageFiles) {
  const slug = file.replace(/^\d+-|\.md$/g, '');
  const markdown = (await readFile('source/walkthroughs/' + file, 'utf8')).replaceAll('\r\n', '\n');
  const title = markdown.split('\n')[0].replace(/^#\s+/, '');
  const chunks = markdown.split(/(?=^##\s+)/m);
  const sections = chunks.map((text, index) => {
    const heading = index === 0 ? title : text.split('\n')[0].replace(/^##\s+/, '');
    return { number: index, title: heading, text, html: marked.parse(text, { async: false }) };
  });
  games.push({ id: slug, slug, title, sections });
  for (const section of sections) {
    ask.push({ id: slug + '-' + section.number, url: '/games/' + slug + '/stage/' + section.number + '/',
      title: section.title, game: slug, text: section.text, stage: section.number });
  }
}
await write('src/content/codex.json', json(sourceData.games.map(game => ({ id: game.slug, ...game }))));
await write('src/content/news.json', json(sourceData.news.map(([date, game, slug, type, title, notes, source, checked], index) =>
  ({ id: String(index + 1), date, game, slug, type, title, notes, source, checked }))));
await write('src/content/templates.json', json(rows));
await write('src/content/games.json', json(games));
await write('src/content/ask-index.json', json(ask));
console.log(rows.length + ' mockup pages, ' + games.length + ' walkthroughs, ' + ask.length + ' guide sections');
