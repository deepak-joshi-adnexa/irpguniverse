import type { NewsroomPreview } from './newsroom-preview';

const jsonOptions = (data: object) => ({
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
});

for (const checkbox of document.querySelectorAll<HTMLInputElement>('input[data-guide-progress]')) {
  const key = 'irpg-progress:' + checkbox.dataset.guideProgress;
  try { checkbox.checked = localStorage.getItem(key) === '1'; } catch { /* storage blocked */ }
  checkbox.addEventListener('change', () => {
    try {
      if (checkbox.checked) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch { /* storage blocked */ }
  });
}

const currentStage = document.querySelector<HTMLElement>('[data-current-stage]');
try {
  if (currentStage) {
    localStorage.setItem('irpg-last:' + currentStage.dataset.currentStage, location.pathname);
    const label = currentStage.querySelector('h1')?.textContent?.trim();
    if (label) localStorage.setItem('irpg-recent-stage', JSON.stringify({ href: location.pathname, label }));
  }
  const homeResume = document.querySelector<HTMLAnchorElement>('[data-resume-home]');
  if (homeResume) {
    const recent = JSON.parse(localStorage.getItem('irpg-recent-stage') ?? 'null');
    if (typeof recent?.href === 'string' && /^\/games\/[a-z0-9-]+\/stage\/\d+\/$/.test(recent.href)
      && typeof recent.label === 'string' && recent.label.trim()) {
      homeResume.href = recent.href;
      homeResume.textContent = 'Resume: ' + recent.label;
    }
  }
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-resume-guide]')) {
    const path = localStorage.getItem('irpg-last:' + link.dataset.resumeGuide);
    const route = '/games/' + link.dataset.resumeGuide + '/stage/';
    if (path?.startsWith(route) && /^[0-9]+\/$/.test(path.slice(route.length))) {
      link.href = path;
      link.textContent = 'Resume last section';
    }
  }
} catch { /* storage blocked */ }

const toolFilter = document.querySelector<HTMLElement>('[data-tool-filter]');
if (toolFilter) {
  const search = toolFilter.querySelector('input')!;
  const results = toolFilter.querySelector('[data-tool-results]')!;
  const cards = document.querySelectorAll<HTMLDetailsElement>('[data-tool-game]');
  const updateCompletion = (card: HTMLDetailsElement) => {
    const all = card.querySelectorAll('input[data-guide-progress]');
    const checked = card.querySelectorAll('input[data-guide-progress]:checked');
    const status = card.querySelector('[data-completion]');
    if (status) status.textContent = checked.length + ' of ' + all.length + ' sections complete';
  };
  for (const card of cards) {
    updateCompletion(card);
    card.addEventListener('change', () => updateCompletion(card));
  }
  toolFilter.hidden = false;
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const card of cards) {
      card.hidden = !card.dataset.toolGame?.toLowerCase().includes(query);
      if (!card.hidden) count++;
    }
    results.textContent = count ? count + (count === 1 ? ' game found' : ' games found') : 'No games match this search.';
  });
}

const bossFinder = document.querySelector<HTMLElement>('[data-boss-search]');
const bossCatalog = document.querySelector('[data-boss-catalog]');
if (bossFinder && bossCatalog) {
  const entries = JSON.parse(bossCatalog.textContent || '[]') as {
    boss: string; encounter: string; game: string; url: string;
  }[];
  const field = bossFinder.querySelector('input')!;
  const status = bossFinder.querySelector('[data-boss-status]')!;
  const results = bossFinder.querySelector('[data-boss-results]')!;
  bossFinder.hidden = false;
  field.addEventListener('input', () => {
    const query = field.value.trim().toLowerCase();
    results.replaceChildren();
    if (query.length < 2) {
      status.textContent = query ? 'Enter at least two characters.' : '';
      return;
    }
    const matches = entries.filter(entry => (entry.boss + ' ' + entry.game).toLowerCase().includes(query));
    status.textContent = matches.length ? 'Showing ' + Math.min(matches.length, 8) + ' of ' + matches.length + ' matching bosses.' : 'No bosses match this search.';
    for (const entry of matches.slice(0, 8)) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = entry.url;
      link.textContent = entry.boss + ' · ' + entry.game;
      const location = document.createElement('span');
      location.textContent = entry.encounter;
      row.append(link, location);
      results.append(row);
    }
  });
}

