// The library has uneven genre totals. Every five-day cycle gives each game one slot.
export const worldLineups = [
  ['lies-of-p', 'disco-elysium', 'monster-hunter-wilds', 'persona-5-royal', 'honkai-star-rail', 'stardew-valley'],
  ['elden-ring', 'baldurs-gate-3', 'cyberpunk-2077', 'clair-obscur-expedition-33', 'ffxiv', 'unicorn-overlord'],
  ['divinity-original-sin-2', 'witcher-3', 'ff7-rebirth', 'genshin-impact', 'triangle-strategy', 'persona-3-reload'],
  ['dark-souls-iii', 'diablo-iv', 'ff16', 'elder-scrolls-online', 'fire-emblem-three-houses', 'dragon-quest-xi-s'],
  ['elden-ring-nightreign', 'pillars-of-eternity-2', 'path-of-exile-2', 'metaphor-refantazio', 'undertale', 'hades-ii'],
];

export const utcDayLength = 86_400_000;
const firstEdition = Date.UTC(2026, 11, 17);
const gameLabels = {
  'clair-obscur-expedition-33': 'Turn-based RPG',
  'disco-elysium': 'Detective RPG',
  'ff16': 'Action JRPG',
  'genshin-impact': 'Open-world RPG',
  'hades-ii': 'Roguelike',
  'honkai-star-rail': 'Turn-based RPG',
  'stardew-valley': 'Cozy sim',
  'undertale': 'Indie RPG',
};
const genreLabels = { CRPG: 'Party RPG', 'MMO & Live': 'MMO', 'Tactics & Cozy': 'Tactical RPG' };

export function worldEdition(now = Date.now()) {
  const day = Math.floor((now - firstEdition) / utcDayLength);
  return ((day % worldLineups.length) + worldLineups.length) % worldLineups.length;
}

const escape = text => text.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);

export function featuredWorldsMarkup(catalogue, edition) {
  const cards = worldLineups[edition].map(id => {
    const game = catalogue.find(entry => entry.slug === id);
    if (!game) throw new Error('Missing featured world: ' + id);
    const art = '/worlds/' + id;
    const label = escape(gameLabels[id] ?? genreLabels[game.genre] ?? game.genre);
    return `<a class="universe-world" href="/games/${id}/">
      <img src="${art}-240.webp" srcset="${art}-240.webp 240w, ${art}.webp 384w" sizes="(max-width: 640px) 28vw, (max-width: 1020px) 31vw, 180px" alt="" width="384" height="512" decoding="async">
      <span class="universe-world-arrow" aria-hidden="true">↗</span>
      <span class="universe-world-label"><small>${label}</small><b>${escape(game.name)}</b></span>
    </a>`;
  });
  return '<nav class="universe-worlds" aria-label="Featured game worlds" data-world-edition="' + edition + '">'
    + cards.join('') + '</nav>';
}
