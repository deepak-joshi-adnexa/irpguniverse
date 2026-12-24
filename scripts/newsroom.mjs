import { randomUUID } from 'node:crypto';
import { mkdir, open, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
import { newsroomIndex, newsroomPath, readNewsroom } from './newsroom-store.mjs';
import { eligibleTitle, releaseHighlights, releaseKey } from './newsroom-facts.mjs';

const games = [
  [1245620, 'elden-ring', 'Elden Ring'],
  [2622380, 'elden-ring-nightreign', 'Elden Ring Nightreign'],
  [1086940, 'baldurs-gate-3', 'Baldur’s Gate 3'],
  [2694490, 'path-of-exile-2', 'Path of Exile 2'],
  [1145350, 'hades-ii', 'Hades II'],
  [2246340, 'monster-hunter-wilds', 'Monster Hunter Wilds'],
  [2344520, 'diablo-iv', 'Diablo IV'],
  [1903340, 'clair-obscur-expedition-33', 'Clair Obscur: Expedition 33'],
  [1091500, 'cyberpunk-2077', 'Cyberpunk 2077'],
  [306130, 'elder-scrolls-online', 'The Elder Scrolls Online'],
  [2679460, 'metaphor-refantazio', 'Metaphor: ReFantazio'],
  [2161700, 'persona-3-reload', 'Persona 3 Reload'],
  [2909400, 'ff7-rebirth', 'Final Fantasy VII Rebirth'],
  [413150, 'stardew-valley', 'Stardew Valley'],
  [374320, 'dark-souls-iii', 'Dark Souls III'],
  [292030, 'witcher-3', 'The Witcher 3'],
  [435150, 'divinity-original-sin-2', 'Divinity: Original Sin 2'],
  [560130, 'pillars-of-eternity-2', 'Pillars of Eternity II'],
  [391540, 'undertale', 'Undertale'],
  [1687950, 'persona-5-royal', 'Persona 5 Royal'],
  [2515020, 'ff16', 'Final Fantasy XVI'],
  [1295510, 'dragon-quest-xi-s', 'Dragon Quest XI S'],
  [1850510, 'triangle-strategy', 'Triangle Strategy'],
  [39210, 'ffxiv', 'Final Fantasy XIV'],
  [1363080, 'manor-lords', 'Manor Lords'],
];
const steam = z.object({ appnews: z.object({ appid: z.number().int(), newsitems: z.array(z.object({
  gid: z.string().regex(/^\d+$/), title: z.string().trim().min(1).max(220),
  date: z.number().int().positive(), feedname: z.string(), contents: z.string().optional(),
})) }) });
const day = 86400_000;
const now = new Date();
const dryRun = process.argv.includes('--dry-run');
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const path = newsroomPath();
async function findAnnouncement(candidates) {
  for (const item of candidates.slice(0, 6)) {
    const lookup = 'https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/' + item.gid;
    try {
      const response = await fetch(lookup, { redirect: 'manual', signal: AbortSignal.timeout(8000) });
      const target = new URL(response.headers.get('location') ?? '', lookup);
      if (response.status >= 300 && response.status < 400 && target.origin === 'https://steamcommunity.com'
        && new RegExp('^/ogg/' + item.app + '/announcements/detail/\\d+$').test(target.pathname)) {
        return { ...item, source: target.origin + target.pathname };
      }
    } catch {
      continue;
    }
  }
}
await mkdir(dirname(path), { recursive: true, mode: 0o700 });
let lock;
try {
  lock = await open(path + '.lock', 'wx', 0o600);
} catch (error) {
  if (error.code === 'EEXIST') {
    console.log('Newsroom: another run holds the publication lock.');
    process.exit(0);
  }
  throw error;
}

try {
  const history = await readNewsroom();
  if (history.some(story => story.published.slice(0, 10) === now.toISOString().slice(0, 10))) {
    console.log('Newsroom: today’s dispatch is already published.');
  } else {
    const known = new Set(history.map(story => story.id));
    const publishedReleases = new Set(history.flatMap(story => {
      const key = releaseKey(story.sourceTitle);
      return key ? [story.game + ':' + key] : [];
    }));
    const batches = await Promise.allSettled(games.map(async ([app, game, name]) => {
      const endpoint = new URL('https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/');
      endpoint.search = new URLSearchParams({ appid: String(app), count: '8', maxlength: '0',
        feeds: 'steam_community_announcements' }).toString();
      const response = await fetch(endpoint, { signal: AbortSignal.timeout(12_000), redirect: 'error' });
      if (!response.ok) throw new Error('Steam returned ' + response.status);
      const { appnews } = steam.parse(await response.json());
      if (appnews.appid !== app) throw new Error('The feed returned an unexpected game.');
      return appnews.newsitems.flatMap(item => {
        if (item.feedname !== 'steam_community_announcements' || known.has(item.gid)
          || item.date * 1000 > now.getTime() || item.date * 1000 < now.getTime() - 7 * day
          || !eligibleTitle(item.title) || publishedReleases.has(game + ':' + releaseKey(item.title))) return [];
        const highlights = releaseHighlights(item.title, item.contents?.slice(0, 24_000) ?? '');
        return highlights ? [{ ...item, app, game, name, highlights }] : [];
      });
    }));
    if (batches.every(result => result.status === 'rejected')) throw new Error('Newsroom: all official feeds failed.');
    const ranked = batches.flatMap(result => result.status === 'fulfilled' ? result.value : [])
      .sort((a, b) => b.date - a.date);
    const pick = await findAnnouncement(ranked);
    if (!pick) {
      console.log('Newsroom: no fresh first-party gameplay announcement qualified.');
    } else {
      const kind = /\b(patch|hotfix|maintenance)\b/i.test(pick.title) ? 'Patch'
        : /\b(expansion|release|launch)\b/i.test(pick.title) ? 'Release' : 'Update';
      const version = pick.title.match(/\b\d+\.\d+(?:\.\d+){0,2}\b/)?.[0];
      const subject = pick.name + (version ? ' ' + version : '');
      const title = subject + (pick.highlights.preview ? ' beta covers ' : ' ' + kind.toLowerCase() + ' covers ')
        + pick.highlights.topics[0].toLowerCase();
      const story = {
        id: pick.gid, game: pick.game, name: pick.name, title, sourceTitle: pick.title,
        source: pick.source,
        announced: new Date(pick.date * 1000).toISOString(), published: now.toISOString(), kind,
        highlights: pick.highlights,
      };
      const next = newsroomIndex.parse([story, ...history].slice(0, 90));
      if (!dryRun) {
        const temporary = path + '.' + randomUUID();
        await writeFile(temporary, JSON.stringify(next) + '\n', { mode: 0o600, flag: 'wx' });
        await rename(temporary, path);
      }
      console.log((dryRun ? 'Newsroom candidate: ' : 'Newsroom published: ') + story.title);
    }
  }
} finally {
  await lock.close();
  await unlink(path + '.lock');
}
