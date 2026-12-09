# IRPGUniverse: design spec for every screen

> How each page looks, moves and reads. Goal: a calm, premium "comfort space" for RPG players. It should feel modern in the AI era: fast, personal, searchable by question, and honest about what is verified. Pairs with `IRPGUniverse-Game-Codex.md` and the `walkthroughs/` folder.

---

## 1. Design principles

1. **Quiet luxury, not neon.** Dark, warm, spacious. Let game art be the only loud thing.
2. **One idea per screen.** Each scroll section answers one question.
3. **Answer first.** Every page opens with the short answer (TL;DR box), then the depth.
4. **Trust visible.** Every guide shows "Verified on patch X, date" and the ✅ / ⚠ status, written for readers ("Checked in-game" / "Being checked").
5. **Speed is design.** LCP under 2.0 s, CLS under 0.05, no layout jumps from ads.
6. **Spoilers are opt-in.** Story and ending content is blurred behind a "Show spoiler" tap.

---

## 2. Visual system

### Colour (dark theme default, light theme available)

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0E0F13` (ink) | `#F7F5F0` (parchment) | Page background |
| `--surface` | `#16181F` | `#FFFFFF` | Cards, panels |
| `--surface-2` | `#1E212A` | `#EFECE4` | Hover, nested panels |
| `--text` | `#ECE8E1` | `#1A1A1F` | Body text |
| `--muted` | `#9A968E` | `#5E5B55` | Meta, captions |
| `--gold` | `#D4AF6A` | `#9A7428` | Accent: links, active tab, key numbers |
| `--arcane` | `#8A7CF0` | `#5B4BD1` | AI features only (Ask the Codex) |
| `--ok` | `#5FBF8F` | `#2E8A5D` | ✅ Verified |
| `--warn` | `#E0A458` | `#A86A1C` | ⚠ Being checked |
| `--danger` | `#E06A6A` | `#B23A3A` | Missables, point-of-no-return |

Rule: gold is for one thing per screen. Purple only marks AI features, so readers learn "purple = ask the AI".

### Type
- **Headings:** a serif with character, e.g. *Fraunces* or *Cormorant Garamond* (free, Google Fonts). H1 48/56 desktop, 34/40 mobile.
- **Body / UI:** *Inter* 17/28 desktop, 16/26 mobile. Max line length 70 characters.
- **Numbers / stats / patch tags:** *JetBrains Mono* 14.
- Self-host fonts, `font-display: swap`, subset to Latin.

### Shape, space, motion
- 8 px spacing grid. Section gaps 96 px desktop, 64 px mobile.
- Radius 14 px for cards, 999 px for chips.
- Cards: 1 px border `rgba(255,255,255,.06)`, no heavy shadows. A soft gold glow on hover only.
- Motion: 180–240 ms ease-out fades and 8 px rises when sections enter. Respect `prefers-reduced-motion` (no movement, fades only).
- Images: 16:9 key art, AVIF/WebP, `loading="lazy"` below the fold, always real `alt` text.

### Iconography
A single line icon set (e.g. Lucide) at 1.5 px stroke. Genre icons: sword (soulslike), scroll (CRPG), crystal (JRPG), crown (tactics), leaf (cozy), globe (MMO / live).

---

## 3. Global frame (every page)

**Date ticker (34 px, top):** a slow-scrolling strip of upcoming dates and new guides ("2 days · Path of Exile 2 1.0"). Pauses on hover; stops for reduced-motion users.

**Header (64 px, sticky, blurs the page behind it):**

| Slot | Content | Behaviour |
|---|---|---|
| Logo | ◈ IRPG**Universe** | Home |
| Games ▾ | Mega menu: 6 genre columns listing all 30 games, plus "See all 30 games" | Opens on hover or keyboard focus |
| Guides ▾ | Walkthroughs · Bosses · Builds · Endings · Missables · Settings & cheats, each with a one-line description | Same |
| Tools | Build planner, weakness finder, missables, "Which RPG next?" | Link |
| News | Patches, DLC, seasons | Link |
| Lore | Long reads and story explainers | Link |
| Search pill | "⌕ Search or ask… Ctrl K" | Opens command search |
| ✦ Ask | Purple pill, AI | Opens Ask the Codex |
| ♡ | Saved guides and progress | Stored in the browser |
| ☾ / ☀ | Theme toggle | Remembers choice |

On tablets the mega menus collapse into links; on phones the header is logo + search + menu, with a bottom tab bar (Home · Games · Ask · Saved).

