import { readFile } from 'node:fs/promises';
import { userInfo } from 'node:os';
import { join } from 'node:path';
import { z } from 'zod';

const text = z.string().min(1);
export const newsroomEntry = z.object({
  id: z.string().regex(/^[0-9]+$/),
  game: z.string().regex(/^[a-z0-9-]+$/),
  name: text,
  title: text,
  sourceTitle: text,
  source: z.string().regex(/^https:\/\/steamcommunity\.com\/ogg\/\d+\/announcements\/detail\/\d+$/),
  announced: z.iso.datetime(),
  published: z.iso.datetime(),
  kind: z.enum(['Patch', 'Release', 'Update']),
  highlights: z.object({
    excerpt: z.string().min(1).max(155),
    topics: z.array(z.string().min(1).max(40)).min(1).max(4),
    preview: z.boolean(),
  }).strict().optional(),
  editorial: z.object({
    answer: text,
    source: z.url({ protocol: /^https$/ }),
    sections: z.array(z.object({ heading: text, body: text }).strict()).min(1),
  }).strict().optional(),
}).strict();

export const newsroomIndex = z.array(newsroomEntry).max(90);
// The web app and cron may have different HOME values under the same hosting account.
export const newsroomPath = () =>
  process.env.IRPG_NEWSROOM_FILE || join(userInfo().homedir, '.irpguniverse', 'newsroom.json');

export async function readNewsroom() {
  try {
    return newsroomIndex.parse(JSON.parse(await readFile(newsroomPath(), 'utf8')));
  } catch (error) {
    if (!error || typeof error !== 'object' || !('code' in error) || error.code !== 'ENOENT') throw error;
    if (process.env.IRPG_NEWSROOM_FILE) return [];
    const seed = join(process.cwd(), 'src', 'content', 'newsroom-seed.json');
    return newsroomIndex.parse(JSON.parse(await readFile(seed, 'utf8')));
  }
}
