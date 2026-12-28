import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { load } from 'cheerio';
import { worldEdition, worldLineups } from '../../scripts/featured-worlds.mjs';
const pages: { original: string; route: string }[] = JSON.parse(readFileSync('src/content/templates.json','utf8'));
const archive: { slug: string; title: string; image: string; wpId: number }[] = JSON.parse(readFileSync('src/content/wordpress-posts.json', 'utf8'));

const samples = ['/', '/games/', '/games/elden-ring/', '/games/elden-ring/stage/1/',
  '/games/elden-ring/boss/', '/games/elden-ring/build/', '/games/elden-ring/endings/',
  '/news/', '/legal/privacy/', '/legal/contact/', '/search/', '/walkthroughs/', '/guides/', '/guides/elden-ring-first-hour/', '/tools/',
  '/archive/', '/how-edge-computing-is-redefining-data-processing/', '/settings/', '/games/elden-ring/settings/', '/missables/', '/games/elden-ring/missables/',
  '/news/topics/', '/news/topics/upcoming/', '/news/briefings/witchbrook-co-op-crossplay-release-platforms/'];

for (const url of samples) {
  test('serves ' + url, async ({ page }) => {
    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
  });
}
test('redirects every legacy mockup URL', async ({ request }) => {
  for (const route of pages) {
    const response = await request.get(route.original, { maxRedirects: 0 });
    expect(response.status(), route.original).toBe(301);
    expect(new URL(response.headers().location, 'https://irpguniverse.com').pathname).toBe(route.route);
  }
});
test('all recovered WordPress posts and their covers serve at their original paths', async ({ page, request }) => {
  for (const post of archive) {
    const article = await request.get('/' + post.slug + '/');
    expect(article.status(), post.slug).toBe(200);
    const $ = load(await article.text());
    expect($('article h1').text(), post.slug).toBe(post.title);
    expect($('article > section > p').length, post.slug).toBeGreaterThanOrEqual(3);
    expect($('article').text(), post.slug).not.toMatch(/lorem ipsum|welcome to wordpress|templatespare/i);
    expect($('meta[name="robots"]').attr('content') ?? '', post.slug).not.toContain('noindex');
    if (post.image) expect((await request.get(post.image)).status(), post.image).toBe(200);
  }
  const representative = archive.find(post => post.slug === 'cutting-edge-gaming-gadgets')!;
  const redirect = await request.get('/?p=' + representative.wpId, { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toBe('/' + representative.slug + '/');
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/');
  await page.locator('#restored-stories a[href="/ai-innovations-unveiled-what-you-should-know-about-the-latest-tech/"]').click();
  const featured = archive.find(post => post.slug === 'ai-innovations-unveiled-what-you-should-know-about-the-latest-tech')!;
  await expect(page.getByRole('heading', { name: featured.title, level: 1 })).toBeVisible();
});
test('rejects invalid contact and newsletter input', async ({ request }) => {
  for (const endpoint of ['contact', 'newsletter']) {
    const response = await request.post('/api/' + endpoint, { data: {} });
    expect(response.status()).toBe(400);
  }
});
for (const url of samples) {
  test('@a11y ' + url, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
    await page.goto(url);
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations.filter(item => item.impact === 'serious' || item.impact === 'critical')).toEqual([]);
  });
}
test('Pagefind searches the built guides', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":false}'));
  await page.goto('/search/');
  const search = page.locator('.pagefind-ui__search-input');
  await expect(search).toBeVisible();
  await search.fill('Margit');
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
});

test('missables checklist reveals details on request and remembers progress', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/games/elden-ring/');
  await page.getByRole('link', { name: /Missables checklist/ }).click();
  await expect(page).toHaveURL(/\/games\/elden-ring\/missables\/$/);
  const checkpoint = page.locator('article details').first();
  const details = checkpoint.locator('summary');
  await expect(checkpoint.locator('h2')).toBeHidden();
  await details.press('Enter');
  await expect(checkpoint.locator('h2')).toBeVisible();
  await expect(checkpoint.locator('ol li')).toHaveCount(3);
  await expect(checkpoint.getByRole('link', { name: /Seluvis quest sequence/ })).toBeVisible();
  const checkbox = checkpoint.getByRole('checkbox', { name: 'Mark this checkpoint complete' });
  await checkbox.check();
  await page.reload();
  await expect(checkpoint.locator('h2')).toBeHidden();
  await details.press('Enter');
  await expect(checkbox).toBeChecked();
  await page.getByRole('link', { name: /All missables/ }).click();
  await expect(page).toHaveURL(/\/missables\/$/);
  const guideCard = page.getByRole('link').filter({ has: page.getByRole('heading', { name: 'Elden Ring', exact: true }) });
  await expect(guideCard).toHaveAttribute('href', '/games/elden-ring/missables/');
});