const publisherMenu = document.querySelector<HTMLDetailsElement>('[data-publisher-menu]');
if (publisherMenu) {
  document.addEventListener('click', event => {
    if (publisherMenu.open && event.target instanceof Node && !publisherMenu.contains(event.target)) publisherMenu.open = false;
  });
  publisherMenu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !publisherMenu.open) return;
    publisherMenu.open = false;
    publisherMenu.querySelector('summary')?.focus();
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-contact], form[data-newsletter]')) {
  const renderedAt = Date.now();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    const contact = form.hasAttribute('data-contact');
    const data = contact ? { ...fields, consent: fields.consent === 'on', renderedAt }
      : { email: fields.email, consent: fields.consent === 'on' };
    const status = form.querySelector<HTMLElement>('[role=status]');
    if (!status) return;
    status.textContent = 'Sending…';
    try {
      const response = await fetch(contact ? '/api/contact' : '/api/newsletter', jsonOptions(data));
      const result = await response.json();
      status.textContent = !response.ok ? result.error : contact ? 'Message received.' : 'Check your inbox to confirm your subscription.';
      if (contact && response.ok && result.delivered === false) {
        status.textContent = 'Message saved. For a direct reply, email ';
        const link = document.createElement('a');
        link.href = 'mailto:support@adnexatech.in';
        link.textContent = 'support@adnexatech.in';
        status.append(link, ' and include reference ' + result.reference + '.');
      }
      if (response.ok) form.reset();
    } catch { status.textContent = 'The service is temporarily unavailable.'; }
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-ask]')) {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const status = form.querySelector<HTMLElement>('[role=status]');
    if (!status) return;
    status.textContent = '';
    const question = String(new FormData(form).get('question') || '');
    try {
      const response = await fetch('/api/ask', jsonOptions({
        question, game: form.dataset.game, stage: form.dataset.stage === undefined ? undefined : Number(form.dataset.stage),
      }));
      if (!response.ok || !response.body) {
        status.textContent = 'The Codex is temporarily unavailable.';
        return;
      }
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() || '';
        for (const chunk of chunks) {
          const [type, data] = chunk.split('\n');
          if (!data?.startsWith('data: ')) continue;
          const value = JSON.parse(data.slice(6));
          if (type === 'event: text') status.append(document.createTextNode(String(value)));
          if (type === 'event: fallback') status.textContent = String(value);
          if (type === 'event: citations' && Array.isArray(value)) {
            const list = document.createElement('ul');
            for (const item of value) {
              if (typeof item.url !== 'string' || !item.url.startsWith('/') || item.url.startsWith('//')) continue;
              const link = document.createElement('a');
              link.href = item.url;
              link.textContent = item.title;
              const row = document.createElement('li');
              row.append(link);
              list.append(row);
            }
            if (list.childElementCount) status.append(list);
          }
        }
      }
    } catch { status.textContent = 'The Codex is temporarily unavailable.'; }
  });
}

