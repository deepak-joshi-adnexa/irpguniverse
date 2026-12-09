# Prompt for Codex: build, test and deploy IRPGUniverse

> Copy everything below the line into Codex. Put this whole `irpguniverse-codex` folder (unzipped `IRPGUniverse-Package.zip`) in the repository first, under `/source`.

---

You are building **IRPGUniverse**, a production gaming-guide website for **AdNexa Tech** (India · support@adnexatech.in · +91 74099 32257), and deploying it to **Hostinger Node.js web app hosting** through GitHub. Work autonomously until every acceptance check in section 9 passes. Do not ask me questions; where something is undecided, choose the option in this prompt, record it in `DECISIONS.md`, and continue.

## 1. Source material (read all of it first)

Everything is in `/source`:
- `IRPGUniverse-FINAL.md`: the complete design spec, 30-game codex, walkthroughs, bosses, builds, endings, site plan, legal pages and news. **This is the source of truth for content.**
- `IRPGUniverse-Tech-Stack.md`: the stack, layout, env vars, Ask design and launch checklist. **Follow it exactly.**
- `mockup/`: the finished HTML/CSS/JS design (homepage, game hub, stage, boss, build, endings, news, 30 game folders, 11 legal pages). **Match it visually, 1:1.** `pages.css`, `polish.css`, `games/games.css` and `pages.js` are the design system.
- `tools/*.py`: the Python generators that produced the mockup. Their data (`games_data.py`, `build_news.py`, `legal/*.md`) is the structured content to migrate.
- `walkthroughs/*.md`, `legal/*.md`.

Content rules: do not invent game facts. Copy text from the source. Items marked ⚠ in the source stay marked "unverified" on the site. Keep every legal page's wording, operator name, email and phone exactly.

## 2. Stack (non-negotiable)

Node.js 22 LTS · npm · Astro 5 with `@astrojs/node` (`mode: "standalone"`) · TypeScript strict · Astro content collections with Zod schemas · vanilla TS islands (no React/Vue) · Pagefind search · MySQL via `mysql2` + Drizzle ORM · Nodemailer over Hostinger SMTP · Zod for all input · `@anthropic-ai/sdk` for Ask the Codex · Vitest, Playwright, `@axe-core/playwright`, linkinator, Lighthouse CI, ESLint, Prettier, `astro check` · GitHub Actions.

## 3. Build steps

1. **Scaffold** the app at the repo root using the layout in Tech-Stack section 3. Add `.nvmrc` (22), `engines`, `.env.example` with every variable from Tech-Stack section 4, `.gitignore` (node_modules, dist, .env, .astro).
2. **Migrate content** with `scripts/import-mockup.ts` (run once, commit its output): convert `games_data.py`, walkthroughs, boss/build/ending data, news items and `legal/*.md` into `src/content/**` JSON/Markdown. Define strict Zod schemas in `src/content/config.ts`. A missing or malformed field must fail the build. Keep the script in the repo with a test that it reproduces the committed files.
3. **Port the design**: global CSS from the mockup; components `Navbar`, `Footer` (with cookie settings panel, email and `tel:+917409932257` links), `Hero`, `GameCard`, `StageCard`, `BossCard`, `BuildCard`, `EndingCard`, `NewsCard`, `Countdown`, `FilterChips`, `AskBox`, `AdSlot`, `Breadcrumbs`. Respect `prefers-reduced-motion`. No layout shift from ads (reserved slot sizes).
4. **Pages** (static unless noted): `/`, `/games/`, `/games/[slug]/`, `/games/[slug]/stage/[n]/` (or the stage structure the source uses), `/games/[slug]/boss/`, `/games/[slug]/build/`, `/games/[slug]/endings/`, `/news/`, `/legal/[slug]/` for all 11 legal and company pages, `/search/`, `404`. Add 301 redirects from every mockup `.html` path to its clean URL.
5. **SEO**: per-page title, description, canonical, Open Graph image (generate at build), JSON-LD (`VideoGame`, `Article`, `BreadcrumbList`, `FAQPage` where there are Q&As), `@astrojs/sitemap`, `robots.txt`, `ads.txt` placeholder line.
6. **Consent**: cookie banner and settings panel exactly as the cookie policy describes. GA4 and AdSense load only after consent (Consent Mode v2 defaults "denied"). Honour `navigator.globalPrivacyControl`. With `GA4_ID`/`ADSENSE_CLIENT` empty, nothing loads.
7. **Server routes** (`export const prerender = false`):
   - `POST /api/contact`: Zod-validate the fields in the contact page spec (name, email, topic, optional game, message, consent, honeypot). Reject if honeypot filled or submitted < 3 s after render. Store in MySQL table `contact_messages`, email `MAIL_TO` via Nodemailer with topic in the subject, return JSON. 5 per IP per hour.
   - `POST /api/newsletter`: validate email + consent, store in `newsletter_signups` (double opt-in token emailed), forward to provider only if `NEWSLETTER_API_KEY` is set.
   - `POST /api/ask`: Ask the Codex, see section 4.
   - `GET /api/health`: `{ok, version, db: "up"|"down"}`.
   - Middleware: security headers (CSP with nonces, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), request logging without IPs in logs.
