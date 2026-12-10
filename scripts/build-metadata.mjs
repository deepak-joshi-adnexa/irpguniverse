import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

function gitVersion() {
  try { return execFileSync('git', ['rev-parse', 'HEAD'], { encoding:'utf8', stdio:['ignore','pipe','ignore'] }).trim(); }
  catch { return ''; }
}
const archiveVersion = await readFile('.release-commit', 'utf8').then(value => value.trim()).catch(() => '');
const version = [process.env.APP_VERSION, process.env.GITHUB_SHA, process.env.COMMIT_SHA, archiveVersion, gitVersion()]
  .find(value => /^[a-f0-9]{40}$/i.test(value || '')) || 'local';
await writeFile('dist/server/version.json', JSON.stringify({ version }) + '\n');
await copyFile('src/content/ask-index.json', 'dist/server/ask-index.json');

const client = 'dist/client';
await mkdir(client + '/og', { recursive: true });
const artwork = new Set(await readdir(client + '/game-art'));
const guideGames = new Map(JSON.parse(await readFile('src/content/field-notes.json', 'utf8')).map(note => [note.id, note.game]));
const briefings = new Map(JSON.parse(await readFile('src/content/news-briefings.json', 'utf8')).map(note => [note.id, note]));
const archiveArt = new Map(JSON.parse(await readFile('src/content/wordpress-posts.json', 'utf8')).map(post => [post.slug, post.image]));
const brandMark = await sharp(client + '/brand/mark.png').resize(56, 56).png().toBuffer();
const previews = new Map();
function previewBackground(asset) {
  if (!previews.has(asset)) previews.set(asset, sharp(client + asset).resize(1200, 630, { fit: 'cover' }).toBuffer());
  return previews.get(asset);
}
const pages = (await readdir(client, { recursive: true })).map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('index.html') || file === '404.html');
for (let offset = 0; offset < pages.length; offset += 8) {
  await Promise.all(pages.slice(offset, offset + 8).map(async file => {
    const html = await readFile(client + '/' + file, 'utf8');
    const title = (html.match(/<title>(.*?)<\/title>/s)?.[1] || 'IRPGUniverse').split(' · IRPGUniverse')[0];
    const safe = title.replaceAll(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-f]+;)/gi, '&amp;').replaceAll('<','&lt;');
    const name = file === '404.html' ? '404' : file.split('/').slice(0, -1).join('--') || 'home';
    const [section, slug, item] = file.split('/');
    const briefing = section === 'news' && slug === 'briefings' ? briefings.get(item) : undefined;
    const game = section === 'games' ? slug : section === 'guides' ? guideGames.get(slug) : briefing?.game;
    const asset = briefing?.image?.src ?? (artwork.has(game + '.webp') ? '/game-art/' + game + '.webp' : archiveArt.get(section) || '/brand/atlas.webp');
    const image = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="shade"><stop stop-color="#11111b" stop-opacity=".99"/><stop offset="1" stop-color="#11111b" stop-opacity=".45"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><text x="142" y="216" fill="#eed499" font-family="sans-serif" font-size="31">IRPGUNIVERSE</text><svg x="75" y="286" width="1060" height="120"><text x="0" y="65" fill="#fff9ed" font-family="serif" font-size="${safe.length > 50 ? 34 : 51}">${safe.slice(0, 80).replace(/&[^;]*$/, '')}</text></svg></svg>`;
    await sharp(await previewBackground(asset)).composite([
      { input: Buffer.from(image) }, { input: brandMark, left: 73, top: 176 },
    ]).png({ palette: true }).toFile(client + '/og/' + name + '.png');
  }));
}
