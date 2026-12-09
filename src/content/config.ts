import { z } from 'astro/zod';

const path = z.string().regex(/^\/[^\s]*$/);
export const templateSchema = z.object({
  id: z.string().min(1), route: path, original: path,
  title: z.string().min(1), description: z.string().min(1), body: z.string().min(1),
  styles: z.array(z.string().min(1)), scripts: z.array(path),
}).strict();
export const gameSchema = z.object({
  id: z.string().min(1), slug: z.string().regex(/^[a-z0-9-]+$/), title: z.string().min(1),
  sections: z.array(z.object({
    number: z.number().int().nonnegative(), title: z.string().min(1),
    text: z.string().min(1), html: z.string().min(1),
  }).strict()).min(1),
}).strict();
