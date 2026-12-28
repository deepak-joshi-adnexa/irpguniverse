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
    text: z.string().min(1), html: z.string().min(1), sources: z.array(z.url({ protocol: /^https$/ })).min(1).optional(),
  }).strict()).min(1),
}).strict();
const text = z.string().min(1);
const tuple3 = z.tuple([text, text, text]);
export const codexSchema = z.object({
  id: text, slug: text, name: text, genre: text, art: text,
  bosses: z.array(z.tuple([text,text,text,text,z.array(text)])),
  build: z.object({
    name: text, style: text, stats: z.record(z.string(), z.tuple([z.number(),z.number(),z.number()])).nullable(),
    gear: z.array(tuple3), tips: z.array(text), weak: z.array(text),
  }).strict(),
  endings: z.array(z.tuple([text,text])),
  checked: z.array(text).optional(), online: z.boolean().optional(),
}).strict();
const guideKey = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const guideSource = z.object({ label: text, url: z.url({ protocol: /^https$/ }) }).strict();
const uniqueEntries = (entries: { id: string }[]) =>
  new Set(entries.map(entry => entry.id)).size === entries.length;
const specialistEntry = z.object({
  id: guideKey, title: text, summary: text, steps: z.array(text).min(3),
}).strict();
const specialistGuide = z.object({
  intro: text,
  entries: z.array(specialistEntry).min(1).refine(uniqueEntries),
  sources: z.array(guideSource).min(1),
}).strict();
const buildEntry = specialistEntry.extend({
  gear: text, stats: text, upgrades: text, sources: z.array(guideSource).min(1),
});
const buildGuide = specialistGuide.extend({
  entries: z.array(buildEntry).min(2).refine(uniqueEntries),
});
export const combatGuideSchema = z.object({
  id: guideKey, boss: specialistGuide, build: buildGuide, endings: specialistGuide,
}).strict();
export const setupGuideSchema = z.object({
  id: guideKey, answer: text, scope: text,
  sections: z.array(z.object({ id: guideKey, heading: text, text }).strict()).min(3).refine(uniqueEntries),
  sources: z.array(guideSource).min(1),
}).strict();
export const missablesGuideSchema = z.object({
  id: guideKey,
  answer: text,
  checks: z.array(z.object({
    id: guideKey, window: text, title: text, deadline: text,
    steps: z.array(text).min(2),
    recovery: text,
    sources: z.array(guideSource).min(1),
  }).strict()).min(2).refine(uniqueEntries),
}).strict();
export const newsSchema = z.object({
  id: text, date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), game: text, slug: z.string(),
  type: text, title: text, notes: z.array(text).min(1), source: text, checked: z.boolean(),
}).strict();
export const legalSchema = z.object({ id: text, title: text, markdown: text }).strict();
export const fieldNoteSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/), game: z.string().regex(/^[a-z0-9-]+$/), title: text, answer: text,
  sections: z.array(z.object({ heading: text, text }).strict()).min(1),
  links: z.array(z.object({ label: text, url: path }).strict()).min(1),
  sources: z.array(z.object({ label: text, url: z.url({ protocol: /^https$/ }) }).strict()).min(1),
}).strict();
export const editorialTopicIds = ['whats-hot', 'upcoming', 'fan-questions', 'updates'] as const;
export const newsBriefingSchema = fieldNoteSchema.extend({
  date: z.iso.date(),
  kind: z.enum(['News', 'Explainer', 'Preview']).optional(),
  topics: z.array(z.enum(editorialTopicIds)).min(1).max(4)
    .refine(items => new Set(items).size === items.length, 'Topics must be unique').optional(),
  deck: text.max(200).optional(),
  seoDescription: text.min(70).max(165).optional(),
  questions: z.array(z.object({ question: text, answer: text }).strict()).min(2).max(5)
    .refine(items => new Set(items.map(item => item.question.toLowerCase())).size === items.length, 'Questions must be unique').optional(),
  release: z.object({
    name: text, date: z.iso.date(), platforms: text,
    stage: z.enum(['Early Access', 'Launch', 'Expansion']),
  }).strict().optional(),
  keyPoints: z.array(z.object({ label: text, value: text }).strict()).min(2).max(4).optional(),
  publishedAt: z.iso.datetime({ offset: true }).optional(),
  updatedAt: z.iso.datetime({ offset: true }).optional(),
  image: z.object({
    src: z.string().regex(/^\/editorial\/[a-z0-9-]+\.webp$/),
    alt: text, credit: text, source: text,
  }).strict().optional(),
}).refine(
  story => story.kind
    ? Boolean(story.publishedAt?.startsWith(story.date + 'T') && story.image)
    : !story.publishedAt && !story.image,
  'Editorial stories require a type, publication time and credited image',
).refine(
  story => !story.updatedAt || Boolean(story.publishedAt && Date.parse(story.updatedAt) >= Date.parse(story.publishedAt)),
  'An update timestamp cannot precede publication',
);
export const archivePostSchema = z.object({
  id: text, wpId: z.number().int().positive(), slug: z.string().regex(/^[a-z0-9-]+$/),
  topic: text, title: text, answer: text, date: z.iso.datetime({ offset: true }),
  published: z.iso.date(),
  sections: z.array(z.object({ heading: text, text }).strict()).min(3),
  sources: z.array(z.object({ label: text, url: z.url({ protocol: /^https$/ }) }).strict()),
  links: z.array(z.object({ label: text, url: path }).strict()),
  image: z.string().regex(/^\/wp-content\/uploads\/[\w./%()-]+$/).or(z.literal('')),
}).strict();
