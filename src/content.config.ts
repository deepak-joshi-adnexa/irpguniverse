import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { gameSchema, templateSchema, codexSchema, newsSchema, legalSchema, fieldNoteSchema, newsBriefingSchema, archivePostSchema, combatGuideSchema, setupGuideSchema, missablesGuideSchema } from './content/config';

export const collections = {
  templates: defineCollection({ loader: file('src/content/templates.json'), schema: templateSchema }),
  codex: defineCollection({ loader: file('src/content/codex.json'), schema: codexSchema }),
  combatGuides: defineCollection({ loader: file('src/content/combat-guides.json'), schema: combatGuideSchema }),
  setupGuides: defineCollection({ loader: file('src/content/setup-guides.json'), schema: setupGuideSchema }),
  missables: defineCollection({ loader: file('src/content/missables.json'), schema: missablesGuideSchema }),
  news: defineCollection({ loader: file('src/content/news.json'), schema: newsSchema }),
  legal: defineCollection({ loader: file('src/content/legal.json'), schema: legalSchema }),
  games: defineCollection({ loader: file('src/content/games.json'), schema: gameSchema }),
  fieldNotes: defineCollection({ loader: file('src/content/field-notes.json'), schema: fieldNoteSchema }),
  briefings: defineCollection({ loader: file('src/content/news-briefings.json'), schema: newsBriefingSchema }),
  archive: defineCollection({ loader: file('src/content/wordpress-posts.json'), schema: archivePostSchema }),
};