test('keyboard-accessible cookie controls and GPC', async ({ page }) => {
  await page.goto('/');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button',{name:'Reject optional'}).press('Enter');
  await expect(dialog).not.toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('irpg-consent') || '{}'))).toEqual({analytics:false,ads:false});
  await page.addInitScript(() => {
    localStorage.removeItem('irpg-consent');
    Object.defineProperty(navigator,'globalPrivacyControl',{ get: () => true });
  });
  await page.reload();
  await expect(dialog).not.toBeVisible();
  await page.getByRole('button',{name:'Cookie settings'}).first().click();
  await expect(dialog.getByRole('checkbox',{name:'Advertising'})).toBeDisabled();
});

test('the retired assistant is absent from public pages', async ({ page, request }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":false}'));
  for (const path of ['/', '/games/elden-ring/stage/1/', '/news/', '/legal/privacy/']) {
    await page.goto(path);
    await expect(page.locator('form[data-ask], a[href="#ask"], a[href="/#ask"]')).toHaveCount(0);
    await expect(page.getByText(/Ask the Codex|Search or ask/i)).toHaveCount(0);
  }
  const retired = await request.post('/api/ask', { data: { question: 'Where do I start?' } });
  expect(retired.status()).toBe(410);
});

test('the desktop header search button focuses the guide search field', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/');
  await page.getByRole('button', { name: 'Search guides', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Search guides', exact: true })).toBeFocused();
});

test('ads remain disabled with a stale opt-in and after accepting cookies', async ({ page, request }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":true}'));
  const adRequests: string[] = [];
  page.on('request', request => {
    if (/googlesyndication\.com|doubleclick\.net/.test(new URL(request.url()).hostname)) adRequests.push(request.url());
  });
  await page.route(/^https:\/\/[^/]*(?:googlesyndication\.com|doubleclick\.net)\//, route => route.abort());
  const home = await page.goto('/');
  expect(home?.headers()['content-security-policy']).not.toContain('googlesyndication.com');
  await page.getByRole('button', { name: 'Cookie settings' }).first().click();
  await expect(page.getByRole('checkbox',{name:'Advertising'})).toBeDisabled();
  await page.getByRole('button',{name:'Accept all'}).click();
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem('irpg-consent') || '{}'));
  expect(state.ads).toBe(false);
  expect(adRequests).toEqual([]);
  const ads = await request.get('/ads.txt');
  expect(ads.ok()).toBe(true);
  expect(ads.headers()['content-type']).toContain('text/plain');
  expect((await ads.text()).split(/\r?\n/).filter(line => line.includes(',')).map(line => line.trim()))
    .toEqual(['placeholder.example.com, placeholder, DIRECT, placeholder']);
});

test('homepage game worlds, reading routes and newsroom are available before JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    const beforeNavigation = worldEdition();
    await page.goto('/');
    const worlds = page.getByRole('navigation', { name: 'Featured game worlds' });
    const games = worlds.getByRole('link');
    await expect(games).toHaveCount(6);
    const edition = Number(await worlds.getAttribute('data-world-edition'));
    expect([beforeNavigation, worldEdition()]).toContain(edition);
    expect(await games.evaluateAll(links => links.map(link => link.getAttribute('href'))))
      .toEqual(worldLineups[edition].map(game => '/games/' + game + '/'));
    const firstGame = await games.first().getAttribute('href');
    const firstGameName = await games.first().locator('b').innerText();
    expect(await worlds.locator('img').evaluateAll(images =>
      Promise.all(images.map(image => (image as HTMLImageElement).decode()))
        .then(() => images.every(image => (image as HTMLImageElement).naturalWidth > 0)))).toBe(true);
    const routes = page.locator('#reading-routes');
    await expect(routes.locator('article')).toHaveCount(3);
    await expect(routes.locator('ol a')).toHaveCount(9);
    await expect(page.locator('[data-newsroom] a').first()).toBeVisible();
    expect(await page.locator('main.publisher-home > section').evaluateAll(sections =>
      sections.every(section => getComputedStyle(section).opacity === '1'))).toBe(true);
    await expect(page.locator('main.publisher-home .ad')).toHaveCount(0);
    await routes.getByRole('link', { name: 'Open the Community Center' }).click();
    await expect(page.getByRole('heading', { name: /How to start the Community Center/ })).toBeVisible();
    await page.goBack();
    await games.first().click();
    expect(new URL(page.url()).pathname).toBe(firstGame);
    await expect(page.getByRole('heading', { name: firstGameName, exact: true })).toBeVisible();
  } finally {
    await context.close();
  }
});

