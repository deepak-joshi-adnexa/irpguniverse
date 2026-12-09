import { load } from 'cheerio';
import { gameArt } from './game-art';
import fieldNotes from '../content/field-notes.json';
import archivePosts from '../content/wordpress-posts.json';
import publisherMenu from '../components/publisher-menu.html?raw';

const archiveSpotlights = ['ai-innovations-unveiled-what-you-should-know-about-the-latest-tech', 'extreme-weather-surge-what-you-need-to-know-about-climate-change', 'global-economic-shifts-what-current-trends-mean-for-the-future'];
const dispatchSection = '<section class="wrap publisher-shelf" aria-labelledby="dispatch-heading"><div class="row"><h2 id="dispatch-heading">Studio dispatches</h2><a class="chip" href="/news/dispatch/">All dispatches →</a></div><div class="publisher-shelf-grid publisher-note-grid" data-newsroom></div></section>';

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

  if (route === '/') {
    $('.stats, .scrollcue, .ticker, #continue, #tools, #reads, #news, .social, .hero .art').remove();
    $('nav a[href="#tools"], nav a[href="#reads"], a[href="#continue"]').remove();
    $('.hero .eyebrow').text('The RPG guide library');
    $('.hero h1').html('Find your next <em>quest.</em>');
    $('.hero .sub').text('Find the route, learn the fight, or try a new build. Explore walkthroughs, boss strategies, and endings for 30 RPGs.');
    $('.hero .nowcard .badge').remove();
    $('.hero .nowcard small').text('Featured guide');
    $('.hero .nowcard p').text('Walkthroughs, boss strategies and endings');
    $('#feat .badge').text('Walkthrough in review');
    $('.trust').closest('section').find('.row').first().replaceWith(
      '<div class="row"><h2>From the editors</h2><a class="chip" href="/legal/how-we-verify/">How we review guides →</a></div>',
    );
    $('.trust').remove();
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
    addImage($('.feat > .img'), 'elden-ring');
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
    $('.hero').after(shelf);
    $('#lib').insertAfter(shelf);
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
    shelf.after(notes);
    shelf.after(dispatchSection);
    const archive = $('<section id="restored-stories" class="wrap publisher-shelf"></section>');
    archive.append('<div class="row"><h2>From the archive</h2><a class="chip" href="/archive/">All restored stories →</a></div>');
    const restoredCards = $('<div class="publisher-shelf-grid publisher-note-grid"></div>').appendTo(archive);
    for (const slug of archiveSpotlights) {
      const post = archivePosts.find(item => item.slug === slug);
      if (!post) continue;
      const card = $('<a class="card publisher-pick"></a>').attr('href', '/' + post.slug + '/');
      card.append($('<img class="publisher-archive-thumb" alt="" loading="lazy" decoding="async">')
        .attr('src', post.image), $('<h3>').text(post.title));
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
    $('.site-footer a[href="/#tools"]').remove();
    $('.site-footer a').filter((_, el) => $(el).text() === 'ads.txt').attr('href', '/ads.txt');
    $('.site-footer a').filter((_, el) => $(el).text() === 'Sitemap').attr('href', '/sitemap-index.xml');
    $('.hero').nextUntil('footer').addBack().wrapAll('<main class="publisher-home"></main>');
  } else if (route === '/games/') {
    $('article[data-g]').each((_, el) => {
      const slug = $(el).find('h3 a').attr('href')?.split('/')[2];
      if (slug) addImage($(el).find('.cv'), slug);
    });
  } else if (route === '/news/') {
    $('.nhero').after(dispatchSection);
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