**Command search (Ctrl K / ⌘K):** one box for plain questions and game names. Results grouped: Answer · Guides · Games · Bosses. The top result is a short answer card that links to the exact section.

**Footer:** About · Editorial policy · How we verify · Contact · Privacy · Terms · Cookie settings · ads.txt. A line: "Guides are written and checked by people; AI helps search them."

---

## 4. Homepage: screen by screen

### Screen 1: Hero, "Your RPG comfort space" (fills the first viewport)
- **Background:** full-bleed key art, cross-fading every 6 s, under a dark gradient.
- **Left column:**
  - Eyebrow "Your RPG comfort space", then the serif headline "Every road, every boss, *every ending.*"
  - Sub-line: "Search like you talk; we'll take you to the exact page."
  - **Mode switch:** ⌕ Search guides / ✦ Ask the Codex. Ask mode turns the box purple and changes the placeholder.
  - **Big search box** with rotating example questions.
  - **Trending chips:** the four most-searched guides this week.
- **Right column, "Featured now" card:** the featured game's art (follows the background), checked badge, stage count, endings count, patch, a 3-stage path, and Open guide / Bosses buttons.
- **Stat strip:** 30 games · 300+ stages mapped · Weekly patch checks · 0 spoilers by default.
- **Scroll cue** ⌄ that bobs gently.

### Screen 2: "Choose your realm" (genre rail)
Six tiles: icon, name, one-line description ("Hard, fair fights and hidden paths."), game count and three cover thumbnails. Hover lifts and glows gold.

### Screen 3: "Continue your journey"
Returning visitors: cards of guides they opened, with progress bars, saved in the browser. First-time visitors: "Start here" picks.

### Screen 4: Walkthrough of the week
Split card: large art left; title, summary, checked badge, stage path and *Open walkthrough* right. First ad slot below (fixed height).

### Screen 5: "What's new in your games"
Dated timeline of patches, DLC and seasons, with a live countdown card for the next big date.

### Screen 6: The library
All 30 games, with genre filter chips and a ring showing how complete each guide is. Second ad slot below.

### Screen 7: Ask the Codex (AI)
Purple panel. Example questions on the left, a chat on the right. Every answer names the guide section it came from; unknown questions get "not sure, here's the closest guide". Small print: "AI answers can be wrong; the linked guide is the source."

### Screen 8: Tools
Build planner · Boss weakness finder · Missables checklist · Which RPG next?

### Screen 9: Long reads
Three editorial cards: lore, endings, beginner guides, with reading time and spoiler level.

### Screen 10: How we verify + newsletter
Play → Check → Mark, then a one-email-a-week signup with an inline confirmation (no pop-up).

### Screen 11: Footer

**Ads on the homepage:** after Screen 4 and Screen 6 only, fixed height, labelled "Advertisement". Never in the hero or the AI panel.

---

## 5. Game hub page (one per game, e.g. /elden-ring/)

1. **Hero:** key art, title, developer, release date, platforms, current patch, and one-line pitch. Buttons: *Start walkthrough* · *Ask about this game*.
2. **At a glance cards (4):** length, difficulty, best for, current version.
3. **Sticky in-page tabs:** Overview · Walkthrough · Bosses · Builds · Map · Endings · Cheats & settings · What changed.
4. **Story (spoiler-safe):** a short premise visible; full story behind a spoiler toggle.
5. **Versions & editions:** a table of editions, DLCs and dates.
6. **Walkthrough map:** a visual stage path (nodes for each area, joined by a line, optional areas as branches). Tap a node to open that stage.
7. **Settings and accessibility:** the best graphics/performance settings per platform and the game's accessibility options.
8. **Cheats & settings:** only official codes, PC console commands and single-player mods. Online games show "🔒 Online game: no cheats, to keep play fair."
9. **What changed:** dated patch history.
10. **Related games:** "If you liked this…" row.

---

## 6. Walkthrough stage page (e.g. /elden-ring/walkthrough/liurnia/)

- **Left rail (desktop):** the full stage list with progress ticks; collapses to a "Stages" drawer on mobile.
- **Top:** breadcrumb, title, "Verified on patch / date", reading time, and a *Mark stage done* button.
- **TL;DR box:** where to go, the main boss, the recommended level, and missables (red).
- **Body sections:** Route → Bosses → Key items → NPCs & quests → Missables → Map.
- **Boss cards:** name, location, weakness chips (e.g. Holy, Fire), the reward, and a 3-step tactic. Expand for more.
- **Map block:** your own annotated screenshot; numbered pins match the numbered route steps.
- **Bottom:** Previous / Next stage buttons, and "Ask about this stage" (AI, pre-filled with the stage).
- **Right rail (desktop, sticky):** on-page contents, then one ad slot below it.

