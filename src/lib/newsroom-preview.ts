import type { readNewsroom } from '../../scripts/newsroom-store.mjs';
import { dispatchSummary } from '../../scripts/newsroom-facts.mjs';

export function previewStory(story: Awaited<ReturnType<typeof readNewsroom>>[number]) {
  return {
    href: '/news/dispatch/' + story.id + '/',
    title: story.title,
    game: story.name,
    image: '/game-art/' + story.game + '.webp',
    announced: story.announced,
    published: story.published,
    kind: story.kind,
    summary: story.editorial?.answer ?? (story.highlights ? dispatchSummary(story.highlights) : story.sourceTitle),
  };
}

export type NewsroomPreview = ReturnType<typeof previewStory>;
