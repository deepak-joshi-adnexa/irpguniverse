import { existsSync } from 'node:fs';
import { load } from 'cheerio';
import { expect, it } from 'vitest';
import codex from '../../src/content/codex.json';
import { featuredWorldsMarkup, utcDayLength, worldEdition, worldLineups } from '../../scripts/featured-worlds.mjs';

it('changes lineups at UTC midnight and repeats after five days', () => {
  const start = Date.UTC(2026, 11, 17);
  const lineups = Array.from({ length: 5 }, (_, day) => worldEdition(start + day * utcDayLength));
  expect(lineups).toEqual([0, 1, 2, 3, 4]);
  expect(worldEdition(start - 1)).toBe(4);
  expect(worldEdition(start + utcDayLength - 1)).toBe(0);
  expect(worldEdition(start + 5 * utcDayLength)).toBe(0);
});

it('gives all 30 games one turn with at least five library genres every day', () => {
  expect(worldLineups.flat().sort()).toEqual(codex.map(game => game.slug).sort());
  const genres = new Map(codex.map(game => [game.slug, game.genre]));
  for (const [edition, lineup] of worldLineups.entries()) {
    expect(lineup).toHaveLength(6);
    expect(new Set(lineup.map(slug => genres.get(slug))).size).toBeGreaterThanOrEqual(5);
    const $ = load(featuredWorldsMarkup(codex, edition));
    const links = $('nav > a').toArray();
    expect(links.map(link => $(link).attr('href'))).toEqual(lineup.map(slug => '/games/' + slug + '/'));
    for (const [index, slug] of lineup.entries()) {
      const card = $(links[index]);
      expect(card.find('b').text()).toBe(codex.find(game => game.slug === slug)?.name);
      expect(card.find('img').attr('src')).toBe('/worlds/' + slug + '-240.webp');
      expect(existsSync('public/worlds/' + slug + '-240.webp'), slug).toBe(true);
      expect(existsSync('public/worlds/' + slug + '.webp'), slug).toBe(true);
    }
  }
});
