import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contactSchema, askSchema, newsletterSchema } from '../../src/lib/schemas';
import { guideMatches, selectSections } from '../../src/lib/ask';
import pages from '../../src/content/templates.json';
import games from '../../src/content/games.json';
import starts from '../../src/content/game-starts.json';
import codex from '../../src/content/codex.json';
import news from '../../src/content/news.json';

describe('source parity', () => {
  it('contains every mockup route and original redirect', () => {
    const originals = readdirSync('source/mockup', { recursive: true }).map(String)
      .filter(file => file.endsWith('.html')).map(file => '/' + file.replaceAll('\\', '/')).sort();
    expect(pages.map(page => page.original).sort()).toEqual(originals);
    expect(new Set(pages.map(page => page.route)).size).toBe(originals.length);
  });
  it('has all 30 games and corresponding boss, build and ending pages', () => {
    expect(games).toHaveLength(30);
    expect(codex).toHaveLength(30);
    for (const game of games) {
      expect(game.sections.length).toBeGreaterThan(0);
      for (const kind of ['boss','build','endings']) {
        expect(pages.some(page => page.route === '/games/' + game.slug + '/' + kind + '/')).toBe(true);
      }
    }
  });
  it('publishes a sourced, ordered walkthrough for every game', () => {
    expect(Object.keys(starts).sort()).toEqual(games.map(game => game.slug).sort());
    for (const game of games) {
      const stages = game.sections.slice(1);
      expect(stages.length, game.slug).toBeGreaterThanOrEqual(3);
      const start = starts[game.slug as keyof typeof starts];
      const firstStage = 'firstStage' in start ? start.firstStage : 1;
      expect(stages.some(stage => stage.number === firstStage)).toBe(true);
      expect(game.sections[0].title).not.toMatch(/draft/i);
      stages.forEach((stage, index) => {
        const label = game.slug + '/' + stage.number;
        expect(stage.number, label).toBe(index + 1);
        expect(stage.sources?.length ?? 0, label).toBeGreaterThanOrEqual(1);
        expect(stage.sources?.every(url => url.startsWith('https://')), label).toBe(true);
        expect(stage.text.match(/^\d+\. /gm)?.length ?? 0, label).toBeGreaterThanOrEqual(3);
        expect(stage.text.split('### Sources')[0].trim().split(/\s+/).length, label).toBeGreaterThanOrEqual(125);
      });
    }
  });
  it('preserves the news inventory and public company contacts', () => {
    expect(news.length).toBeGreaterThan(0);
    const contact = pages.find(page => page.route === '/legal/contact/')?.body;
    expect(contact).toContain('support@adnexatech.in');
    expect(contact).toContain('+91 74099 32257');
    expect(readFileSync('src/content/ask-index.json', 'utf8')).toContain('/stage/');
  });
});

describe('API input', () => {
  const message = { name: 'Reader', email: 'reader@example.org', topic: 'Correction',
    message: 'Please check this passage.', consent: true, renderedAt: Date.now() - 5000 };
  it('requires consent and filters honeypots and early submissions', () => {
    expect(contactSchema.safeParse(message).success).toBe(true);
    expect(contactSchema.safeParse({ ...message, website: 'spam' }).success).toBe(false);
    expect(contactSchema.safeParse({ ...message, renderedAt: Date.now() }).success).toBe(false);
    expect(contactSchema.safeParse({ ...message, consent: false }).success).toBe(false);
  });
  it('validates asks and newsletter signups', () => {
    expect(askSchema.safeParse({ question: 'a'.repeat(501) }).success).toBe(false);
    expect(newsletterSchema.safeParse({ email: 'invalid', consent: true }).success).toBe(false);
  });
  it('keeps later game content out of stage-limited Ask requests', () => {
    const allowed = selectSections('Where do I start?', 'elden-ring', 0);
    expect(allowed.length).toBeGreaterThan(0);
    expect(allowed.every(item => item.stage === 0)).toBe(true);
  });
  it('returns only guide links that fit the question and selected stage', () => {
    const allowed = selectSections('Limgrave', 'elden-ring', 4);
    const matches = guideMatches('Limgrave', 'elden-ring', 4);
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every(match => allowed.some(section => section.url === match.url))).toBe(true);
    expect(guideMatches('zzzinventedqueryzz')).toEqual([]);
    expect(guideMatches('How do Luminas work?', 'clair-obscur-expedition-33'))
      .toContainEqual(expect.objectContaining({ url: '/guides/clair-obscur-expedition-33-pictos-and-luminas/' }));
    expect(selectSections('How do Luminas work?', 'clair-obscur-expedition-33', 0)
      .every(section => !section.url.startsWith('/guides/'))).toBe(true);
  });
});