test('all featured game cards lead to published game hubs', async ({ request }) => {
  for (const game of worldLineups.flat()) {
    const route = '/games/' + game + '/';
    const response = await request.get(route);
    expect(response.ok(), route).toBe(true);
    const $ = load(await response.text());
    expect(new URL($('link[rel="canonical"]').attr('href')!).pathname).toBe(route);
  }
});

test('homepage supports a narrow screen, rotates the spotlight daily, and searches guides', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":false}'));
  await page.clock.setFixedTime(new Date('2026-12-17T12:00:00Z'));
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByText('stages mapped')).toHaveCount(0);
  await expect(page.locator('#featured-guides a')).toHaveCount(5);
  await expect(page.locator('#grid .publisher-backdrop')).toHaveCount(12);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  const spotlight = page.getByRole('complementary', { name: 'Daily guide spotlight' });
  await expect(spotlight).toBeVisible();
  const firstPick = await spotlight.getByRole('link').getAttribute('href');
  expect(firstPick).toMatch(/^\/games\/[^/]+\/missables\/$/);
  await page.clock.setFixedTime(new Date('2026-12-18T12:00:00Z'));
  await page.reload();
  await expect(spotlight.getByRole('link')).not.toHaveAttribute('href', firstPick!);
  await page.locator('#q').fill('Margit');
  await page.locator('#hs').getByRole('button',{name:'Go'}).click();
  await expect(page).toHaveURL(/\/search\/\?q=Margit$/);
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
});

test('homepage field notes lead to answer-first articles with indexable metadata', async ({ page, request }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":false}'));
  await page.goto('/');
  await page.getByRole('link', { name: /All field notes/ }).click();
  expect(await page.locator('main a[href^="/guides/"]').count()).toBeGreaterThanOrEqual(10);
  await page.getByRole('link', { name: /How to start the Community Center/ }).click();
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Community Center unlock requirements' })).toHaveAttribute('href', 'https://stardewvalleywiki.com/Community_Center');
  await page.goto('/games/elden-ring/');
  await page.getByRole('link', { name: /What to do in your first hour/ }).click();
  await expect(page.getByRole('heading', { name: 'What to do in your first hour of Elden Ring' })).toBeVisible();
  await expect(page.locator('.publisher-answer')).toContainText('Church of Elleh');
  await expect(page.getByRole('link', { name: 'Limgrave walkthrough' })).toHaveAttribute('href', '/games/elden-ring/stage/3/');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', /\/guides\/elden-ring-first-hour\/$/);
  const preview = await request.get('/og/guides--elden-ring-first-hour.png');
  expect(preview.ok()).toBe(true);
  expect((await request.get('/brand/favicon.png')).ok()).toBe(true);
});

test('the newsroom story links to a full dispatch with the official source', async ({ page, request }) => {
  const response = await request.get('/api/newsroom/');
  expect(response.ok()).toBe(true);
  const [story] = await response.json();
  expect(story.href).toMatch(/^\/news\/dispatch\/\d+\/$/);
  expect((await request.get(story.image)).ok()).toBe(true);
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":false}'));
  await page.goto('/');
  const shelf = page.locator('[data-newsroom]');
  await page.getByRole('heading', { name: 'Studio dispatches' }).scrollIntoViewIfNeeded();
  await shelf.locator('a[href="' + story.href + '"]').click();
  await expect(page.getByRole('heading', { name: story.title, level: 1 })).toBeVisible();
  await expect(page.locator('a[href^="https://steamcommunity.com/ogg/"]')).toBeVisible();
});

