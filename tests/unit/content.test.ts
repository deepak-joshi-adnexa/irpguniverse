import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contactSchema, askSchema, newsletterSchema } from '../../src/lib/schemas';
import { guideMatches, selectSections } from '../../src/lib/ask';
import pages from '../../src/content/templates.json';
import games from '../../src/content/games.json';
import starts from '../../src/content/game-starts.json';
import codex from '../../src/content/codex.json';
import specialist from '../../src/content/combat-guides.json';
import askIndex from '../../src/content/ask-index.json';
import news from '../../src/content/news.json';
import fieldNotes from '../../src/content/field-notes.json';
import setupGuides from '../../src/content/setup-guides.json';
import missables from '../../src/content/missables.json';
import { missablesGuideSchema } from '../../src/content/config';

describe('source parity', () => {
  it('publishes a sourced missables checklist for every game', () => {
    expect(missables.map(guide => guide.id).sort()).toEqual(codex.map(game => game.slug).sort());
    for (const guide of missables) {
      expect(missablesGuideSchema.safeParse(guide).success, guide.id).toBe(true);
      for (const check of guide.checks) {
        expect(check.steps.length, guide.id + '/' + check.id).toBeGreaterThanOrEqual(3);
      }
    }
  });
  it('contains every mockup route and original redirect', () => {
    const originals = readdirSync('source/mockup', { recursive: true }).map(String)
      .filter(file => file.endsWith('.html')).map(file => '/' + file.replaceAll('\\', '/')).sort();
    expect(pages.map(page => page.original).sort()).toEqual(originals);
    expect(new Set(pages.map(page => page.route)).size).toBe(originals.length);
  });
  it('publishes sourced boss, build and ending guides for all games', () => {
    expect(specialist.map(game => game.id).sort()).toEqual(codex.map(game => game.slug).sort());
    for (const game of specialist) {
      for (const topic of ['boss', 'build', 'endings'] as const) {
        const guide = game[topic];
        const path = '/games/' + game.id + '/' + topic + '/';
        expect(guide.sources.length, path).toBeGreaterThan(0);
        expect(guide.sources.every(source => new URL(source.url).protocol === 'https:'), path).toBe(true);
        expect(guide.entries.length, path).toBeGreaterThan(0);
        expect(new Set(guide.entries.map(entry => entry.id)).size, path).toEqual(guide.entries.length);
        for (const entry of guide.entries) {
          expect(entry.steps.length, entry.title).toBeGreaterThanOrEqual(3);
          expect([entry.title, entry.summary, ...entry.steps].join(' ')).not.toMatch(/⚠|unverified|text draft/i);
          const url = topic === 'endings' ? path : path + '#' + entry.id;
          expect(askIndex).toContainEqual(expect.objectContaining({ title: entry.title, url, stage: null }));
        }
      }
    }
  });
  it('gives every game actionable builds with per-build references', () => {
    for (const game of specialist) {
      expect(game.build.entries.length, game.id).toBeGreaterThanOrEqual(3);
      for (const build of game.build.entries) {
        const route = '/games/' + game.id + '/build/#' + build.id;
        expect(build.gear.trim(), route).not.toBe('');
        expect(build.stats.trim(), route).not.toBe('');
        expect(build.upgrades.trim(), route).not.toBe('');
        expect(build.sources.length, route).toBeGreaterThan(0);
        expect(build.sources.every(source => new URL(source.url).protocol === 'https:'), route).toBe(true);
        const answer = askIndex.find(entry => entry.url === route);
        expect(answer?.text, route).toContain(build.upgrades);
      }
    }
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
  it('publishes referenced field notes for all game hubs', () => {
    expect([...new Set(fieldNotes.map(note => note.game))].sort()).toEqual(games.map(game => game.slug).sort());
    expect(new Set(fieldNotes.map(note => note.id)).size).toBe(fieldNotes.length);
    for (const note of fieldNotes) {
      expect(note.sections.length, note.id).toBeGreaterThanOrEqual(3);
      expect(note.sources.length, note.id).toBeGreaterThan(0);
      expect(note.links.some(link => link.url.startsWith('/games/' + note.game + '/')), note.id).toBe(true);
    }
  });
  it('publishes platform-scoped settings advice for every game and returns it in Codex search', () => {
    expect(setupGuides.map(guide => guide.id).sort()).toEqual(games.map(game => game.slug).sort());
    for (const guide of setupGuides) {
      expect(guide.sections.length, guide.id).toBeGreaterThanOrEqual(3);
      expect(guide.sources.length, guide.id).toBeGreaterThan(0);
    }
    expect(guideMatches('How do I turn off ray tracing?', 'elden-ring')).toContainEqual(expect.objectContaining({
      url: '/games/elden-ring/settings/#ray-tracing',
    }));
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
