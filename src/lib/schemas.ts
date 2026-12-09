import { z } from 'zod';
const consent = z.literal(true);
const email = z.string().trim().max(254).pipe(z.email()).transform(value => value.toLowerCase());
export const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email, topic: z.enum(['General', 'Correction', 'Advertising', 'Privacy request', 'Copyright', 'Press']),
  game: z.string().trim().max(140).optional().default(''),
  message: z.string().trim().min(3).max(5000),
  consent, website: z.string().max(0).optional(),
  renderedAt: z.number().int().refine(time => Date.now() - time >= 3000 && Date.now() - time < 86400000),
}).strict();
export const newsletterSchema = z.object({ email, consent }).strict();
export const askSchema = z.object({
  question: z.string().trim().min(3).max(500),
  game: z.string().regex(/^[a-z0-9-]+$/).optional(),
  stage: z.number().int().nonnegative().optional(),
}).strict();
