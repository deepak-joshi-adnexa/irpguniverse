import { load } from 'cheerio';
import { gameArt } from './game-art';
import fieldNotes from '../content/field-notes.json';
import newsBriefings from '../content/news-briefings.json';
import archivePosts from '../content/wordpress-posts.json';
import newsroomSeed from '../content/newsroom-seed.json';
import { newsroomIndex } from '../../scripts/newsroom-store.mjs';
import { previewStory } from './newsroom-preview';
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
  const editorialShelf = (limit: number, home = false) => {
    const section = $('<section class="publisher-briefing-shelf" aria-labelledby="editorial-title"><div class="row"><h2 id="editorial-title">Latest news and explainers</h2></div><div class="publisher-briefing-grid"></div></section>');
    if (home) section.addClass('wrap publisher-shelf').find('.row')
      .append('<a class="chip" href="/news/">Open the news desk →</a>');
    const list = section.find('.publisher-briefing-grid');
    for (const story of latestEditorial.slice(0, limit)) {
      if (!story.image) continue;
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/news/briefings/' + story.id + '/').appendTo(list);
      card.append(
        $('<img class="publisher-editorial-thumb" width="1200" height="630" loading="lazy" decoding="async">')
          .attr({ src: story.image.src, alt: story.image.alt }),
        $('<p class="publisher-editorial-meta"></p>').text(story.kind + ' · ')
          .append($('<time>').attr('datetime', story.publishedAt!).text(story.date)),
        $('<h3>').text(story.title),
        $('<p>').text(story.answer),
      );
    }
    return section;
  };

  if (route === '/') {
    $('.stats, .scrollcue, .ticker, #continue, #tools, #reads, #news, #feat, .social, .hero .art').remove();
    $('section.rv').removeClass('rv').removeAttr('style');
    $('nav a[href="#tools"], nav a[href="#reads"]').remove();
    $('.hero .eyebrow').text('The RPG guide library');
    $('.hero h1').html('Find your next <em>quest.</em>');
    $('.hero .sub').text('Find a route through the area you’re in, learn a boss’s openings, or put together your next build. Pick up your walkthrough whenever you return.');
    $('.hero .nowcard .badge').remove();
    $('.hero .nowcard small').text('Featured guide');
    $('.hero .nowcard p').text('Walkthroughs, boss strategies and endings');
    $('.trust').closest('section').remove();
    $('.hero .trend').html('<span class="muted">Start here</span><a class="chip" href="/guides/elden-ring-first-hour/">First hour in Limgrave</a><a class="chip" href="/guides/persona-5-royal-palace-calendar/">Palace planning</a><a class="chip" href="/guides/clair-obscur-expedition-33-pictos-and-luminas/">Pictos and Luminas</a>');
    $('#ask h2').text('Looking for a specific answer?');
    $('#ask .lead').text('Ask about a quest, a fight, or a system. Open the matching guide section to read the full route.');
    $('#ask .chat .msg, #ask > .wrap > p').remove();
    $('#ask .eyebrow').text('Ask the Codex');
    $('.hero .nowcard a').first().attr('href', '/games/elden-ring/');
    $('.hero .nowcard a').last().attr('href', '/games/elden-ring/boss/');
    $('header .mega span').each((_, el) => {
      const placeholder = $(el);
      if (!placeholder.find('span').length) placeholder.remove();
    });
    $('.hero').append($('<div>').addClass('publisher-hero-field').attr('aria-hidden', 'true'));
    addImage($('.publisher-hero-field'), 'elden-ring', true);
    $('.publisher-hero-field .publisher-wordmark').remove();
    $('.publisher-hero-field .publisher-backdrop').attr('decoding', 'sync').wrap('<picture></picture>')
      .before('<source media="(max-width: 640px)" srcset="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">');
    addImage($('.ncart'), 'elden-ring');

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
    const jumps = $('<nav class="wrap publisher-jumpbar" aria-label="Explore IRPGUniverse"><a href="#reading-routes">Reading routes</a><a href="/walkthroughs/">All walkthroughs</a><a href="#dispatch-heading">Gaming news</a><a href="/tools/" data-resume-home>Track your progress</a></nav>');
    $('.hero').after(jumps);
    jumps.after(shelf);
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
    shelf.after(editorialShelf(4, true), dispatch);
    jumps.find('a[href="#dispatch-heading"]').attr('href', '#editorial-title');
    dispatch.after(routes);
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
    $('#ask').after(archive);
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
    $('.nhero').after(editorialShelf(latestEditorial.length), newsDesk);
    newsDesk.after(studioDispatches());
    $('.ntop .lead ul').html('<li>Grinding Gear Games has announced two new campaign acts.</li><li>Check the version in your client before using a campaign route.</li>');
    $('.ntop .lead .btn').attr('href', '/news/briefings/path-of-exile-2-1-0-before-launch/').text('Read our launch briefing');
    $('.ntop .upc .eyebrow').text('Two releases to watch');
    $('.ntop .upc ul').html('<li><span class="mono">11 Dec 2026</span><a href="/news/briefings/path-of-exile-2-1-0-before-launch/">Path of Exile 2 version 1.0</a></li><li><span class="mono">16 Dec 2026</span><a href="/news/briefings/genshin-impact-7-3-story-preparation/">Genshin Impact version 7.3</a></li>');
    $('#list article[data-g="IRPGUniverse"] h3').text('Walkthrough coverage expanded');
    $('#list article[data-g="IRPGUniverse"] .badge').remove();
    $('#list article[data-g="IRPGUniverse"] .what ul').html('<li>All 30 game hubs have chapter routes.</li><li>Newly sourced sections have linked references. Draft notes are marked on their pages.</li>');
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
