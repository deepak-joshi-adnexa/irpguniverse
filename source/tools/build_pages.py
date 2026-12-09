"""Generate boss, build and endings pages for all 30 games, plus a directory page
and a Markdown data appendix.  Run:  python tools/build_pages.py"""
import html, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from games_data import G

ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'mockup', 'games')
e = html.escape

def status(g, part):
    return ('<span class="badge">✓ Checked against sources</span>' if part in g['checked']
            else '<span class="badge warn">◐ Draft: being checked in-game</span>')

def flag(t):  # turn ⚠ into a small marker
    return e(t).replace('⚠', '<span class="warn" title="Being checked">⚠</span>')

def page(g, kind, title, body, extra_css=''):
    nav = ''.join(f'<a href="{k}.html"{" style=\"color:var(--text)\"" if k == kind else ""}>{l}</a>'
                  for k, l in (('boss', 'Bosses'), ('build', 'Builds'), ('endings', 'Endings')))
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)} · {e(g["name"])} · IRPGUniverse</title>
<link rel="stylesheet" href="../../pages.css"><link rel="stylesheet" href="../games.css"><link rel="stylesheet" href="../../polish.css"><style>{extra_css}</style></head>
<body>
<header><div class="wrap">
  <a class="logo" href="../../index.html">◈ IRPG<b>Universe</b></a>
  <nav><a href="../index.html">All games</a>{nav}</nav>
  <div class="hr"><a class="btn ai" href="../../index.html#ask" style="padding:7px 14px;font-size:14px">✦ Ask</a><button class="icon" id="theme" aria-label="Toggle theme">☾</button></div>
</div></header>
<section class="gh {g["art"]}"><div class="wrap">
  <div class="crumb"><a href="../../index.html">Home</a> › <a href="../index.html">Games</a> › {e(g["name"])} › {e(title)}</div>
  <div class="eyebrow">{e(g["genre"])} · {e(g["name"])}</div>
  <h1>{e(title)}</h1>
  <div class="row">{status(g, kind if kind != 'boss' else 'bosses')}{'<span class="chip">🔒 Online game: no cheats</span>' if g["online"] else ''}</div>
  <div class="switch">{''.join(f'<a class="{"on" if k == kind else ""}" href="{k}.html">{l}</a>' for k, l in (('boss','Bosses'),('build','Builds'),('endings','Endings')))}</div>
