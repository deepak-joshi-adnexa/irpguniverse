"""Build the company and legal pages from legal/*.md, then put the shared
footer on every other page.  Run:  python tools/build_legal.py"""
import html, os, re, glob, sys
sys.path.insert(0, os.path.dirname(__file__))
from site_chrome import nav, footer

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'legal')
OUT = os.path.join(ROOT, 'mockup', 'legal')

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'`([^`]+)`', r'<code>\1</code>', t)
    t = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', t)
    t = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', t)
    return t

def slugify(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def md(text):
    out, toc, i = [], [], 0
    lines = text.split('\n')
    while i < len(lines):
        l = lines[i]
        if not l.strip(): i += 1; continue
        if l.startswith('## '):
            h = l[3:].strip(); sid = slugify(h); toc.append((sid, h))
            out.append(f'<h2 id="{sid}">{inline(h)}</h2>')
        elif l.startswith('> '):
            out.append(f'<div class="short card">{inline(l[2:])}</div>')
        elif l.strip() == '[[CONTACT_FORM]]':
            out.append(CONTACT_FORM)
        elif l.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append([c.strip() for c in lines[i].strip().strip('|').split('|')]); i += 1
            head, body = rows[0], [r for r in rows[2:]]
            out.append('<div class="tbl"><table><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head) + '</tr>' +
                       ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in body) + '</table></div>')
            continue
        elif re.match(r'^(- |\d+\. )', l):
            ordered = bool(re.match(r'^\d+\. ', l)); items = []
            while i < len(lines) and re.match(r'^(- |\d+\. )', lines[i]):
                items.append(re.sub(r'^(- |\d+\. )', '', lines[i])); i += 1
            tag = 'ol' if ordered else 'ul'
            out.append(f'<{tag}>' + ''.join(f'<li>{inline(x)}</li>' for x in items) + f'</{tag}>')
            continue
        else:
            para = [l]
            while i + 1 < len(lines) and lines[i+1].strip() and not re.match(r'^(#|>|\||- |\d+\. |\[\[)', lines[i+1]):
                i += 1; para.append(lines[i])
            out.append('<p>' + '<br>'.join(inline(x) for x in para) + '</p>')
        i += 1
    return '\n'.join(out), toc

CONTACT_FORM = '''<form class="cform card" onsubmit="event.preventDefault();this.innerHTML='<div class=sent><b>✓ Message sent.</b><p>A person will reply within 2 working days.</p></div>'">
  <div class="two"><label>Name<input required autocomplete="name"></label><label>Email<input type="email" required autocomplete="email"></label></div>
  <div class="two"><label>Topic<select required><option value="">Choose a topic…</option><option>General</option><option>Guide correction</option><option>Advertising</option><option>Privacy request</option><option>Copyright / takedown</option><option>Press</option></select></label>
  <label>Game (optional)<input placeholder="e.g. Elden Ring"></label></div>
  <label>Message<textarea required rows="6" placeholder="How can we help?"></textarea></label>
  <input class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" name="website">
  <label class="consent"><input type="checkbox" required> I've read the <a href="privacy.html">Privacy policy</a>.</label>
  <button class="btn">Send message</button>
</form>'''

CSS = '''<style>
.lhero{padding:56px 0 30px}.lhero h1{font-size:clamp(38px,5.5vw,64px);margin:6px 0 12px}
.lgrid{display:grid;grid-template-columns:230px minmax(0,720px);gap:56px;justify-content:center}
.ltoc{position:sticky;top:84px;align-self:start;font-size:14px}.ltoc a{display:block;padding:5px 0 5px 14px;border-left:2px solid var(--line);color:var(--muted)}.ltoc a:hover{color:var(--text);border-color:var(--gold)}
.ltext h2{font-size:26px;margin:44px 0 12px;scroll-margin-top:90px}.ltext p,.ltext li{color:color-mix(in srgb,var(--text) 88%,var(--muted))}
.ltext ul,.ltext ol{margin:10px 0 0 22px}.ltext li{margin:6px 0}.ltext a{color:var(--gold)}
.ltext code{font:13px "JetBrains Mono",monospace;background:var(--s2);padding:2px 6px;border-radius:6px;color:var(--warn)}
.short{padding:20px 22px;border-left:3px solid var(--gold);font-size:17px;margin-bottom:24px}
.tbl{overflow-x:auto;margin:14px 0}.tbl table{width:100%;border-collapse:collapse;font-size:14px}.tbl th,.tbl td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}.tbl th{color:var(--muted);font-weight:500;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
.qcard{margin-top:56px;padding:26px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.cform{padding:26px;display:flex;flex-direction:column;gap:14px;margin:16px 0}.cform label{display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--muted)}
.cform input,.cform select,.cform textarea{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:11px 14px;color:var(--text);font:15px Inter,sans-serif}
.cform .two{display:grid;grid-template-columns:1fr 1fr;gap:14px}.cform .consent{flex-direction:row;align-items:center}.cform .hp{position:absolute;left:-9999px}.sent p{color:var(--muted)}
@media(max-width:900px){.lgrid{grid-template-columns:1fr}.ltoc{display:none}.cform .two{grid-template-columns:1fr}}
</style>'''

