import { load } from 'cheerio';
import { gameArt } from './game-art';
import fieldNotes from '../content/field-notes.json';
import newsBriefings from '../content/news-briefings.json';
import archivePosts from '../content/wordpress-posts.json';
import newsroomSeed from '../content/newsroom-seed.json';
import { newsroomIndex } from '../../scripts/newsroom-store.mjs';
import { previewStory } from './newsroom-preview';
import { dailySpotlight, spotlightLabel } from './daily-spotlight';
import { editorialTopics, scheduledReleases, storiesForTopic, topicPath } from './editorial-topics';
import { featuredWorldsMarkup, worldEdition } from '../../scripts/featured-worlds.mjs';
import codex from '../content/codex.json';
import publisherMenu from '../components/publisher-menu.html?raw';

const archiveSpotlights = ['ai-innovations-unveiled-what-you-should-know-about-the-latest-tech', 'extreme-weather-surge-what-you-need-to-know-about-climate-change', 'global-economic-shifts-what-current-trends-mean-for-the-future'];
const readingRoutes = [
  {
    game: 'monster-hunter-wilds', name: 'Monster Hunter Wilds', title: 'The hunt after the credits',
    description: 'Go from your first wound break to a High Rank kit you can take into the next assignment.',
    stops: [
      ['Land your first Focus Strike', '/guides/monster-hunter-wilds-focus-mode/'],
      ['Put together a High Rank loadout', '/guides/monster-hunter-wilds-high-rank-first-loadout/'],
      ['Follow the High Rank investigations', '/games/monster-hunter-wilds/stage/4/'],
    ],
  },
  {
    game: 'disco-elysium', name: 'Disco Elysium', title: 'Work the case, one lead at a time',
    description: 'Leave the hostel, learn what a failed roll can tell you, and take the investigation down to the harbour.',
    stops: [
      ['Start at the Whirling-in-Rags', '/games/disco-elysium/stage/1/'],
      ['Recover from a failed white check', '/guides/disco-elysium-failed-white-check/'],
      ['Investigate the harbour and the autopsy', '/games/disco-elysium/stage/2/'],
    ],
  },
  {
    game: 'stardew-valley', name: 'Stardew Valley', title: 'Make the most of your first spring',
    description: 'Plan a farm you can manage, start the Community Center, then prepare for the first season change.',
    stops: [
      ['Set up the farm in Spring, Year 1', '/games/stardew-valley/stage/1/'],
      ['Open the Community Center', '/guides/stardew-valley-community-center-spring/'],
      ['Plan the summer harvest', '/games/stardew-valley/stage/2/'],
    ],
  },
] as const;

const seedPreviews = newsroomIndex.parse(newsroomSeed).slice(0, 4).map(previewStory);
const latestEditorial = newsBriefings.filter(story => story.image && story.publishedAt)
  .sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!));
const gamingEditorial = latestEditorial.filter(story => story.game !== 'space-science'
  && story.id !== 'same-usb-c-different-transfer-speeds');
const releaseReferences = [
  ['Expansion', 'Final Fantasy XIV', 'The Lodestone', 'https://na.finalfantasyxiv.com/lodestone/topics/detail/8874f1c53cc82ba16ae400053034af16e65dbe3f'],
  ['Version', 'Genshin Impact', 'Genshin Impact preview', 'https://www.youtube.com/watch?v=OCC5F4cqTdc'],
  ['Port', 'Elden Ring', 'Nintendo announcement', 'https://www.nintendo.com/us/whatsnew/rise-with-elden-ring-tarnished-edition-launching-aug-28-on-nintendo-switch-2/'],
  ['Expansion', 'Diablo IV', 'Blizzard announcement', 'https://news.blizzard.com/en-us/article/24267729/prepare-for-the-reckoning-lord-of-hatred-draws-near'],
  ['Port', 'Hades II', 'Supergiant Games announcement', 'https://www.supergiantgames.com/blog/hades-ii-now-on-xbox-and-playstation/'],
  ['Season', 'The Elder Scrolls Online', 'ZeniMax announcement', 'https://forums.elderscrollsonline.com/en/discussion/690461/season-zero-dawn-and-dusk-is-now-live'],
  ['DLC', 'Elden Ring Nightreign', 'Bandai Namco expansion guide', 'https://en.bandainamcoent.eu/elden-ring-nightreign-dlc-the-forsaken-hollows'],
] as const;

const featuredGames = [
  ['elden-ring', 'Elden Ring', 'Explore the Lands Between'],
  ['baldurs-gate-3', "Baldur’s Gate 3", 'Plan your next move'],
  ['clair-obscur-expedition-33', 'Clair Obscur: Expedition 33', 'Follow the expedition'],
  ['hades-ii', 'Hades II', 'Find a build for your next run'],
] as const;

