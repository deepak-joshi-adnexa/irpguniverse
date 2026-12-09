"""Build mockup/news.html: patches, DLC, seasons and guide updates for the 30 games.
Run:  python tools/build_news.py   (dates come from the fact-checked codex)."""
import html, os, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from site_chrome import nav, footer

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
e = html.escape

# (date ISO, game, slug, type, headline, [what it means for you], source label, checked)
NEWS = [
 ('2027-02-23', 'Final Fantasy XIV', 'ffxiv', 'Expansion', 'Evercold (8.0) expansion launches',
  ['New story after Dawntrail.', 'Finish the 7.x patch quests before launch.', 'Job guides get re-checked at launch.'], 'Square Enix', True),
 ('2026-12-22', 'Honkai: Star Rail', 'honkai-star-rail', 'Version', 'Version 4.8 goes live',
  ['New story chapter and banners.', 'Endgame modes reset with the new cycle.'], 'HoYoverse', True),
 ('2026-12-16', 'Genshin Impact', 'genshin-impact', 'Version', 'Version 7.3 arrives',
  ['New events and banners.', 'Check team guides after the update.'], 'HoYoverse', True),
 ('2026-12-11', 'Path of Exile 2', 'path-of-exile-2', 'Launch', 'Version 1.0 launches with Acts 5 and 6',
  ['The campaign is complete: Oriath, 24 new areas, 18 bosses.', 'Interludes are removed.', 'Our walkthrough is rewritten for 1.0.'], 'Grinding Gear Games', True),
 ('2026-12-09', 'IRPGUniverse', '', 'Guide update', 'All 30 walkthroughs fact-checked',
  ['208 open checks cut to 139.', 'Fixes to Lies of P, Dark Souls III and Persona 3 Reload guides.'], 'IRPGUniverse', True),
 ('2026-08-28', 'Elden Ring', 'elden-ring', 'Port', 'Tarnished Edition launches on Switch 2',
  ['Base game plus Shadow of the Erdtree.', 'Our settings guide covers Switch 2.'], 'Bandai Namco', True),
 ('2026-04-28', 'Diablo IV', 'diablo-iv', 'Expansion', 'Lord of Hatred expansion released',
  ['Mephisto campaign.', 'New classes: Paladin and Warlock.'], 'Blizzard', True),
 ('2026-04-14', 'Hades II', 'hades-ii', 'Port', 'Hades II arrives on PS5 and Xbox',
  ['Same content as PC and Switch.', 'Our biome guide applies to every platform.'], 'Supergiant Games', True),
 ('2026-04-02', 'The Elder Scrolls Online', 'elder-scrolls-online', 'Season', 'ESO moves to seasons',
  ['Season Zero: Dawn and Dusk.', 'Story content now arrives through the year.'], 'ZeniMax Online', True),
 ('2026-02-13', 'Honkai: Star Rail', 'honkai-star-rail', 'Version', '4.0 "No Aha at Full Moon" opens Planarcadia',
  ['New world: Planarcadia.', 'A collectible card game mode arrives.'], 'HoYoverse', True),
 ('2025-12-04', 'Elden Ring Nightreign', 'elden-ring-nightreign', 'DLC', 'The Forsaken Hollows DLC released',
  ['New Nightfarers: Scholar and Undertaker.', 'New Nightlords: the Balancers and the Dreglord.', '8 new Night Bosses, including Knight Artorias.'], 'Bandai Namco', True),
]
TYPES = ['All', 'Launch', 'Expansion', 'DLC', 'Version', 'Season', 'Port', 'Guide update']
TODAY = '2026-12-09'

def fmt(d):
    import datetime
    return datetime.date.fromisoformat(d).strftime('%-d %b %Y') if os.name != 'nt' else datetime.date.fromisoformat(d).strftime('%#d %b %Y')

