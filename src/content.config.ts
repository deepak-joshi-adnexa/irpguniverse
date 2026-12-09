import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { gameSchema, templateSchema } from './content/config';

export const collections = {
  templates: defineCollection({ loader: file('src/content/templates.json'), schema: templateSchema }),
  games: defineCollection({ loader: file('src/content/games.json'), schema: gameSchema }),
};
