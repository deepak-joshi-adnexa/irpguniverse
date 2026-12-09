# IRPGUniverse: tech stack for Hostinger Node.js hosting

> Operator: AdNexa Tech, India · support@adnexatech.in · +91 74099 32257
> Target: Hostinger **Node.js web app** hosting (hPanel → Websites → Add Website → Node.js web app), deployed from GitHub.

## 1. What Hostinger gives us (checked Dec 2026)

| Fact | Consequence for us |
|---|---|
| Auto-detects Astro, Next.js, Express, Nuxt, SvelteKit, Fastify, Hono and others; Astro runs in server mode | Use **Astro**, which Hostinger detects with no custom config |
| Node.js 18, 20, 22 and 24 selectable | Pin **Node 22 LTS** (`engines` + `.nvmrc`) |
| You set root directory, build script and output directory in hPanel; a `package.json` must sit at the app root | Single app at repo root, no monorepo |
| Connecting a GitHub repo (via the Hostinger GitHub App) **deploys on every push** | Deploy only from a protected `production` branch that CI fast-forwards after tests pass |
| Plan eligibility differs between Hostinger pages (Business Web Hosting / Cloud plans) | Confirm the plan in hPanel before launch |
| MySQL databases and email are included on these plans | Use Hostinger **MySQL** for form data and Hostinger **SMTP** for mail |

