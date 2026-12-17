export const dailySpotlights = [
  { game: 'elden-ring', title: 'Make the Royal Capital count', summary: 'Pick up the gear tied to Leyndell before the city changes.' },
  { game: 'clair-obscur-expedition-33', title: 'Take the long way to the docks', summary: 'Three quiet stops can save a replay when you’re collecting records and journals.' },
  { game: 'baldurs-gate-3', title: 'Finish the rescue before you rest', summary: 'Two side quests can close while they still look like ordinary journal entries.' },
  { game: 'stardew-valley', title: 'Save something for the Pantry', summary: 'Set aside the spring crops and make time for a rainy-day catch.' },
  { game: 'unicorn-overlord', title: 'Two recruits worth a detour', summary: 'Check the field conversations that can bring another unit into the Liberation Army.' },
  { game: 'persona-5-royal', title: 'Make room in the November calendar', summary: 'Plan the daytime and evening meetings that end sooner than you might expect.' },
  { game: 'ff7-rebirth', title: 'Sweep Junon before the parade', summary: 'Find all ten squads and get your formation ready before stepping onto the route.' },
] as const;

export function dailySpotlight(now = Date.now()) {
  const day = Math.floor(now / 86_400_000);
  return dailySpotlights[day % dailySpotlights.length];
}
