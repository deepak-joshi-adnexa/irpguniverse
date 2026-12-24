import { expect, test } from 'vitest';
import { dispatchSummary, releaseHighlights, releaseKey } from '../../scripts/newsroom-facts.mjs';

test('uses a short, concrete publisher note and labels a beta release', () => {
  const highlights = releaseHighlights('New beta version available for testing (0.8.126)', [
    '[p][img src="example"][/img][/p]',
    '[list][*][p]Fixed crashes when loading older save files.[/p][/*]',
    '[*][p]Added controller remapping to the accessibility menu.[/p][/*][/list]',
  ].join(''));
  expect(highlights).toEqual({
    excerpt: 'Fixed crashes when loading older save files.',
    topics: ['Performance and crashes', 'Saves and progression', 'Controls and accessibility', 'Interface and display'],
    preview: true,
  });
  expect(dispatchSummary(highlights!)).toContain('test-build notes');
});

test('rejects promotions, generic announcements, and partial quotes', () => {
  expect(releaseHighlights('Update livestream', 'Fixed crashes when loading older save files.')).toBeUndefined();
  expect(releaseHighlights('Patch 1.6', 'Join us for more details next week.')).toBeUndefined();
  expect(releaseHighlights('Patch 1.6', 'Fixed an issue with save files…')).toBeUndefined();
});

test('deduplicates differently titled announcements for the same release channel', () => {
  expect(releaseKey('Update summary (Ver. 1.043.00.00)')).toBe(releaseKey('Patch 1.043.00.00'));
  expect(releaseKey('Beta 0.8.126')).not.toBe(releaseKey('Patch 0.8.126'));
  expect(releaseKey('Hotfix #36 Now Live')).toBe('hotfix:36');
});