Sources: [Hostinger Node.js options](https://www.hostinger.com/support/node-js-hosting-options-at-hostinger/) · [Creating a Node.js app](https://docs.hostinger.com/node.js/creating-an-app) · [Node.js overview](https://docs.hostinger.com/node.js/overview)

## 2. The stack

| Layer | Choice | Why |
|---|---|---|
| Runtime | Node.js 22 LTS, npm | Supported by Hostinger; LTS |
| Framework | **Astro 5** with `@astrojs/node` adapter (`mode: "standalone"`), `output: "static"` per page and `prerender = false` only on API routes | 160+ guide pages are static HTML (fast, cheap); a few server routes for forms and Ask |
| Language | TypeScript (strict) | One language for pages, API and build scripts |
| Styling | The existing `pages.css`, `polish.css`, `games.css` ported as global CSS + Astro components | Keeps the mockup design 1:1; no CSS framework needed |
| Content | Astro **content collections** (Markdown + JSON, Zod schemas) | Replaces `games_data.py`, the walkthrough MDs, `legal/*.md` and the news list; schema errors fail the build |
| Client JS | Small vanilla TS islands (filters, countdown, cookie panel, Ask box) | No framework runtime shipped |
| Search | **Pagefind** (static index built after `astro build`) | Site search without a server or a paid service |
| AI ("Ask the Codex") | **Claude API**, `@anthropic-ai/sdk`, model **`claude-opus-5-5`**, `output_config.effort: "low"`, streaming, prompt caching, **citations** on document blocks, server-side refusal fallback (`fallbacks: "default"`) | Answers only from our own guide pages and links its sources |
| Database | Hostinger **MySQL** via `mysql2` + **Drizzle ORM** (migrations in repo) | Contact messages, newsletter sign-ups, Ask rate-limit counters; persists across deploys |
| Email | **Nodemailer** over Hostinger SMTP (`smtp.hostinger.com:465`) from `no-reply@` to support@adnexatech.in | Contact form delivery and Grievance acknowledgements |
| Validation | **Zod** on every API input | One schema for client and server |
| Security | CSP + security headers middleware, honeypot + time-trap on forms, per-IP rate limits, `ANTHROPIC_API_KEY` only on the server | Forms and the paid AI endpoint are the attack surface |
| Analytics and ads | GA4 + AdSense, loaded **only after consent** (Consent Mode v2); honours Global Privacy Control | Matches our privacy and cookie policies |
| CDN | Cloudflare in front of Hostinger (proxied DNS, cache static assets, `ads.txt` passthrough) | Matches the privacy policy; edge caching |
| Testing | **Vitest** (units, API), **Playwright** (E2E on built site), **@axe-core/playwright** (accessibility), **linkinator** (broken links), **Lighthouse CI** (performance budget), `astro check` + ESLint + Prettier | Every page and every form is exercised before deploy |
| CI/CD | **GitHub Actions**: lint → typecheck → unit → build → E2E → a11y → links → Lighthouse; on green `main`, fast-forward `production`; Hostinger auto-deploys `production` | Nothing reaches Hostinger without passing tests |
| Monitoring | `/api/health` endpoint, UptimeRobot (free) ping, server errors logged to stdout (hPanel logs) | Simple, no paid APM |

## 3. Repository layout

```
irpguniverse/
├─ package.json            # "engines": {"node": ">=22 <23"}, scripts below
├─ .nvmrc                  # 22
├─ astro.config.mjs        # node adapter standalone, sitemap, site: https://irpguniverse.com
├─ drizzle.config.ts
├─ .env.example            # every variable, no real values
├─ public/                 # ads.txt, robots.txt, favicon, og images, fonts
├─ src/
│  ├─ content/
│  │  ├─ config.ts         # Zod schemas for every collection
│  │  ├─ games/*.json      # 30 games (from games_data.py)
│  │  ├─ walkthroughs/*.md # 30 walkthroughs
│  │  ├─ bosses|builds|endings/*.json
│  │  ├─ news/*.json       # from build_news.py
│  │  └─ legal/*.md        # privacy, terms, cookies, contact, company pages
│  ├─ components/          # Navbar, Footer, CookiePanel, AskBox, NewsCard, AdSlot, …
│  ├─ layouts/Base.astro   # head, CSP nonce, consent-gated scripts
│  ├─ pages/
│  │  ├─ index.astro, news.astro, games/index.astro
│  │  ├─ games/[slug]/index.astro, stage, boss, build, endings
│  │  ├─ legal/[slug].astro
│  │  └─ api/contact.ts, newsletter.ts, ask.ts, health.ts   (prerender = false)
│  ├─ lib/ db.ts, mail.ts, ratelimit.ts, ask.ts, schemas.ts
│  └─ styles/ pages.css, polish.css, games.css
├─ db/migrations/
├─ scripts/ import-mockup.ts   # one-off: mockup + MDs → content collections
├─ tests/ unit/, e2e/, a11y/
└─ .github/workflows/ ci.yml, promote.yml
```

**npm scripts:** `dev`, `build` (= `astro build && pagefind --site dist/client`), `start` (= `node ./dist/server/entry.mjs`), `check`, `lint`, `test`, `test:e2e`, `test:a11y`, `test:links`, `db:migrate`.

**hPanel settings:** Framework Astro (auto) · Node 22 · Root `/` · Build `npm ci && npm run build && npm run db:migrate` · Start `npm run start` · Branch `production`.

## 4. Environment variables (set in hPanel, never committed)

| Name | Purpose |
|---|---|
| `SITE_URL` | `https://irpguniverse.com` |
| `ANTHROPIC_API_KEY` | Claude API key for Ask the Codex |
| `ASK_DAILY_LIMIT` | Per-IP questions per day (default 20) |
| `DATABASE_URL` | `mysql://user:pass@localhost:3306/db` from hPanel → Databases |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Hostinger mailbox for sending |
| `MAIL_TO` | `support@adnexatech.in` |
| `GA4_ID`, `ADSENSE_CLIENT` | Analytics and ads IDs (empty = disabled) |
| `NEWSLETTER_API_KEY`, `NEWSLETTER_LIST_ID` | Newsletter provider (optional; otherwise sign-ups stay in MySQL) |
| `HOST`, `PORT` | Leave to Hostinger |

## 5. Ask the Codex design

1. At build time, every guide page is split into sections and written to a JSON index (`dist/server/ask-index.json`): `{id, url, title, game, text}`.
2. On a question, the server picks the game (from the page the reader is on, or keyword match), loads that game's sections (well under the context window) and sends them as **`document` blocks with `citations: {enabled: true}`**, plus a cached system prompt: answer only from the documents, say "not in our guides yet" otherwise, no spoilers past the reader's chosen stage.
3. Request: `claude-opus-5-5`, `max_tokens` 2,000, `output_config: {effort: "low"}`, streamed to the browser as Server-Sent Events, `cache_control` on the documents so repeat questions about the same game are cheap, beta `server-side-fallback-2026-07-01` with `fallbacks: "default"`.
4. The browser renders the answer, then each citation as a link to `url#section`.
5. Guard rails: Zod-validated question (max 500 chars), per-IP daily limit in MySQL, `stop_reason` checked (`refusal` → polite message), typed SDK errors mapped to 429/503, no personal data stored, only the question count.

## 6. Performance and SEO budget

- Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Every page: unique `<title>`, meta description, canonical, Open Graph image, JSON-LD (`VideoGame`, `Article`, `BreadcrumbList`, `FAQPage` where relevant), `sitemap-index.xml`, `robots.txt`.
- Old mockup paths (`games/elden-ring/boss.html`) 301 to clean URLs (`/games/elden-ring/boss/`) via Astro redirects.

## 7. Launch checklist (human steps Codex cannot do)

1. Confirm the Hostinger plan supports Node.js web apps.
2. hPanel: create the MySQL database and a `no-reply@` mailbox; copy credentials into the app's environment variables.
3. hPanel: Add Website → Node.js web app → connect GitHub (install the Hostinger GitHub App on the repo) → branch `production` → settings from section 3.
4. Point the domain's DNS through Cloudflare to Hostinger; SSL "Full (strict)".
5. Create the Anthropic API key and paste it into hPanel.
6. Add GA4 and AdSense IDs once accounts are approved.
7. Name the Grievance Officer and add the postal address (still generic).
8. Have a lawyer review the legal pages.