def card(n, featured=False):
    d, game, slug, typ, head, pts, src, ok = n
    up = d > TODAY
    link = f'games/{slug}/boss.html' if slug else 'index.html'
    return f'''<article class="card nitem{' feat' if featured else ''}" data-t="{e(typ)}" data-g="{e(game)}">
  <div class="ndate"><span class="mono">{fmt(d)}</span>{'<span class="soon">Upcoming</span>' if up else ''}</div>
  <div class="nbody">
    <div class="ntags"><span class="tag">{e(game)}</span><span class="tag t">{e(typ)}</span>{'<span class="badge">Checked</span>' if ok else ''}</div>
    <h3>{e(head)}</h3>
    <div class="what"><b>What it means for you</b><ul>{''.join(f"<li>{e(p)}</li>" for p in pts)}</ul></div>
    <div class="nfoot"><span class="muted">Source: {e(src)}</span><a href="{link}">{'Open guides' if slug else 'See the site'} →</a></div>
  </div>
</article>'''

def build():
    upcoming = sorted([n for n in NEWS if n[0] > TODAY])
    nxt = upcoming[0] if upcoming else None
    games = sorted({n[1] for n in NEWS})
    chips = ''.join(f'<button class="chip{" on" if t=="All" else ""}" data-f="{e(t)}">{e(t)}</button>' for t in TYPES)
    opts = '<option value="">All games</option>' + ''.join(f'<option>{e(g)}</option>' for g in games)
    up_rows = ''.join(f'<li><span class="mono">{fmt(n[0])}</span><span>{e(n[1])}: {e(n[4])}</span></li>' for n in upcoming)
    items = ''.join(card(n) for n in sorted(NEWS, reverse=True) if n is not nxt)
    page = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>RPG news: patches, DLC and seasons · IRPGUniverse</title>
<meta name="description" content="Dated news for 30 RPGs: patches, expansions, seasons and what each change means for your game.">
<link rel="stylesheet" href="pages.css"><link rel="stylesheet" href="polish.css">
<style>
.nhero{{padding:52px 0 26px}}.nhero h1{{font-size:clamp(40px,6vw,70px);margin:6px 0 10px}}
.ntop{{display:grid;grid-template-columns:1.4fr 1fr;gap:22px;margin-top:10px}}
.lead{{padding:30px;display:flex;flex-direction:column;gap:12px;position:relative;overflow:hidden}}
.lead h2{{font-size:32px}}.lead .cd{{display:flex;gap:14px;margin:6px 0}}.lead .cd div{{font:600 34px "JetBrains Mono",monospace}}.lead .cd small{{display:block;font:12px Inter;color:var(--muted)}}
.upc{{padding:24px}}.upc ul{{list-style:none;padding:0;display:flex;flex-direction:column;gap:12px;margin-top:10px}}.upc li{{display:grid;grid-template-columns:100px 1fr;gap:12px;font-size:14px}}.upc .mono{{color:var(--gold)}}
.bar{{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:40px 0 18px;position:sticky;top:64px;z-index:5;padding:12px 0;background:color-mix(in srgb,var(--bg) 85%,transparent);backdrop-filter:blur(10px)}}
.bar select{{background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:7px 14px;color:var(--text);font:14px Inter}}
.chip{{cursor:pointer}}.chip.on{{color:var(--text);border-color:var(--gold)}}
.feed{{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:32px}}
.list{{display:flex;flex-direction:column;gap:16px;position:relative}}
.nitem{{display:grid;grid-template-columns:130px 1fr;gap:20px;padding:22px}}
.ndate{{display:flex;flex-direction:column;gap:8px}}.ndate .mono{{color:var(--gold)}}
.soon{{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--arcane);border:1px solid color-mix(in srgb,var(--arcane) 40%,transparent);border-radius:999px;padding:2px 8px;width:max-content}}
.ntags{{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}}.tag{{font-size:12px;color:var(--muted);border:1px solid var(--line);padding:2px 9px;border-radius:999px}}.tag.t{{color:var(--gold)}}
.nitem h3{{font-size:22px;margin-bottom:10px}}
.what{{background:var(--s2);border-radius:12px;padding:12px 16px;font-size:14px}}.what ul{{margin:6px 0 0 18px}}
.nfoot{{display:flex;justify-content:space-between;margin-top:12px;font-size:13px}}.nfoot a{{color:var(--gold)}}
.side{{position:sticky;top:130px;align-self:start;display:flex;flex-direction:column;gap:16px}}
.sub{{padding:20px}}.sub input{{width:100%;margin:10px 0;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:9px 14px;color:var(--text)}}
.empty{{display:none;padding:30px;text-align:center}}
@media(max-width:900px){{.ntop,.feed{{grid-template-columns:1fr}}.nitem{{grid-template-columns:1fr}}.side{{position:static}}}}
</style></head>
<body>
{nav('', 'news')}
<main class="wrap">
  <div class="crumb"><a href="index.html">Home</a> › News</div>
  <section class="nhero"><div class="eyebrow">News</div><h1>What's new in your games</h1>
    <p class="muted" style="max-width:620px;font-size:18px">Patches, expansions and seasons for our 30 games. Every item says what it means for you, and links to the guides it changes.</p></section>
  <div class="ntop">
    {f"""<div class="card lead feat"><div class="eyebrow">Next big date</div><h2>{e(nxt[1])}: {e(nxt[4])}</h2>
      <div class="cd" id="cd" data-d="{nxt[0]}"><div>0<small>days</small></div><div>0<small>hrs</small></div><div>0<small>min</small></div></div>
      <ul style="margin-left:18px;color:var(--muted)">{''.join(f"<li>{e(p)}</li>" for p in nxt[5])}</ul>
      <div><a class="btn" href="games/{nxt[2]}/boss.html">Get ready</a></div></div>""" if nxt else ''}
    <div class="card upc"><div class="eyebrow">Coming up</div><ul>{up_rows}</ul></div>
  </div>
  <div class="bar" role="toolbar" aria-label="Filter news">{chips}<select id="g" aria-label="Filter by game">{opts}</select></div>
  <div class="feed">
    <div class="list" id="list">{items}<div class="card empty" id="empty">No news for this filter yet.</div></div>
    <aside class="side">
      <div class="card sub"><b>One email a week</b><p class="muted" style="font-size:14px">Patches and new guides for your games.</p>
        <form onsubmit="event.preventDefault();this.innerHTML='<b class=ok>✓ Subscribed.</b>'"><input type="email" required placeholder="Your email" aria-label="Email"><button class="btn">Subscribe</button></form></div>
      <div class="card askbox" style="padding:18px"><b style="color:var(--arcane)">✦ Ask about a patch</b><p class="muted" style="font-size:14px;margin-top:6px">"Does PoE2 1.0 change my build?"</p></div>
      <div class="ad">Advertisement</div>
    </aside>
  </div>