8. **Database**: Drizzle schema + migrations for `contact_messages`, `newsletter_signups`, `rate_limits`. `npm run db:migrate` must be idempotent and safe to run on every deploy.

## 4. Ask the Codex (Claude API)

Implement per Tech-Stack section 5:
- Build step writes `ask-index.json`: every guide section as `{id, url, title, game, text}`.
- `src/lib/ask.ts`: `new Anthropic()` (reads `ANTHROPIC_API_KEY`). Use `client.beta.messages.stream({ model: "claude-opus-5-5", max_tokens: 2000, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default", output_config: { effort: "low" }, system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }], messages: [{ role: "user", content: [...documentBlocks, { type: "text", text: question }] }] })`. Each document block: `{ type: "document", source: { type: "text", media_type: "text/plain", data: section.text }, title: section.title, context: section.url, citations: { enabled: true } }`, with `cache_control: { type: "ephemeral" }` on the last document.
- System prompt: answer only from the documents; if they do not cover it, say "That isn't in our guides yet" and suggest the closest guide; no spoilers beyond the stage the reader passes; short, plain answers.
- Stream text to the browser as SSE; at the end send the citations (title + url) so the UI shows source links. Check `stop_reason`: on `"refusal"` send a polite fallback message. Map `Anthropic.RateLimitError` → 429, other `Anthropic.APIError` → 503. Never send the API key or raw errors to the client.
- Limit: `ASK_DAILY_LIMIT` per IP per day (hashed IP in `rate_limits`), question 3–500 chars.
- Unit tests mock the SDK; one optional live test runs only when `ANTHROPIC_API_KEY` is set.

## 5. Tests (all must pass locally and in CI)

- **Unit (Vitest)**: content schemas, import script reproducibility, every API route (valid, invalid, honeypot, rate limit, DB down), consent logic, Ask citation mapping.
- **E2E (Playwright, against `npm run build && npm run start` with a MySQL service container)**: navbar and footer links on every page type; news filters and countdown; game hub → stage → boss/build/endings; search returns results; contact form success and validation errors; newsletter; cookie banner accept/reject/GPC; Ask box streams an answer (mocked); every old `.html` URL redirects; 404 page.
- **Accessibility**: axe on every page template, zero serious/critical violations; keyboard-only navigation of navbar, filters, cookie panel, Ask box.
- **Links**: linkinator over `dist`, zero broken internal links.
- **Lighthouse CI** on `/`, a game hub, a boss page, `/news/`, `/legal/privacy/`: mobile Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- **Content parity**: a test that every game, boss, build, ending, news item and legal page in `/source` exists on the built site.

## 6. CI/CD

- `.github/workflows/ci.yml` on every push and PR: `npm ci` → lint → `astro check` → unit → build → db migrate (MySQL service) → E2E → a11y → links → Lighthouse. Cache npm and Playwright browsers.
- `.github/workflows/promote.yml`: when `ci.yml` succeeds on `main`, fast-forward the `production` branch to that commit (`git push origin <sha>:production`). Hostinger watches `production` and auto-deploys every push.
- After promotion, a post-deploy job waits for `${SITE_URL}/api/health` to report the new `version` (commit SHA, up to 10 min), then runs a smoke Playwright suite against the live URL (home, one game, news, privacy, contact page loads; no form submissions). If smoke fails, it force-pushes the previous good SHA to `production` (rollback) and fails loudly.
- Repository secrets used by CI: `SITE_URL` only. The Anthropic key, DB and SMTP credentials live in hPanel, not GitHub.

## 7. Hostinger configuration (write it into `DEPLOY.md`)

hPanel → Websites → Add Website → Node.js web app → GitHub → this repo, branch `production`. Framework: Astro (auto-detected). Node 22. Root `/`. Build command `npm ci && npm run build && npm run db:migrate`. Start command `npm run start`. Environment variables: all from `.env.example`. Document Cloudflare DNS (proxied, SSL Full strict), how to view logs, how to roll back (push an older SHA to `production`), and the human launch checklist from Tech-Stack section 7.

## 8. Working rules

- Commit in small, logical steps on `main` with clear messages; open no PRs unless the repo requires them.
- Never commit secrets; `.env` stays local. Fail CI if a secret pattern is found (`gitleaks`).
- Keep `README.md` current: setup, scripts, content editing (add a game, add a news item), deploy.
- If a step blocks on something only I can provide (Hostinger login, API keys, DNS), finish everything else, mark the step in `DEPLOY.md` under "Waiting on owner", and continue.

## 9. Acceptance checks (done means all true)

1. `npm ci && npm run build` succeeds from a clean clone on Node 22.
2. All test suites in section 5 pass in GitHub Actions on `main`.
3. The built site contains every page from `/source/mockup`, at clean URLs, visually matching the mockup.
4. Contact, newsletter and Ask work end-to-end against a real MySQL in CI (Ask mocked).
5. No secret in the repo; `gitleaks` clean.
6. `production` branch exists and is updated automatically after green CI; `DEPLOY.md` lists exact hPanel settings.
7. Once I connect Hostinger to the repo, the live `/api/health` returns `ok: true` with the deployed SHA and the smoke suite passes.

Finish with a short report: what was built, test results, anything in "Waiting on owner".