def page(slug, eyebrow, title, body_md):
    body, toc = md(body_md)
    mins = max(1, len(re.sub('<[^>]+>', '', body).split()) // 220)
    toc_html = ''.join(f'<a href="#{s}">{inline(h)}</a>' for s, h in toc)
    q = '' if slug == 'contact' else '<div class="card qcard"><div><b>Questions about this page?</b><p class="muted">A person replies within 2 working days.</p></div><a class="btn" href="contact.html">Contact us</a></div>'
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)} · IRPGUniverse</title>
<meta name="description" content="{html.escape(title)} for IRPGUniverse, the RPG guide site.">
<link rel="stylesheet" href="../pages.css"><link rel="stylesheet" href="../polish.css">{CSS}</head>
<body>
{nav('../')}
<main class="wrap">
  <div class="crumb"><a href="../index.html">Home</a> › {html.escape(eyebrow)} › {html.escape(title)}</div>
  <section class="lhero"><div class="eyebrow">{html.escape(eyebrow)}</div><h1>{html.escape(title)}</h1>
  <p class="muted">Last updated 9 December 2026 · {mins} min read</p></section>
  <div class="lgrid"><aside class="ltoc"><div class="eyebrow">On this page</div>{toc_html}</aside>
  <article class="ltext">{body}{q}</article></div>
</main>
{footer('../')}
<script src="../pages.js"></script>
</body></html>'''

def build_legal():
    os.makedirs(OUT, exist_ok=True)
    made = []
    for slug, eyebrow in (('privacy', 'Legal'), ('terms', 'Legal'), ('cookies', 'Legal'), ('contact', 'Company')):
        t = open(os.path.join(SRC, slug + '.md'), encoding='utf-8').read()
        title, rest = t.split('\n', 1)
        open(os.path.join(OUT, slug + '.html'), 'w', encoding='utf-8').write(page(slug, eyebrow, title.lstrip('# ').strip(), rest)); made.append(slug)
    for block in open(os.path.join(SRC, 'company.md'), encoding='utf-8').read().split('=== ')[1:]:
        head, rest = block.split('\n', 1)
        slug, eyebrow, title = [x.strip() for x in head.split('|')]
        open(os.path.join(OUT, slug + '.html'), 'w', encoding='utf-8').write(page(slug, eyebrow, title, rest)); made.append(slug)
    return made

FOOT_RE = re.compile(r'<footer[\s\S]*?</footer>(\s*<style>\s*\.site-footer[\s\S]*?</style>)?')

def refooter():
    """Swap the simple footer on every non-legal page for the full one."""
    n = 0
    targets = [(f, '') for f in glob.glob(os.path.join(ROOT, 'mockup', '*.html'))] + \
              [(os.path.join(ROOT, 'mockup', 'games', 'index.html'), '../')] + \
              [(f, '../../') for f in glob.glob(os.path.join(ROOT, 'mockup', 'games', '*', '*.html'))]
    for f, p in targets:
        s = open(f, encoding='utf-8').read()
        new = FOOT_RE.sub(lambda m: footer(p), s, count=1)
        if new != s:
            open(f, 'w', encoding='utf-8').write(new); n += 1
    return n

if __name__ == '__main__':
    print('legal pages:', ', '.join(build_legal()))
    print('footers updated:', refooter())