const dialog = document.createElement('dialog');
dialog.className = 'consent-dialog';
dialog.setAttribute('aria-labelledby', 'cookie-settings-title');
dialog.innerHTML = '<form method="dialog"><h2 id="cookie-settings-title">Cookie settings</h2><p>Essential storage is always on. You can choose whether to allow analytics. Advertising is disabled.</p><label><input name="analytics" type="checkbox"> Analytics</label><label><input name="ads" type="checkbox" disabled> Advertising</label><div><button value="reject">Reject optional</button> <button value="save">Save choices</button> <button value="accept">Accept all</button></div></form>';
document.body.append(dialog);
const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
const consentForm = dialog.querySelector('form')!;
const boxes = [...dialog.querySelectorAll<HTMLInputElement>('input')];
let saved: { analytics: boolean; ads: boolean } | undefined;
try { saved = JSON.parse(localStorage.getItem('irpg-consent') || 'null') || undefined; } catch { /* storage blocked */ }
let activeAnalytics = false;
const tracking = window as Window & { dataLayer?: unknown[] };
tracking.dataLayer ??= [];
function tagCommand(...args: unknown[]) {
  tracking.dataLayer?.push(args);
}
tagCommand('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
function loadScript(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}
function applyConsent(analyticsAllowed: boolean) {
  const analytics = analyticsAllowed && !gpc;
  const ga = document.body.dataset.ga;
  tagCommand('consent', 'update', { analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  if (analytics && !activeAnalytics && ga && /^G-[A-Z0-9]+$/.test(ga)) {
    activeAnalytics = true;
    tagCommand('js', new Date());
    tagCommand('config', ga);
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + ga);
  }
}
if (saved) applyConsent(saved.analytics);
const settings = [...document.querySelectorAll<HTMLElement>('[data-cookie-settings]')];
for (const button of settings) button.addEventListener('click', event => {
  event.preventDefault();
  boxes[0].checked = Boolean(saved?.analytics) && !gpc;
  boxes[0].disabled = gpc;
  if (dialog.open) dialog.close();
  dialog.showModal();
});
if (!saved && !gpc) dialog.show();
consentForm.addEventListener('submit', event => {
  const value = (event.submitter as HTMLButtonElement | null)?.value;
  const next = { analytics: !gpc && (value === 'accept' || (value === 'save' && boxes[0].checked)), ads: false };
  try { localStorage.setItem('irpg-consent', JSON.stringify(next)); } catch { /* storage blocked */ }
  saved = next;
  if (activeAnalytics && !next.analytics) location.reload();
  else applyConsent(next.analytics);
});

const filterGroup = document.querySelector('#filters');
const searchInput = document.querySelector<HTMLInputElement>('#hs input');
if (searchInput) {
  const searchForm = searchInput.form;
  const askForm = document.querySelector<HTMLFormElement>('#askf');
  const askInput = askForm?.querySelector<HTMLInputElement>('input[name="question"]');
  if (searchForm && askForm && askInput) {
    const modes = [...document.querySelectorAll<HTMLButtonElement>('.mode button[data-m]')];
    for (const mode of modes) mode.addEventListener('click', () => {
      searchForm.dataset.m = mode.dataset.m;
      for (const button of modes) {
        button.classList.toggle('on', button === mode);
        button.setAttribute('aria-pressed', String(button === mode));
      }
      searchInput.focus();
    });
    searchForm.addEventListener('submit', event => {
      if (searchForm.dataset.m !== 'ask') return;
      event.preventDefault();
      askInput.value = searchInput.value.trim().slice(0, 500);
      askInput.focus();
      askForm.requestSubmit();
    });
  }
  document.querySelector('[data-focus-search]')?.addEventListener('click', () => searchInput.focus());
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      searchInput.focus();
    }
  });
}
const groupByGenre: Record<string, string> = {
  Soulslike:'soul', CRPG:'crpg', 'Action RPG':'arpg', JRPG:'jrpg', MMO:'mmo',
  Tactics:'cozy', Sim:'cozy', Roguelike:'arpg',
};
if (filterGroup) {
  const buttons = [...filterGroup.querySelectorAll<HTMLButtonElement>('button[data-f]')];
  const cards = [...document.querySelectorAll<HTMLElement>('#grid [data-genre]')];
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.classList.contains('on')));
    button.addEventListener('click', () => {
      for (const option of buttons) {
        option.classList.toggle('on', option === button);
        option.setAttribute('aria-pressed', String(option === button));
      }
      for (const card of cards) {
        const genre = card.dataset.genre || '';
        const group = Object.keys(groupByGenre).find(key => genre.toLowerCase().includes(key.toLowerCase()));
        card.hidden = button.dataset.f !== 'all' && (!group || groupByGenre[group] !== button.dataset.f);
      }
    });
  }
}
const releaseCountdown = document.querySelector<HTMLElement>('[data-release-time]');
if (releaseCountdown) {
  const releaseTime = Date.parse(releaseCountdown.dataset.releaseTime ?? '');
  const update = () => {
    const remaining = releaseTime - Date.now();
    releaseCountdown.hidden = !(remaining > 0);
    if (releaseCountdown.hidden) return;
    const values = [Math.floor(remaining / 86400000), Math.floor(remaining / 3600000) % 24, Math.floor(remaining / 60000) % 60];
    releaseCountdown.querySelectorAll('div').forEach((item, index) => {
      if (item.firstChild?.nodeType === Node.TEXT_NODE) item.firstChild.nodeValue = String(values[index]);
    });
  };
  update();
  if (!releaseCountdown.hidden) window.setInterval(update, 30000);
}
if (!document.querySelector('script[src="/pages.js"]')) {
  document.getElementById('theme')?.addEventListener('click', () => {
    const element = document.documentElement;
    element.dataset.theme = element.dataset.theme === 'light' ? '' : 'light';
  });
}
const newsroom = document.querySelector<HTMLElement>('[data-newsroom]');
if (newsroom) {
  const refreshNewsroom = async () => {
    try {
      const response = await fetch('/api/newsroom/');
      if (!response.ok) return;
      const stories = await response.json() as NewsroomPreview[];
      const cards = document.createDocumentFragment();
      for (const story of stories) {
        if (!/^\/news\/dispatch\/\d+\/$/.test(story.href) || !/^\/game-art\/[a-z0-9-]+\.webp$/.test(story.image)) continue;
        const card = document.createElement('a');
        card.className = 'card publisher-dispatch-card';
        card.href = story.href;
        const image = document.createElement('img');
        image.className = 'publisher-dispatch-image';
        image.alt = '';
        image.loading = 'lazy';
        image.decoding = 'async';
        image.src = story.image;
        const copy = document.createElement('div');
        copy.className = 'publisher-dispatch-copy';
        const title = document.createElement('h3');
        title.textContent = story.title;
        const details = document.createElement('small');
        const published = document.createElement('time');
        published.dateTime = story.published;
        published.textContent = story.published.slice(0, 10);
        details.append(story.game + ' · ' + story.kind + ' · ', published);
        const summary = document.createElement('p');
        summary.textContent = story.summary;
        const action = document.createElement('span');
        action.textContent = 'Read the dispatch →';
        action.setAttribute('aria-hidden', 'true');
        copy.append(details, title, summary, action);
        card.append(image, copy);
        cards.append(card);
      }
      const seen = [...newsroom.querySelectorAll('a')];
      const next = [...cards.querySelectorAll('a')];
      if (next.length && (next.length !== seen.length
        || next.some((card, index) => card.href !== seen[index].href || card.textContent !== seen[index].textContent))) {
        newsroom.replaceChildren(cards);
      }
    } catch { /* Keep the published edition visible. */ }
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      void refreshNewsroom();
    }, { rootMargin: '400px' });
    observer.observe(newsroom);
  } else {
    void refreshNewsroom();
  }
}
