export const dailySpotlights = [
  { game: 'elden-ring', name: 'Elden Ring', title: 'Make the Royal Capital count', summary: 'Pick up the gear tied to Leyndell before the city changes.' },
  { game: 'clair-obscur-expedition-33', name: 'Clair Obscur: Expedition 33', title: 'Take the long way to the docks', summary: 'Three quiet stops can save a replay when you’re collecting records and journals.' },
  { game: 'baldurs-gate-3', name: 'Baldur’s Gate 3', title: 'Finish the rescue before you rest', summary: 'Two side quests can close while they still look like ordinary journal entries.' },
  { game: 'stardew-valley', name: 'Stardew Valley', title: 'Save something for the Pantry', summary: 'Set aside the spring crops and make time for a rainy-day catch.' },
  { game: 'unicorn-overlord', name: 'Unicorn Overlord', title: 'Two recruits worth a detour', summary: 'Check the field conversations that can bring another unit into the Liberation Army.' },
  { game: 'persona-5-royal', name: 'Persona 5 Royal', title: 'Make room in the November calendar', summary: 'Plan the daytime and evening meetings that end sooner than you might expect.' },
  { game: 'ff7-rebirth', name: 'Final Fantasy VII Rebirth', title: 'Sweep Junon before the parade', summary: 'Find all ten squads and get your formation ready before stepping onto the route.' },
] as const;

export function dailySpotlight(now = Date.now()) {
  const day = Math.floor(now / 86_400_000);
  return dailySpotlights[day % dailySpotlights.length];
}

export function spotlightLabel(spotlight: ReturnType<typeof dailySpotlight>) {
  return 'Daily guide · ' + spotlight.name;
}