</main>
{footer('')}
<script src="pages.js"></script>
<script>
const cd=document.getElementById('cd');
function tick(){{if(!cd)return;const ms=Math.max(0,new Date(cd.dataset.d+'T00:00:00')-new Date());const v=[ms/864e5|0,ms/36e5%24|0,ms/6e4%60|0];cd.querySelectorAll('div').forEach((d,i)=>d.firstChild.nodeValue=v[i])}}tick();setInterval(tick,30000);
let ft='All';const sel=document.getElementById('g');
function apply(){{let n=0;document.querySelectorAll('#list .nitem').forEach(a=>{{const ok=(ft==='All'||a.dataset.t===ft)&&(!sel.value||a.dataset.g===sel.value);a.style.display=ok?'':'none';if(ok)n++}});document.getElementById('empty').style.display=n?'none':'block'}}
document.querySelectorAll('.bar .chip').forEach(b=>b.onclick=()=>{{ft=b.dataset.f;document.querySelectorAll('.bar .chip').forEach(x=>x.classList.toggle('on',x===b));apply()}});
sel.onchange=apply;
</script>
</body></html>'''
    open(os.path.join(ROOT, 'mockup', 'news.html'), 'w', encoding='utf-8').write(page)
    md = ['# IRPGUniverse news', '', '> Data behind `mockup/news.html`. Dates come from the fact-checked codex.', '', '| Date | Game | Type | Headline | What it means | Source |', '|---|---|---|---|---|---|']
    md += [f'| {n[0]} | {n[1]} | {n[3]} | {n[4]} | {" ".join(n[5])} | {n[6]} |' for n in sorted(NEWS, reverse=True)]
    open(os.path.join(ROOT, 'IRPGUniverse-News.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
    print('news items:', len(NEWS))

if __name__ == '__main__':
    build()