</div></section>
<main class="wrap">{body}</main>
<footer><div class="wrap">Guides are written and checked by people; AI helps search them. · ⚠ = still being checked in-game.</div></footer>
<script src="../../pages.js"></script>
<script>
document.querySelectorAll('[data-w]').forEach(b=>requestAnimationFrame(()=>b.style.width=b.dataset.w+'%'));
document.querySelectorAll('.lv button').forEach(b=>b.onclick=()=>{{document.querySelectorAll('.lv button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('[data-v]').forEach(r=>{{const v=JSON.parse(r.dataset.v)[+b.dataset.l];r.querySelector('b').style.width=(v/r.dataset.max*100)+'%';r.querySelector('.v').textContent=v}})}});
document.querySelectorAll('.end .rv').forEach(b=>b.onclick=()=>b.closest('.end').classList.add('open'));
document.querySelectorAll('.end input').forEach(c=>{{try{{c.checked=!!localStorage.getItem(c.dataset.k)}}catch(x){{}};c.onchange=()=>{{try{{localStorage.setItem(c.dataset.k,c.checked?'1':'')}}catch(x){{}}}}}});
</script>
</body></html>'''

def boss_page(g):
    cards = []
    for i, (n, where, weak, lvl, tips) in enumerate(g['bosses']):
        cards.append(f'''<article class="card boss" id="b{i}">
  <div class="top"><h3>{flag(n)}</h3><span class="mono muted">{flag(lvl)}</span></div>
  <p class="muted">📍 {flag(where)}</p>
  <div class="weak"><span class="lab">Weak to</span><span class="w holy">{flag(weak)}</span></div>
  <details{" open" if i == 0 else ""}><summary>How to beat it</summary><ol>{''.join(f"<li>{flag(t)}</li>" for t in tips)}</ol></details>
</article>''')
        if i == 2: cards.append('<div class="ad wide">Advertisement</div>')
    toc = ''.join(f'<a href="#b{i}">{e(b[0].replace(" ⚠",""))}</a>' for i, b in enumerate(g['bosses']))
    body = f'''<div class="cols"><div class="list">{''.join(cards)}</div>
<aside class="side"><div class="eyebrow">{len(g["bosses"])} bosses</div><div class="toc">{toc}</div>
<div class="card askbox"><b style="color:var(--arcane)">✦ Ask about a boss</b><input aria-label="Ask" placeholder="e.g. What is {e(g["bosses"][0][0].split(",")[0])} weak to?"></div><div class="ad">Advertisement</div></aside></div>'''
    return page(g, 'boss', 'Bosses', body)

def build_page(g):
    b = g['build']
    stats = ''
    if b['stats']:
        mx = max(max(v) for v in b['stats'].values())
        rows = ''.join(f'<span>{e(k)}</span><div class="bar" data-v="{list(v)}" data-max="{mx}"><b data-w="{v[0]/mx*100:.0f}"></b></div><span class="v mono">{v[0]}</span>'
                       for k, v in b['stats'].items())
        stats = f'''<div class="card panel"><div class="eyebrow">Stats</div>
<div class="lv"><button class="on" data-l="0">Early</button><button data-l="1">Mid</button><button data-l="2">End</button></div>
<div class="st">{rows}</div></div>'''
    else:
        stats = '<div class="card panel"><div class="eyebrow">Stats</div><p class="muted">This game has no stat points to plan; the build is about choices and gear below.</p></div>'
    gear = ''.join(f'<div class="card"><span class="k">{e(s)}</span><b>{flag(it)}</b><small>{flag(w)}</small></div>' for s, it, w in b['gear'])
    body = f'''<section class="bh"><h2>{flag(b["name"])}</h2><p class="muted">{e(b["style"])}</p></section>
<div class="grid2">{stats}<div><div class="eyebrow">Gear &amp; choices</div><div class="gear">{gear}</div></div></div>
<div class="ad wide" style="margin-top:36px">Advertisement</div>
<div class="pc"><div class="card"><b class="ok">✓ Strengths</b><ul>{''.join(f"<li>{flag(t)}</li>" for t in b["tips"])}</ul></div>
<div class="card"><b style="color:var(--danger)">✕ Weaknesses</b><ul>{''.join(f"<li>{flag(t)}</li>" for t in b["weak"])}</ul></div></div>'''
    return page(g, 'build', 'Builds', body)

def endings_page(g):
    single = len(g['endings']) == 1
    cards = ''.join(f'''<article class="card end"><div class="body"><h3>{flag(n)}</h3><p class="muted">{flag(h)}</p>
<label class="tick"><input type="checkbox" data-k="{g["slug"]}-end-{i}"> Seen it</label></div>
<div class="reveal"><button class="btn ghost rv">Reveal ending {i+1}</button></div></article>''' for i, (n, h) in enumerate(g['endings']))
    note = ('<p class="muted center">This game has one ending (or an ongoing story), so there is nothing to miss here.</p>' if single else
            f'<p class="muted center">{len(g["endings"])} endings. Each card is hidden until you tap it.</p>')
    return page(g, 'endings', 'Endings', f'{note}<div class="ends">{cards}</div>')

CSS = '''.gh{position:relative;padding:28px 0 40px}.gh:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent,var(--bg) 95%)}.gh .wrap{position:relative;z-index:1}
.gh h1{font-size:clamp(36px,5vw,60px);margin:4px 0 12px}.row{display:flex;gap:10px;flex-wrap:wrap}
.switch{display:inline-flex;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:4px;margin-top:20px}
.switch a{padding:7px 16px;border-radius:999px;color:var(--muted);font-size:14px}.switch a.on{background:var(--gold);color:#16130c}
main{padding:30px 24px 0}.cols{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:36px}
.list{display:flex;flex-direction:column;gap:16px}.boss{padding:22px}.boss .top{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center}
.weak{display:flex;gap:10px;align-items:center;margin-top:10px}.lab{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.boss details{margin-top:12px}.boss summary{cursor:pointer;color:var(--gold);font-weight:600}.boss ol{margin:8px 0 0 20px}
.side{position:sticky;top:84px;align-self:start;display:flex;flex-direction:column;gap:16px}
.toc a{display:block;padding:5px 0 5px 14px;border-left:2px solid var(--line);color:var(--muted);font-size:14px}.toc a:hover{color:var(--text);border-color:var(--gold)}
.askbox{padding:16px;border:1px solid color-mix(in srgb,var(--arcane) 35%,transparent)}.askbox input{width:100%;margin-top:10px;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:9px 14px;color:var(--text)}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:20px}.panel{padding:24px}
.lv{display:inline-flex;gap:4px;background:var(--s2);border-radius:999px;padding:4px;margin-bottom:18px}.lv button{border:0;background:none;color:var(--muted);padding:6px 14px;border-radius:999px;cursor:pointer}.lv button.on{background:var(--gold);color:#16130c}
.st{display:grid;grid-template-columns:110px 1fr 40px;gap:10px 14px;align-items:center;font-size:14px}.st .bar{height:10px;background:var(--s2);border-radius:9px;overflow:hidden}.st .bar b{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--gold),#f0d49a);transition:width .6s}
.gear{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gear .card{padding:16px}.gear small{display:block;color:var(--muted);font-size:13px}.k{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}
.pc{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:36px}.pc .card{padding:22px}.pc ul{margin:8px 0 0 18px}
.center{text-align:center;margin-bottom:22px}.ends{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.end{position:relative;overflow:hidden}.end .body{padding:22px;filter:blur(10px);transition:filter .3s}.end.open .body{filter:none}
.reveal{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.end.open .reveal{display:none}.tick{display:flex;gap:8px;margin-top:12px;font-size:14px;color:var(--muted)}.tick input{accent-color:var(--gold)}
.dir{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-top:24px}.dir .card{overflow:hidden}.dir .cv{height:90px}.dir .t{padding:16px}.dir .t h3{font-size:19px;margin-bottom:10px}.dir .t div{display:flex;gap:6px;flex-wrap:wrap}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.filters button{cursor:pointer}.filters .on{color:var(--text);border-color:var(--gold)}
@media(max-width:900px){.cols,.grid2,.pc,.gear{grid-template-columns:1fr}.side{position:static}.ends{grid-template-columns:1fr}}'''

def directory():
    genres = sorted({g['genre'] for g in G}, key=[x['genre'] for x in G].index)
    cards = ''.join(f'''<article class="card" data-g="{e(g["genre"])}"><div class="cv {g["art"]}"></div><div class="t"><h3>{e(g["name"])}</h3>
<div><a class="chip" href="{g["slug"]}/boss.html">🎯 {len(g["bosses"])} bosses</a><a class="chip" href="{g["slug"]}/build.html">🛡 Build</a><a class="chip" href="{g["slug"]}/endings.html">🌙 {len(g["endings"])} ending{"s" if len(g["endings"])>1 else ""}</a></div></div></article>''' for g in G)
    chips = '<button class="chip on" data-f="all">All</button>' + ''.join(f'<button class="chip" data-f="{e(x)}">{e(x)}</button>' for x in genres)
    return f'''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bosses, builds and endings for 30 games · IRPGUniverse</title><link rel="stylesheet" href="../pages.css"><link rel="stylesheet" href="games.css"><link rel="stylesheet" href="../polish.css"></head><body>
<header><div class="wrap"><a class="logo" href="../index.html">◈ IRPG<b>Universe</b></a><nav><a href="../index.html#lib">Library</a><a href="../boss.html">Sample boss</a><a href="../build.html">Sample build</a><a href="../endings.html">Sample endings</a></nav>
<div class="hr"><button class="icon" id="theme" aria-label="Toggle theme">☾</button></div></div></header>
<main class="wrap"><div class="crumb"><a href="../index.html">Home</a> › Games</div><div class="eyebrow">Guides</div><h1 style="font-size:48px">Bosses, builds &amp; endings</h1>
<p class="muted">All 30 games. Pick a game, then a guide.</p><div class="filters" id="f">{chips}</div><div class="dir" id="d">{cards}</div></main>
<footer><div class="wrap">Guides are written and checked by people; AI helps search them.</div></footer>
<script src="../pages.js"></script><script>f.onclick=ev=>{{const b=ev.target.closest('[data-f]');if(!b)return;f.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));d.querySelectorAll('article').forEach(a=>a.style.display=b.dataset.f==='all'||a.dataset.g===b.dataset.f?'':'none')}}</script></body></html>'''

def markdown():
    L = ['# Bosses, builds and endings: all 30 games', '', '> Data behind `mockup/games/`. ✅ = checked against sources; everything else is a draft to confirm in-game; ⚠ marks the least certain lines.', '']
    for g in G:
        L += [f'## {g["name"]}', '', f'**Bosses** {"✅" if "bosses" in g["checked"] else "(draft)"}', '', '| Boss | Where | Weak to | When | How to beat it |', '|---|---|---|---|---|']
        L += [f'| {n} | {w} | {k} | {l} | {" ".join(t)} |' for n, w, k, l, t in g['bosses']]
        b = g['build']
        L += ['', f'**Build: {b["name"]}** ({b["style"]})', '']
        if b['stats']:
            L += ['| Stat | Early | Mid | End |', '|---|---|---|---|'] + [f'| {k} | {v[0]} | {v[1]} | {v[2]} |' for k, v in b['stats'].items()] + ['']
        L += [f'- {s}: {i} ({w})' for s, i, w in b['gear']]
        L += [f'- Strength: {t}' for t in b['tips']] + [f'- Weakness: {t}' for t in b['weak']]
        L += ['', f'**Endings** {"✅" if "endings" in g["checked"] else "(draft)"}', ''] + [f'- **{n}:** {h}' for n, h in g['endings']]
        if g['online']: L += ['', '🔒 Online game: no cheat section.']
        L += ['']
    return '\n'.join(L)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    open(os.path.join(OUT, 'games.css'), 'w', encoding='utf-8').write(CSS)
    for g in G:
        d = os.path.join(OUT, g['slug']); os.makedirs(d, exist_ok=True)
        for name, fn in (('boss', boss_page), ('build', build_page), ('endings', endings_page)):
            open(os.path.join(d, name + '.html'), 'w', encoding='utf-8').write(fn(g))
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(directory())
    open(os.path.join(ROOT, 'IRPGUniverse-Bosses-Builds-Endings.md'), 'w', encoding='utf-8').write(markdown())
    print(len(G), 'games,', len(G) * 3, 'pages')
    # keep the full site footer on regenerated pages
    from build_legal import refooter
    print('footers updated:', refooter())