## 7. Boss page (mockup: `mockup/boss.html`)
1. **Hero:** boss art, name, title, location, stage, recommended level, checked badge; buttons *Jump to tactics* and *Ask about this boss*.
2. **Stat cards:** HP band, phases, optional/required, summons allowed.
3. **Damage chart:** horizontal bars from "weak" to "resists" per damage type and status.
4. **Phase tabs:** one tab per phase with 3–5 numbered tactic steps and the attacks to watch for (name, tell, how to dodge).
5. **Rewards:** item cards with what each is for.
6. **Common mistakes** box (red).
7. **Recommended builds** linking to build pages.
8. Right rail: on-page contents, "Ask about this boss", one ad.

## 8. Build / class page (mockup: `mockup/build.html`)
1. **Hero:** build name, playstyle tags (ranged, beginner-friendly), difficulty dots, patch badge, *Copy build* button.
2. **Stat bars** for the target level with a level switcher (Early 30 / Mid 80 / End 150): bars animate between levels.
3. **Gear grid:** weapon, spells, armour, talismans; each card shows where to get it and when.
4. **Levelling timeline:** milestones as a vertical line ("Lv 30: Meteorite Staff, Caelid").
5. **Why it works / weaknesses**, side by side.
6. **Swaps** for players missing an item.

## 9. Endings page (mockup: `mockup/endings.html`)
1. **Hero:** "Six endings" with a spoiler level switch (No spoilers / Requirements only / Full).
2. **Point of no return** banner (red) at the top.
3. **Ending cards**, blurred until tapped: name, short requirement checklist (ticks saved in the browser), what blocks it, and which can be seen in one save.
4. **Decision map:** a simple flow from "Beat the final boss" to each ending, with the deciding item on each branch.
5. **FAQ** (FAQPage schema) answering "Can I get all endings in one playthrough?".

## 10. Tools
- **Boss weakness finder:** pick game → boss, see weakness chips instantly.
- **Missables checklist:** ticks saved in the browser.
- **Which RPG next?:** 6 questions → 3 picks with reasons.
- **Build planner:** start with Elden Ring only; add more games later.

## 11. News / patch notes page
A date-led list. Each item: game tag, headline, a 3-bullet summary "What it means for you", and a link to the official notes.

## 12. Search results page
An answer card on top (from Ask the Codex, with sources), then tabs: All · Guides · Bosses · Games. Each result shows the game, the section and the verified badge.

## 13. Utility pages
About, Editorial policy, How we verify, Contact, Privacy, Terms, 404. Same calm style; the 404 says "You've wandered off the map" with search and three popular guides.

---

## 14. AI-era features (what makes it modern)

| Feature | What the reader sees | Rule |
|---|---|---|
| Ask the Codex | Chat that answers from your guides | Always cites a section; says "not sure" when unsure |
| Natural-language search | Type a question, get the exact section | Works without AI too (plain keyword fallback) |
| Personal progress | "Continue" row, done ticks | Stored in the browser; no account needed |
| Smart summaries | TL;DR box on every guide | Written or reviewed by an editor |
| Structured data | Rich results in Google / AI search | `VideoGame`, `HowTo`, `FAQPage`, `BreadcrumbList` schema on every page |
| Machine-readable | `llms.txt` and clean headings | Lets AI search engines cite the site correctly |

Label AI features with the purple accent and a short "AI" tag so readers always know what is AI.

---

## 15. Accessibility and quality bar
- WCAG 2.2 AA contrast (all token pairs above pass on their own background).
- Keyboard: every control reachable, visible gold focus ring.
- Real alt text on every image; captions on videos.
- Text resize to 200% without breaking layout.
- Spoiler blur is also announced to screen readers ("Spoiler hidden, press to reveal").
- Core Web Vitals targets: LCP < 2.0 s, INP < 200 ms, CLS < 0.05.

## 16. Ads without hurting the look
- Max 3 ad slots per long page, never above the TL;DR box.
- Every slot has a fixed reserved height and an "Advertisement" label.
- No pop-ups, no auto-playing sound, no interstitials on mobile.
- Ad background uses `--surface` so ads sit inside the design instead of fighting it.
