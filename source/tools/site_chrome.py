"""Shared navbar and footer for every IRPGUniverse page.
`p` is the relative prefix from the page to the mockup root ('' , '../', '../../')."""

GENRES = ['Soulslike', 'CRPG', 'Action RPG', 'JRPG', 'MMO & Live', 'Tactics & Cozy']

def nav(p, active=''):
    def a(href, label, key):
        on = ' aria-current="page" style="color:var(--text)"' if key == active else ''
        return f'<a href="{p}{href}"{on}>{label}</a>'
    return f'''<header class="site"><div class="wrap">
  <a class="logo" href="{p}index.html" aria-label="IRPGUniverse home"><span class="mark">◈</span>IRPG<b>Universe</b></a>
  <nav class="snav" aria-label="Main">
    {a('games/index.html','Games','games')}
    {a('stage.html','Walkthroughs','walk')}
    {a('games/index.html','Bosses','boss')}
    {a('games/index.html','Builds','build')}
    {a('index.html#tools','Tools','tools')}
    {a('news.html','News','news')}
  </nav>
  <div class="hr">
    <a class="btn ai" href="{p}index.html#ask" style="padding:7px 14px;font-size:14px">✦ Ask</a>
    <button class="icon" id="theme" aria-label="Toggle light or dark theme">☾</button>
  </div>
</div></header>'''

def footer(p):
    L = lambda s: f'{p}legal/{s}.html'
    genre_links = ''.join(f'<a href="{p}games/index.html">{g.replace("&","&amp;")}</a>' for g in GENRES)
    return f'''<footer class="site-footer"><div class="wrap">
  <div class="fgrid">
    <div class="fbrand">
      <a class="logo" href="{p}index.html"><span class="mark">◈</span>IRPG<b>Universe</b></a>
      <p>Clear, checked guides for 30 of the best RPGs. Your RPG comfort space.</p>
      <form class="fnews" onsubmit="event.preventDefault();this.innerHTML='<b class=ok>✓ Subscribed. See you Friday.</b>'">
        <input type="email" required placeholder="Your email" aria-label="Email for the weekly newsletter"><button class="btn">Join</button>
      </form>
      <div class="social"><a aria-label="X">𝕏</a><a aria-label="YouTube">▶</a><a aria-label="Discord">◎</a><a aria-label="Reddit">●</a></div>
    </div>
    <div><h4>Games</h4>{genre_links}<a href="{p}games/index.html">All 30 games</a></div>
    <div><h4>Guides</h4><a href="{p}stage.html">Walkthroughs</a><a href="{p}games/index.html">Bosses</a><a href="{p}games/index.html">Builds</a><a href="{p}games/index.html">Endings</a><a href="{p}index.html#tools">Missables</a><a href="{p}news.html">News</a></div>
    <div><h4>Company</h4><a href="{L('about')}">About</a><a href="{L('how-we-verify')}">How we verify</a><a href="{L('editorial-policy')}">Editorial policy</a><a href="{L('contact')}">Contact</a><a href="{L('advertise')}">Advertise</a></div>
    <div><h4>Legal</h4><a href="{L('privacy')}">Privacy policy</a><a href="{L('terms')}">Terms of use</a><a href="{L('cookies')}">Cookie policy</a><a href="{L('disclaimer')}">Disclaimer</a><a href="{L('copyright')}">Copyright &amp; takedown</a><a href="{L('accessibility')}">Accessibility</a></div>
  </div>
  <div class="fbar">
    <span>© 2026 AdNexa Tech</span><a href="mailto:support@adnexatech.in">support@adnexatech.in</a><a href="tel:+917409932257">+91 74099 32257</a>
    <button class="linkbtn" onclick="document.getElementById('ck').classList.add('on')">Cookie settings</button>
    <a href="#">ads.txt</a><a href="#">Sitemap</a>
    <span class="fnote">Guides are written and checked by people; AI helps search them. Not affiliated with any game publisher.</span>
  </div>
</div>
<div class="ck" id="ck" role="dialog" aria-label="Cookie settings">
  <b>Cookie settings</b>
  <label><input type="checkbox" checked disabled> Essential (always on)</label>
  <label><input type="checkbox" data-c="analytics"> Analytics</label>
  <label><input type="checkbox" data-c="ads"> Advertising</label>
  <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" onclick="document.getElementById('ck').classList.remove('on')">Save</button><a class="btn ghost" href="{L('cookies')}">Learn more</a></div>
</div>
</footer>
<style>
.ok{{color:var(--ok)}}.logo .mark{{color:var(--gold);margin-right:6px}}
.site-footer{{border-top:1px solid var(--line);margin-top:90px;padding:56px 0 28px;color:var(--muted);font-size:14px;position:relative}}
.fgrid{{display:grid;grid-template-columns:1.6fr repeat(4,1fr);gap:32px}}
.fgrid h4{{font:600 12px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin-bottom:12px}}
.fgrid div>a{{display:block;padding:4px 0;color:var(--muted)}}.fgrid div>a:hover{{color:var(--text)}}
.fbrand p{{margin:12px 0 16px;max-width:300px}}
.fnews{{display:flex;gap:8px;max-width:320px}}.fnews input{{flex:1;min-width:0;background:var(--bg);border:1px solid var(--line);border-radius:999px;padding:9px 14px;color:var(--text);font:14px Inter,sans-serif}}
.social{{display:flex;gap:8px;margin-top:16px}}.social a{{width:34px;height:34px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;color:var(--muted);cursor:pointer}}.social a:hover{{color:var(--gold);border-color:var(--gold)}}
.fbar{{display:flex;gap:18px;flex-wrap:wrap;align-items:center;border-top:1px solid var(--line);margin-top:36px;padding-top:20px;font-size:13px}}
.fnote{{margin-left:auto}}.linkbtn{{background:none;border:0;color:var(--gold);font:inherit;cursor:pointer;padding:0}}
.ck{{position:fixed;left:20px;bottom:20px;z-index:50;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px;display:none;flex-direction:column;gap:8px;width:280px;box-shadow:0 30px 80px -20px #000;color:var(--text)}}
.ck.on{{display:flex}}.ck label{{display:flex;gap:8px;font-size:14px}}.ck input{{accent-color:var(--gold)}}
.snav{{display:flex;gap:4px;font-size:15px;color:var(--muted)}}.snav a{{padding:8px 12px;border-radius:999px}}.snav a:hover{{background:var(--surface);color:var(--text)}}
@media(max-width:900px){{.fgrid{{grid-template-columns:1fr 1fr}}.fbrand{{grid-column:1/-1}}.fnote{{margin-left:0}}.snav{{display:none}}}}
</style>'''
