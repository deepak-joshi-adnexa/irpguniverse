import type { APIRoute } from 'astro';
import { readNewsroom } from '../../../scripts/newsroom-store.mjs';
export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const stories = (await readNewsroom()).slice(0, 4).map(story => ({
      href: '/news/dispatch/' + story.id + '/', title: story.title, game: story.name,
      image: '/game-art/' + story.game + '.webp', announced: story.announced,
    }));
    return Response.json(stories, { headers: { 'Cache-Control': 'public, max-age=60' } });
  } catch {
    return Response.json([], { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
};