export function publisherLayout(route: string, body: string) {
  const slug = route.startsWith('/games/') ? route.split('/')[2]
    : ['/game/', '/boss/', '/build/', '/endings/'].includes(route) ? 'elden-ring' : '';
  const $ = load(body, undefined, false);
  const topbar = $('header .hr').first();
  (topbar.length ? topbar : $('header > .wrap').first()).append(publisherMenu);
  $('a[href="/#tools"], a[href="#tools"]').attr('href', '/tools/');
  $('.site-footer .fnote').text('Independent RPG guides with linked references.');
  $('.ad').remove();
  $('header .logo .mark, .site-footer .logo .mark').replaceWith(
    '<img class="publisher-brand-mark" src="/brand/mark.png" width="28" height="28" alt="">',
  );
  const addImage = (target: ReturnType<typeof $>, slug: string, eager = false) => {
    const { image, logo } = gameArt(slug);
    if (!target.length || !image) return;
    target.addClass('publisher-art');
    target.prepend($('<img>').addClass('publisher-backdrop').attr({
      src: image, alt: '', decoding: 'async', loading: eager ? 'eager' : 'lazy',
      ...(eager ? { fetchpriority: 'high' } : {}),
    }));
    if (logo) target.prepend($('<img>').addClass('publisher-wordmark').attr({
      src: logo, alt: '', decoding: 'async', loading: eager ? 'eager' : 'lazy',
    }));
  };

  const studioDispatches = () => {
    const section = $('<section class="wrap publisher-shelf publisher-dispatches" aria-labelledby="dispatch-heading"><div class="row"><h2 id="dispatch-heading">Studio dispatches</h2><a class="chip" href="/news/dispatch/">All dispatches →</a></div><div class="publisher-dispatch-grid" data-newsroom></div></section>');
    const list = section.find('[data-newsroom]');
    for (const story of seedPreviews) {
      const card = $('<a class="card publisher-dispatch-card"></a>').attr('href', story.href).appendTo(list);
      card.append($('<img class="publisher-dispatch-image" alt="" loading="lazy" decoding="async">').attr('src', story.image));
      const copy = $('<div class="publisher-dispatch-copy"></div>').appendTo(card);
      copy.append(
        $('<small>').text(story.game + ' · ' + story.kind + ' · ')
          .append($('<time>').attr('datetime', story.published).text(story.published.slice(0, 10))),
        $('<h3>').text(story.title),
        $('<p>').text(story.summary),
        $('<span aria-hidden="true">Read the dispatch →</span>'),
      );
    }
    return section;
  };
  const topicLinks = () => {
    const nav = $('<nav class="news-desk-nav editorial-quick-topics" aria-label="News topics"></nav>');
    for (const topic of editorialTopics) nav.append($('<a>').attr('href', topicPath(topic.id)).text(topic.label));
    return nav;
  };
  const releaseRadar = () => {
    const topic = editorialTopics.find(topic => topic.id === 'upcoming')!;
    const upcoming = scheduledReleases(storiesForTopic(topic)).slice(0, 4);
    if (!upcoming.length) return $('');
    const section = $('<section class="editorial-release-radar" aria-labelledby="news-release-radar"><div class="row"><h2 id="news-release-radar">On the release radar</h2><a class="chip" href="/news/topics/upcoming/">All upcoming releases →</a></div><ol></ol></section>');
    const list = section.find('ol');
    const day = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
    for (const story of upcoming) {
      const release = story.release!;
      list.append($('<li>').append(
        $('<time>').attr('datetime', release.date).text(day.format(new Date(release.date))),
        $('<div>').append($('<a>').attr('href', '/news/briefings/' + story.id + '/').text(release.name), $('<p>').text(release.platforms)),
        $('<span>').text(release.stage),
      ));
    }
    return section;
  };
  const editorialShelf = (stories: typeof latestEditorial, heading: string, id: string, feature = false, home = false) => {
    const section = $('<section class="publisher-briefing-shelf news-editorial"><div class="row"><h2></h2></div><div class="publisher-briefing-grid"></div></section>')
      .attr('aria-labelledby', id);
    section.find('h2').attr('id', id).text(heading);
    if (feature) section.addClass('news-editorial-lead');
    if (home) section.addClass('wrap publisher-shelf').find('.row')
      .append('<a class="chip" href="/news/">Open the news desk →</a>');
    const list = section.find('.publisher-briefing-grid');
    for (const [index, story] of stories.entries()) {
      if (!story.image) continue;
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/news/briefings/' + story.id + '/').appendTo(list);
      const image = $('<img class="publisher-editorial-thumb" width="1200" height="630" loading="lazy" decoding="async">')
        .attr({ src: story.image.src, alt: story.image.alt });
      if (feature && index === 0 && !home) image.attr({ loading: 'eager', fetchpriority: 'high' });
      const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(story.date));
      const copy = $('<div class="news-card-copy"></div>').append(
        $('<p class="publisher-editorial-meta"></p>').text(story.kind + ' · ')
          .append($('<time>').attr('datetime', story.publishedAt!).text(date)),
        $('<h3>').text(story.title),
        $('<p>').text(('deck' in story && story.deck) || story.answer),
      );
      if (feature && index === 0) card.append(copy, image);
      else card.append(image, copy);
    }
    if (home) section.append(topicLinks());
    return section;
  };

  if (route === '/') {
    $('.stats, .scrollcue, .ticker, #continue, #tools, #reads, #news, #feat, .social, .hero .art').remove();
    $('section.rv').removeClass('rv').removeAttr('style');
    $('nav a[href="#tools"], nav a[href="#reads"]').remove();
    $('header .sbtn').removeAttr('aria-label').text('Search guides');
    $('.trust').closest('section').remove();
    const universe = $(`<section class="hero universe-hero" aria-labelledby="universe-title">
      <div class="wrap">
        <div class="universe-intro">
          <div>
            <h1 id="universe-title">Choose your <em>world.</em></h1>
            <p>Six worlds rotate daily. Find walkthroughs, boss tactics, builds and missables across all 30 games.</p>
          </div>
          <div class="universe-actions">
            <a class="universe-directory" href="/games/">Browse all 30 games <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        ${featuredWorldsMarkup(codex, worldEdition())}
      </div>
    </section>`);
    universe.find('.universe-actions').prepend($('.hero #hs'));
    $('.hero').replaceWith(universe);
    const spotlight = dailySpotlight();
    const spotlightCard = $('<aside class="wrap publisher-daily" aria-label="Daily guide spotlight"><div class="daily-feature"><div class="daily-feature-art"><img alt="" width="160" height="120" decoding="async"></div><div class="daily-feature-copy"><small></small><h2></h2><p></p></div><a class="btn ghost" href="/missables/">Open the checklist →</a></div></aside>')
      .attr('data-daily-spotlight', spotlight.game);
    spotlightCard.find('img').attr('src', gameArt(spotlight.game).image).attr('loading', 'lazy');
    spotlightCard.find('small').text(spotlightLabel(spotlight));
    spotlightCard.find('h2').text(spotlight.title);
    spotlightCard.find('p').text(spotlight.summary);
    spotlightCard.find('a').attr('href', '/games/' + spotlight.game + '/missables/');
    $('header .mega span').each((_, el) => {
      const placeholder = $(el);
      if (!placeholder.find('span').length) placeholder.remove();
    });

    $('#lib h2').text('Explore by genre');
    $('#lib .row').append('<a class="chip" href="/games/">Open the game directory →</a>');
    const genreCounts = new Map<string, number>();
    $('#grid a.game').each((_, el) => {
      const card = $(el);
      const genre = card.attr('data-genre') ?? '';
      const count = genreCounts.get(genre) ?? 0;
      if (count >= 2) {
        card.remove();
        return;
      }
      genreCounts.set(genre, count + 1);
      const slug = card.attr('href')?.split('/')[2];
      if (slug) addImage(card.find('.cv'), slug);
    });
    const shelf = $('<section id="featured-guides" class="wrap publisher-shelf"></section>');
    shelf.append('<div class="row"><h2>Pick a game to start</h2><a class="chip" href="/walkthroughs/">Browse walkthroughs →</a></div>');
    const cards = $('<div class="publisher-shelf-grid"></div>').appendTo(shelf);
    for (const [slug, title, label] of featuredGames) {
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/games/' + slug + '/');
      const art = $('<div class="publisher-pick-art"></div>').appendTo(card);
      addImage(art, slug);
      card.append($('<h3>').text(title), $('<p>').text(label));
      cards.append(card);
    }
    const jumps = $('<nav class="wrap publisher-jumpbar" aria-label="Explore IRPGUniverse"><a href="#reading-routes">Reading routes</a><a href="/walkthroughs/">All walkthroughs</a><a href="#editorial-title">Gaming news</a><a href="/settings/">Game settings</a><a href="/tools/" data-resume-home>Track your progress</a></nav>');
    $('.hero').after(jumps);
    const routes = $('<section id="reading-routes" class="wrap publisher-shelf" aria-labelledby="reading-routes-title"><div class="row"><h2 id="reading-routes-title">Follow a reading route</h2></div><div class="publisher-reading-grid"></div></section>');
    for (const route of readingRoutes) {
      const card = $('<article class="card publisher-reading-card"></article>').appendTo(routes.find('.publisher-reading-grid'));
      const art = $('<div class="publisher-pick-art"></div>').appendTo(card);
      addImage(art, route.game);
      const copy = $('<div class="publisher-reading-copy"></div>').appendTo(card);
      copy.append($('<small>').text(route.name), $('<h3>').text(route.title), $('<p>').text(route.description));
      const list = $('<ol></ol>').appendTo(copy);
      for (const [label, href] of route.stops) list.append($('<li>').append($('<a>').attr('href', href).text(label)));
    }
    const dispatch = studioDispatches();
    const editorials = editorialShelf(gamingEditorial.slice(0, 4), 'Latest gaming news and explainers', 'editorial-title', false, true);
    jumps.after(editorials, dispatch, spotlightCard, shelf, routes);
    const notes = $('<section id="field-notes" class="wrap publisher-shelf"></section>');
    notes.append('<div class="row"><h2>Field notes</h2><a class="chip" href="/guides/">All field notes →</a></div>');
    const noteCards = $('<div class="publisher-shelf-grid publisher-note-grid"></div>').appendTo(notes);
    for (const article of fieldNotes.slice(0, 3)) {
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/guides/' + article.id + '/');
      const art = $('<div class="publisher-pick-art"></div>').appendTo(card);
      addImage(art, article.game);
      card.append($('<h3>').text(article.title), $('<p>').text(article.answer));
      noteCards.append(card);
    }
    routes.after(notes);
    const archive = $('<section id="restored-stories" class="wrap publisher-shelf"></section>');
    archive.append('<div class="row"><h2>From the archive</h2><a class="chip" href="/archive/">All restored stories →</a></div>');
    const restoredCards = $('<div class="publisher-shelf-grid publisher-note-grid"></div>').appendTo(archive);
    for (const slug of archiveSpotlights) {
      const post = archivePosts.find(item => item.slug === slug);
      if (!post) continue;
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/' + post.slug + '/');
      card.append($('<img class="publisher-archive-thumb" alt="" loading="lazy" decoding="async">')
        .attr('src', post.image), $('<h3>').text(post.title), $('<p>').text(post.answer));
      restoredCards.append(card);
    }
    notes.after(archive);
    $('header nav a[href="/news/"]').after('<a href="#field-notes">Field notes</a>');
    const realmGames = ['elden-ring', 'baldurs-gate-3', 'cyberpunk-2077', 'ff7-rebirth', 'ffxiv', 'stardew-valley'];
    $('#realms .realm').each((index, el) => {
      const realm = $(el);
      realm.find('.thumbs').remove();
      addImage(realm, realmGames[index]);
      realm.find('img.publisher-wordmark').remove();
    });
    $('.tabbar a').first().attr('href', '/');
    $('.tabbar a[href="#continue"]').attr('href', '/tools/').find('span').text('Progress');
    $('.site-footer a[href="/#tools"]').remove();
    $('.site-footer a').filter((_, el) => $(el).text() === 'ads.txt').attr('href', '/ads.txt');
    $('.site-footer a').filter((_, el) => $(el).text() === 'Sitemap').attr('href', '/sitemap-index.xml');
    $('.hero').nextUntil('footer').addBack().wrapAll('<main class="publisher-home"></main>');
    $('#reading-routes .publisher-backdrop, #field-notes .publisher-backdrop')
      .attr({ loading: 'eager', fetchpriority: 'low' });
  } else if (route === '/games/') {
    $('article[data-g]').each((_, el) => {
      const slug = $(el).find('h3 a').attr('href')?.split('/')[2];
      if (slug) addImage($(el).find('.cv'), slug);
    });
  } else if (route === '/news/') {
    const newsDesk = $('<section class="publisher-briefing-shelf" aria-labelledby="briefing-title"><div class="row"><h2 id="briefing-title">Patch &amp; release briefings</h2></div><div class="publisher-briefing-grid"></div></section>');
    for (const story of newsBriefings.filter(story => !story.kind)) {
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/news/briefings/' + story.id + '/');
      const art = $('<div class="publisher-pick-art"></div>').appendTo(card);
      addImage(art, story.game);
      card.append($('<h3>').text(story.title), $('<p>').text(story.answer));
      newsDesk.find('.publisher-briefing-grid').append(card);
    }
    const releases = gamingEditorial.filter(story => story.kind === 'News');
    const explainers = gamingEditorial.filter(story => story.kind === 'Explainer');
    const features = latestEditorial.filter(story => !gamingEditorial.includes(story));
    const releasesShelf = editorialShelf(releases.slice(0, 3), 'Latest gaming news', 'editorial-title', true);
    const moreReports = editorialShelf(releases.slice(3), 'More gaming reports', 'more-gaming-reports');
    const dispatches = studioDispatches();
    const explainersShelf = editorialShelf(explainers, 'PC gaming explainers', 'gaming-explainers');
    const releaseCalendar = $('.ntop').attr('id', 'release-calendar').remove();
    releasesShelf.find('.row').append('<a class="chip" href="/news/topics/">All news topics →</a>');
    $('.nhero').after(topicLinks(), releasesShelf, releaseRadar(), dispatches, moreReports, explainersShelf, newsDesk, releaseCalendar,
      editorialShelf(features, 'Science and technology', 'science-technology'));
    $('.nhero').addClass('universe-news-header');
    $('.nhero .eyebrow').remove();
    $('.nhero h1').text('Gaming News');
    $('.nhero p').text('Follow fresh releases, check what changed in your games, and get answers to the questions players are asking.');
    $('.nhero').append('<nav class="news-desk-nav" aria-label="News sections"><a href="#editorial-title">Latest news</a><a href="#dispatch-heading">Studio dispatches</a><a href="#gaming-explainers">Explainers</a><a href="#release-calendar">Release calendar</a></nav>');
    $('.ntop .lead .eyebrow').text('Launch archive');
    $('.ntop .lead #cd').removeAttr('data-d').attr({ 'data-release-time': '2026-12-11T19:00:00Z', hidden: 'hidden', 'aria-label': 'Time until the scheduled release' });
    $('.ntop .lead ul').html('<li>Scheduled for <time datetime="2026-12-11T19:00:00Z">11 December, 11 a.m. PST</time>.</li><li>Check the version in your client before using a campaign route.</li>');
    $('.ntop .lead .btn').attr('href', '/news/briefings/path-of-exile-2-1-0-before-launch/').text('Read our launch briefing');
    $('.ntop .upc .eyebrow').text('Release calendar');
    $('.ntop .upc ul').html('<li><span class="mono">11 Dec 2026</span><a href="/news/briefings/path-of-exile-2-1-0-before-launch/">Path of Exile 2 version 1.0</a></li><li><span class="mono">16 Dec 2026</span><a href="/news/briefings/genshin-impact-7-3-story-preparation/">Genshin Impact version 7.3</a></li><li><span class="mono">23 Feb 2027</span><a href="https://na.finalfantasyxiv.com/lodestone/topics/detail/8874f1c53cc82ba16ae400053034af16e65dbe3f">Final Fantasy XIV: Evercold</a></li>');
    $('#list .soon, #list .badge').remove();
    const honkai = $('#list article[data-g="Honkai: Star Rail"]');
    honkai.filter((_, el) => $(el).find('h3').text().includes('4.8')).remove();
    honkai.filter((_, el) => $(el).find('h3').text().includes('4.0')).find('.nfoot .muted')
      .replaceWith('<a href="https://www.hoyoverse.com/en-us/news/162682">HoYoverse announcement</a>');
    for (const [type, game, label, url] of releaseReferences) {
      $('#list article[data-t="' + type + '"][data-g="' + game + '"] .nfoot .muted')
        .replaceWith($('<a>').attr('href', url).text(label));
    }
    $('#list article[data-g="Elden Ring"] .what li').last().text('Check the Tarnished Edition changes when using an older guide.');
    const coverage = $('#list article[data-g="IRPGUniverse"]');
    coverage.find('h3').text('New field notes for every game hub');
    coverage.find('.ndate .mono').text('10 Dec 2026');
    coverage.find('.what ul').html('<li>Read a source-linked guide to a specific playing problem in every covered game.</li><li>New topics include Persona 3 Reload’s Monad Doors, the ESO Armory and Undertale’s Papyrus fight.</li>');
    coverage.find('.nfoot a').attr('href', '/guides/').text('Open the field notes →');
    addImage($('.ntop .lead'), 'path-of-exile-2');
    $('article').each((_, el) => {
      const slug = $(el).find('a[href^="/games/"]').first().attr('href')?.split('/')[2];
      if (slug && gameArt(slug).image) {
        $(el).prepend('<div class="publisher-news-art"></div>');
        addImage($(el).find('.publisher-news-art'), slug);
      }
    });
  } else {
    if (slug) addImage($('section').first().addClass('publisher-guide-banner'), slug, true);
  }
  return $.html();
}
