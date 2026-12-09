import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { load } from 'cheerio';
import { marked } from 'marked';
import { specialistRoute, specialistTopics } from '../src/lib/game-guide-topics';
import reviewed from '../src/content/combat-guides.json';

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
  await write('public/' + file, (await readFile(root + '/' + file, 'utf8')).replaceAll('\r\n', '\n'));
}
for (const file of files.filter(path => path.endsWith('.html'))) {
  const html = (await readFile(root + '/' + file, 'utf8')).replaceAll('\r\n', '\n');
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
  const styles: string[] = [];
  for (const node of $('link[rel="stylesheet"],style').toArray()) {
    if ($(node).is('link')) {
      const href = $(node).attr('href');
      if (href?.startsWith('/')) styles.push(href);
      continue;
    }
    const css = $(node).text();
    if (!css.trim()) continue;
    const path = '/mockup-css/' + createHash('sha256').update(css).digest('hex').slice(0, 16) + '.css';
    await write('public' + path, css);
    styles.push(path);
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
  const aliases: Record<string, string> = {
    Nightreign: 'elden-ring-nightreign', 'Divinity: OS 2': 'divinity-original-sin-2',
    'Pillars II: Deadfire': 'pillars-of-eternity-2', 'MH Wilds': 'monster-hunter-wilds',
    'FF7 Rebirth': 'ff7-rebirth', Metaphor: 'metaphor-refantazio', 'Expedition 33': 'clair-obscur-expedition-33',
    FFXIV: 'ffxiv', 'Fire Emblem: 3H': 'fire-emblem-three-houses',
    'Nightreign Dreglord': 'elden-ring-nightreign', 'P5R deadlines': 'persona-5-royal',
  };
  $('a:not([href])').each((_, node) => {
    const anchor = $(node);
    if (anchor.closest('.socials, .fsocial').length || ['X','YouTube','Discord','Reddit'].includes(anchor.attr('aria-label') || '')) {
      anchor.remove();
      return;
    }
    const label = anchor.text().trim();
    const game = aliases[label] || sourceData.games.find(item => item.name === label || label.startsWith(item.name + '\n'))?.slug;
    if (game) anchor.attr('href', '/games/' + game + '/');
    else if (anchor.hasClass('realm')) anchor.attr('href', '/games/');
    else anchor.replaceWith($('<span></span>').attr('class', anchor.attr('class') || '').html(anchor.html() || ''));
  });
  $('*').each((_, node) => {
    if ('attribs' in node) for (const key of Object.keys(node.attribs)) {
      if (/^on/i.test(key)) $(node).removeAttr(key);
    }
  });
  $('button, a').filter((_, node) => $(node).text().trim() === 'Cookie settings').attr('data-cookie-settings', '');
  $('#ck').remove();
  if (file === 'index.html') {
    $('.sbtn').removeAttr('aria-label').attr('data-focus-search', '').find('kbd').attr('aria-hidden', 'true');
    $('.mode').attr({ role: 'group', 'aria-label': 'Guide search mode' }).find('button').each((_, node) => {
      const button = $(node);
      button.removeAttr('role').attr('aria-pressed', String(button.attr('data-m') === 'search'));
    });
    for (const game of sourceData.games) {
      const card = $('<a class="card game"><div class="cv"><h4></h4></div><div class="meta"></div></a>');
      card.attr({ href: '/games/' + game.slug + '/', 'data-genre': game.genre });
      card.find('.cv').addClass(game.art).find('h4').text(game.name);
      card.find('.meta').text(game.genre);
      $('#grid').append(card);
    }
    $('#askf').attr('data-ask', '').find('input').attr({ name: 'question', minlength: '3', maxlength: '500', required: '' });
    $('#askf').append('<div role="status"></div>');
    $('.msg').remove();
    $('#hs').attr({ action: '/search/', method: 'get' }).find('input').attr('name', 'q');
  }
  if (file === 'games/index.html') {
    $('article').each((_, node) => {
      const card = $(node);
      const boss = card.find('a[href$="/boss/"]').first().attr('href');
      if (boss) card.find('h2,h3,h4').first().wrapInner('<a href="' + boss.replace(/boss\/$/, '') + '"></a>');
    });
  }
  if (file === 'legal/contact.html') {
    const form = $('form.cform').attr('data-contact', '');
    form.find('input[autocomplete="name"]').attr({ name: 'name', maxlength: '120' });
    form.find('input[autocomplete="email"]').attr({ name: 'email', maxlength: '254' });
    form.find('select').attr('name', 'topic');
    form.find('option').filter((_, option) => $(option).text() === 'Guide correction').attr('value', 'Correction');
    form.find('option').filter((_, option) => $(option).text() === 'Copyright / takedown').attr('value', 'Copyright');
    form.find('input[placeholder="e.g. Elden Ring"]').attr({ name: 'game', maxlength: '140' });
    form.find('textarea').attr({ name: 'message', maxlength: '5000' });
    form.find('input[type="checkbox"]').attr('name', 'consent');
    form.append('<div role="status"></div>');
  }
  $('form').filter((_, node) => $(node).find('input[type="email"]').length > 0 && !$(node).is('[data-contact]')).each((_, node) => {
    const form = $(node).attr('data-newsletter', '');
    form.find('input[type="email"]').attr({ name: 'email', required: '' });
    form.append('<label><input type="checkbox" name="consent" required> I agree to receive the newsletter.</label><div role="status"></div>');
  });
  const body = $('body').html() || '';
  const game = file.match(/^games\/([^/]+)\//)?.[1];
  if (game && !specialistRoute.test(route)) {
    const guide = $('main').text().replace(/\s+/g, ' ').trim();
    ask.push({ id, url: route, title, game, text: guide, stage: null });
  }
  rows.push({ id, route, original: '/' + file, title, description, body, styles, scripts });
}

for (const game of reviewed) {
  for (const topic of Object.keys(specialistTopics) as (keyof typeof specialistTopics)[]) {
    const url = '/games/' + game.id + '/' + topic + '/';
    for (const entry of game[topic].entries) {
      ask.push({
        id: [game.id, topic, entry.id].join('-'),
        url: topic === 'endings' ? url : url + '#' + entry.id,
        title: entry.title, game: game.id, stage: null,
        text: [
          entry.summary,
          ...('gear' in entry ? ['Gear: ' + entry.gear, 'Stats: ' + entry.stats, 'Upgrades: ' + entry.upgrades] : []),
          ...entry.steps,
        ].join('\n'),
      });
    }
  }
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
    const sourceBlock = text.split(/^### Sources\s*$/m)[1] ?? '';
    const sources = [...sourceBlock.matchAll(/^[-*] \[[^\]]+\]\((https:\/\/[^\s)]+)\)/gm)].map(match => match[1]);
    return { number: index, title: heading, text, html: marked.parse(text, { async: false }),
      ...(sources.length ? { sources } : {}) };
  });
  games.push({ id: slug, slug, title, sections });
  for (const section of sections) {
    ask.push({ id: slug + '-' + section.number, url: '/games/' + slug + '/stage/' + section.number + '/',
      title: section.title, game: slug, text: section.text, stage: section.number });
  }
}
const legalNames = new Map([
  ['privacy policy', 'privacy'], ['terms of use', 'terms'], ['cookie policy', 'cookies'],
  ['contact us', 'contact'], ['about irpguniverse', 'about'], ['how we verify guides', 'how-we-verify'],
  ['editorial policy', 'editorial-policy'], ['advertise with us', 'advertise'],
  ['disclaimer', 'disclaimer'], ['copyright and takedown', 'copyright'], ['accessibility', 'accessibility'],
]);
const final = (await readFile('source/IRPGUniverse-FINAL.md', 'utf8')).replaceAll('\r\n', '\n');
const legalPart = final.split('# Part 5:')[1]?.split('# Part 6:')[0] || '';
const policies = legalPart.split(/(?=^### )/m).flatMap(section => {
  const title = section.match(/^### (.+)$/m)?.[1]?.trim() || '';
  const slug = legalNames.get(title.toLowerCase());
  return slug ? [{ id: slug, title, markdown: section.trim() }] : [];
});
if (policies.length !== 11) throw new Error('Expected all 11 legal and publisher policies');
await write('src/content/legal.json', json(policies));
await write('src/content/codex.json', json(sourceData.games.map(game => ({ id: game.slug, ...game }))));
await write('src/content/news.json', json(sourceData.news.map(([date, game, slug, type, title, notes, source, checked], index) =>
  ({ id: String(index + 1), date, game, slug, type, title, notes, source, checked }))));
await write('src/content/templates.json', json(rows));
await write('src/content/games.json', json(games));
await write('src/content/ask-index.json', json(ask));
console.log(rows.length + ' mockup pages, ' + games.length + ' walkthroughs, ' + ask.length + ' guide sections');

