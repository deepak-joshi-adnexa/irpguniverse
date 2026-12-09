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
const pages = (await readdir(client, { recursive: true })).map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('index.html') || file === '404.html');
for (let offset = 0; offset < pages.length; offset += 8) {
  await Promise.all(pages.slice(offset, offset + 8).map(async file => {
    const html = await readFile(client + '/' + file, 'utf8');
    const title = (html.match(/<title>(.*?)<\/title>/s)?.[1] || 'IRPGUniverse').split(' · IRPGUniverse')[0];
    const safe = title.replaceAll(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-f]+;)/gi, '&amp;').replaceAll('<','&lt;');
    const name = file === '404.html' ? '404' : file.split('/').slice(0, -1).join('--') || 'home';
    const image = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#0e0f13"/><circle cx="1010" cy="310" r="235" fill="#16181f" stroke="#d4af6a" stroke-width="2"/><path d="m1010 175 115 135-115 135-115-135z" fill="none" stroke="#8a7cf0" stroke-width="6"/><text x="75" y="215" fill="#d4af6a" font-family="sans-serif" font-size="34">IRPGUNIVERSE</text><svg x="75" y="286" width="1045" height="120"><text x="0" y="65" fill="#ece8e1" font-family="serif" font-size="${safe.length > 50 ? 38 : 54}">${safe.slice(0, 105).replace(/&[^;]*$/, '')}</text></svg></svg>`;
    await sharp(Buffer.from(image)).png().toFile(client + '/og/' + name + '.png');
  }));
}
