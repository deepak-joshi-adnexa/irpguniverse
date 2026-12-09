import type { APIRoute } from 'astro';
import { readNewsroom } from '../../../scripts/newsroom-store.mjs';
import { previewStory } from '../../lib/newsroom-preview';
export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const stories = (await readNewsroom()).slice(0, 4).map(previewStory);
    return Response.json(stories, { headers: { 'Cache-Control': 'public, max-age=60' } });
  } catch {
    return Response.json([], { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
};