test('Publisher navbar opens on mobile and by keyboard across site layouts', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent','{"analytics":false,"ads":false}'));
  await page.setViewportSize({ width: 360, height: 800 });
  for (const route of ['/', '/games/elden-ring/', '/news/', '/legal/privacy/']) {
    await page.goto(route);
    const menu = page.locator('header [data-publisher-menu]');
    const trigger = menu.locator('summary');
    await expect(trigger).toBeVisible();
    if (route === '/games/elden-ring/') {
      expect(await page.locator('header.publisher-nav').evaluate(header => {
        const bottom = header.getBoundingClientRect().bottom;
        const items = header.querySelectorAll('nav, .publisher-menu > summary');
        return [...items].every(item => item.getBoundingClientRect().bottom <= bottom);
      })).toBe(true);
    }
    await trigger.press('Enter');
    await expect(menu.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/legal/contact/');
    await expect(menu.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/legal/privacy/');
    await expect(menu.getByRole('link', { name: 'Terms & Conditions' })).toHaveAttribute('href', '/legal/terms/');
    expect(await menu.locator('ul').evaluate(el => {
      const rect = el.getBoundingClientRect();
      return rect.left >= 0 && rect.right <= innerWidth;
    }), route).toBe(true);
    await menu.getByRole('link', { name: 'Contact' }).press('Escape');
    await expect(trigger).toBeFocused();
    await expect(menu.getByRole('link', { name: 'Contact' })).toBeHidden();
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.locator('header [data-publisher-menu] summary').click();
  await page.locator('header [data-publisher-menu]').getByRole('link', { name: 'Terms & Conditions' }).click();
  await expect(page).toHaveURL(/\/legal\/terms\/$/);
});

test('guide tools link to the game and keep progress in the browser', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/tools/');
  await page.getByRole('searchbox', { name: 'Find a game' }).fill('Elden Ring');
  await expect(page.getByRole('status').filter({ hasText: /games? found/ })).toBeVisible();
  const game = page.locator('.publisher-tool-card').filter({ has: page.getByText('Elden Ring', { exact: true }) }).first();
  await game.locator('summary').click();
  await expect(game.getByRole('link', { name: 'Bosses' })).toHaveAttribute('href', '/games/elden-ring/boss/');
  const progress = game.getByRole('checkbox').first();
  await progress.check();
  await page.reload();
  if (!(await progress.isVisible())) await game.locator('summary').click();
  await expect(progress).toBeChecked();
  await progress.uncheck();
  await page.goto('/games/elden-ring/stage/2/');
  await page.getByRole('checkbox', { name: 'Mark this section complete' }).check();
  await page.goto('/games/elden-ring/');
  await page.getByRole('link', { name: 'Resume last section' }).click();
  await expect(page).toHaveURL(/\/stage\/2\/$/);
  await expect(page.getByRole('checkbox', { name: 'Mark this section complete' })).toBeChecked();
  await page.goto('/');
  await expect(page.getByRole('link', { name: /^Resume:/ })).toHaveAttribute('href', '/games/elden-ring/stage/2/');
});

test('walkthrough directory opens a referenced route and advances to the next stage', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/');
  await page.getByRole('link', { name: /Browse walkthroughs/ }).click();
  await expect(page.getByRole('heading', { name: 'Game walkthroughs' })).toBeVisible();
  await page.getByRole('link', { name: /Stardew Valley/ }).click();
  await page.getByRole('link', { name: 'Start walkthrough' }).click();
  await expect(page.getByRole('heading', { name: /Year 1 Spring/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
  await page.getByRole('link', { name: /Next section/ }).click();
  await expect(page.getByRole('heading', { name: /Year 1 Summer/ })).toBeVisible();
});

test('game hubs, release briefings and tools link to useful playing routes', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/games/undertale/');
  await page.getByRole('link', { name: /Open Ruins and Toriel/ }).click();
  await expect(page.getByRole('heading', { name: 'Ruins and Toriel' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
  await page.getByRole('link', { name: /Next section/ }).click();
  await expect(page.getByRole('heading', { name: 'Snowdin and Papyrus' })).toBeVisible();
  await page.goto('/news/');
  const briefs = page.getByRole('region', { name: 'Patch & release briefings' });
  await briefs.getByRole('link', { name: /Genshin Impact 7.3/ }).click();
  await expect(page.getByRole('link', { name: /HoYoverse’s version 7.3 release announcement/ })).toBeVisible();
  await page.goto('/tools/');
  await page.getByRole('searchbox', { name: 'Find a boss' }).fill('Margit');
  const result = page.getByRole('link', { name: /Margit.*Elden Ring/ }).first();
  await expect(result).toHaveAttribute('href', '/games/elden-ring/boss/#margit');
  await page.getByRole('searchbox', { name: 'Find a game' }).fill('Undertale');
  const game = page.locator('[data-tool-game="Undertale"]');
  await game.locator('summary').click();
  await game.getByRole('checkbox').first().check();
  await expect(game.locator('[data-completion]')).toHaveText('1 of 6 sections complete');
});

test('the news countdown uses the announced release time and hides after it', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-11T18:30:00Z') });
  await page.goto('/news/');
  const timer = page.locator('[data-release-time]');
  await expect(timer).toBeVisible();
  await expect(timer.locator('div').last()).toContainText(/^(29|30)\s*min$/);
  await page.clock.fastForward(31 * 60 * 1000);
  await expect(timer).toBeHidden();
  await expect(page.locator('time[datetime="2026-12-11T19:00:00Z"]')).toBeVisible();
});

test('the gaming news desk leads with illustrated reports and links to readable key facts', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/news/');
  await expect(page.getByRole('heading', { name: 'Gaming News', exact: true, level: 1 })).toBeVisible();
  const lead = page.getByRole('region', { name: 'Latest gaming news', exact: true }).locator('a.publisher-pick').first();
  await expect(lead.locator('img')).toBeVisible();
  await expect(lead.locator('img')).toHaveAttribute('alt', /.+/);
  await page.getByRole('navigation', { name: 'News sections' }).getByRole('link', { name: 'Explainers' }).click();
  await expect(page).toHaveURL(/#gaming-explainers$/);
  await page.getByRole('link', { name: /SteamOS 3.9.10 fixes charging alerts/ }).click();
  await expect(page.getByRole('region', { name: 'At a glance' })).toContainText('Beta 3.10.3');
  await expect(page.getByRole('link', { name: /Valve’s Steam Deck release notes/ })).toBeVisible();
});

test('game settings link the library, title-specific advice and walkthrough', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('irpg-consent', '{"analytics":false,"ads":false}'));
  await page.goto('/settings/');
  await expect(page.locator('main .publisher-pick')).toHaveCount(30);
  const soulslike = page.getByRole('region', { name: 'Soulslike' });
  await soulslike.getByRole('link', { name: /^Elden Ring Turn ray tracing/ }).click();
  await expect(page.getByRole('heading', { name: 'Elden Ring Settings and Accessibility' })).toBeVisible();
  await page.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: /Turn off ray tracing/ }).click();
  await expect(page).toHaveURL(/\/settings\/#ray-tracing$/);
  await expect(page.getByRole('link', { name: /Bandai Namco ray tracing options/ })).toBeVisible();
  await page.getByRole('navigation', { name: 'More guides for Elden Ring' }).getByRole('link', { name: /Walkthrough/ }).click();
  await expect(page.getByRole('link', { name: /Settings and accessibility/ })).toBeVisible();
});

test('specialist guides show sources and keep ending details closed by default', async ({ page, request }) => {
  await page.goto('/games/elden-ring-nightreign/boss/#caligo');
  const boss = page.getByRole('region', { name: /Caligo/ });
  await expect(boss).toContainText('Bring fire');
  await expect(page.getByRole('heading', { name: 'Sources' })).toBeVisible();
  await page.getByRole('link', { name: 'Character builds', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Wylder greatsword all-rounder' })).toBeVisible();
  await page.getByRole('link', { name: 'Ending requirements', exact: true }).click();
  const outcome = page.locator('details#expansion');
  await expect(outcome).not.toHaveAttribute('open', '');
  await expect(outcome.locator('ol')).toBeHidden();
  await outcome.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(outcome.locator('ol')).toBeVisible();
  const legacy = await request.get('/games/elden-ring/boss.html', { maxRedirects: 0 });
  expect(legacy.status()).toBe(301);
  expect(legacy.headers().location).toBe('/games/elden-ring/boss/');
});

test('build readers can compare alternatives and find exact upgrade sources', async ({ page }) => {
  await page.goto('/games/elden-ring/build/');
  const jump = page.getByRole('complementary').getByRole('link', { name: /Bloodhound/ });
  await jump.click();
  await expect(page).toHaveURL(/#bloodhound$/);
  const build = page.getByRole('region', { name: /Bloodhound/ });
  await expect(build.getByText('Where to get upgrades')).toBeVisible();
  await expect(build.getByText(/Darriwil at Forlorn Hound Evergaol/)).toBeVisible();
  await expect(build.getByText(/18 Strength and 17 Dexterity/)).toBeVisible();
  await expect(build.getByRole('list', { name: /references/ }).getByRole('link').first()).toHaveAttribute('href', /^https:/);
});

test('homepage supports compressed responses and safe identity requests', async ({ request }) => {
  const compressed = await request.get('/', { headers: { 'Accept-Encoding': 'br, gzip' } });
  expect(compressed.ok()).toBe(true);
  expect(compressed.headers()['content-encoding']).toBe('br');
  expect(compressed.headers().vary).toContain('Accept-Encoding');
  const identity = await request.get('/', { headers: { 'Accept-Encoding': 'gzip;q=0, br;q=0' } });
  expect(identity.headers()['content-encoding']).toBeUndefined();
  expect(await identity.text()).toBe(await compressed.text());
});

