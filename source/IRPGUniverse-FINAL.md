# IRPGUniverse: final master document

> Everything in one file: the site design (homepage, navbar, every page type), the 30-game codex, and stage-by-stage walkthroughs for all 30 games. Compiled 9 Dec 2026.

**Legend:** ✅ checked against sources · ⚠ still to confirm in-game · 🔒 online game, no cheat section.

**Mockups** (open in a browser, keep the folder together): `mockup/index.html` (homepage) · `game.html` (game hub) · `stage.html` (walkthrough stage) · `boss.html` (boss) · `build.html` (build) · `endings.html` (endings) · `games/index.html` (bosses, builds and endings for all 30 games, 90 pages) · `news.html` (news) · `legal/` (11 company and legal pages).

## Contents

1. [Part 1: Site design and every screen](#part-1-site-design-and-every-screen)
2. [Part 2: Game codex (30 games)](#part-2-game-codex-30-games)
3. [Part 3: Walkthroughs (30 games)](#part-3-walkthroughs-30-games)
4. [Part 4: Bosses, builds and endings (30 games)](#part-4-bosses-builds-and-endings-30-games)
5. [Part 5: Site map, navbar, footer, company and legal pages](#part-5-site-map-navbar-footer-company-and-legal-pages)
6. [Part 6: News page](#part-6-news-page)
7. [Part 7: Tech stack and Codex build prompt](#part-7-tech-stack-and-codex-build-prompt)
   - Elden Ring (+ Shadow of the Erdtree): stage-by-stage walkthrough (text draft)
   - Elden Ring Nightreign: expedition-by-expedition walkthrough (text draft)
   - Dark Souls III (+ Ashes of Ariandel, The Ringed City): stage-by-stage walkthrough (text draft)
   - Lies of P (+ Overture): chapter-by-chapter walkthrough (text draft)
   - Baldur's Gate 3: act-by-act walkthrough (text draft)
   - Divinity: Original Sin 2 – Definitive Edition: act-by-act walkthrough (text draft)
   - Pillars of Eternity II: Deadfire: region-by-region walkthrough (text draft)
   - Disco Elysium – The Final Cut: day-by-day walkthrough (text draft)
   - The Witcher 3: Wild Hunt – Complete Edition: region-by-region walkthrough (text draft)
   - Cyberpunk 2077 (+ Phantom Liberty): act-by-act walkthrough (text draft)
   - Diablo IV (+ Vessel of Hatred, Lord of Hatred): act-by-act walkthrough (text draft)
   - Path of Exile 2: act-by-act walkthrough (text draft)
   - Monster Hunter Wilds: chapter-by-chapter walkthrough (text draft)
   - Final Fantasy VII Rebirth: chapter-by-chapter walkthrough (text draft)
   - Final Fantasy XVI: main-quest walkthrough (text draft)
   - Persona 5 Royal: Palace-by-Palace walkthrough (text draft)
   - Persona 3 Reload: month-by-month walkthrough (text draft)
   - Metaphor: ReFantazio: region-by-region walkthrough (text draft)
   - Dragon Quest XI S: chapter-by-chapter walkthrough (text draft)
   - Clair Obscur: Expedition 33: act-by-act walkthrough (text draft)
   - Final Fantasy XIV Online: Main Scenario Quest (MSQ) walkthrough by expansion (text draft)
   - Genshin Impact: Archon Quest walkthrough by region (text draft)
   - Honkai: Star Rail: Trailblaze Mission walkthrough by world (text draft)
   - The Elder Scrolls Online: story order by zone and chapter (text draft)
   - Fire Emblem: Three Houses: chapter-by-chapter walkthrough (text draft)
   - Triangle Strategy: chapter walkthrough and route guide (text draft)
   - Unicorn Overlord: region-by-region walkthrough (text draft)
   - Stardew Valley (v1.6): year-one walkthrough by season (text draft)
   - Undertale: area-by-area walkthrough (text draft)
   - Hades II: biome-by-biome walkthrough (text draft)

---

# Part 1: Site design and every screen


> How each page looks, moves and reads. Goal: a calm, premium "comfort space" for RPG players. It should feel modern in the AI era: fast, personal, searchable by question, and honest about what is verified. Pairs with `IRPGUniverse-Game-Codex.md` and the `walkthroughs/` folder.

---

### 1. Design principles

1. **Quiet luxury, not neon.** Dark, warm, spacious. Let game art be the only loud thing.
2. **One idea per screen.** Each scroll section answers one question.
3. **Answer first.** Every page opens with the short answer (TL;DR box), then the depth.
4. **Trust visible.** Every guide shows "Verified on patch X, date" and the ✅ / ⚠ status, written for readers ("Checked in-game" / "Being checked").
5. **Speed is design.** LCP under 2.0 s, CLS under 0.05, no layout jumps from ads.
6. **Spoilers are opt-in.** Story and ending content is blurred behind a "Show spoiler" tap.

---

### 2. Visual system

#### Colour (dark theme default, light theme available)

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

#### Type
- **Headings:** a serif with character, e.g. *Fraunces* or *Cormorant Garamond* (free, Google Fonts). H1 48/56 desktop, 34/40 mobile.
- **Body / UI:** *Inter* 17/28 desktop, 16/26 mobile. Max line length 70 characters.
- **Numbers / stats / patch tags:** *JetBrains Mono* 14.
- Self-host fonts, `font-display: swap`, subset to Latin.

#### Shape, space, motion
- 8 px spacing grid. Section gaps 96 px desktop, 64 px mobile.
- Radius 14 px for cards, 999 px for chips.
- Cards: 1 px border `rgba(255,255,255,.06)`, no heavy shadows. A soft gold glow on hover only.
- Motion: 180–240 ms ease-out fades and 8 px rises when sections enter. Respect `prefers-reduced-motion` (no movement, fades only).
- Images: 16:9 key art, AVIF/WebP, `loading="lazy"` below the fold, always real `alt` text.

#### Iconography
A single line icon set (e.g. Lucide) at 1.5 px stroke. Genre icons: sword (soulslike), scroll (CRPG), crystal (JRPG), crown (tactics), leaf (cozy), globe (MMO / live).

---

### 3. Global frame (every page)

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

### 4. Homepage: screen by screen

#### Screen 1: Hero, "Your RPG comfort space" (fills the first viewport)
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

#### Screen 2: "Choose your realm" (genre rail)
Six tiles: icon, name, one-line description ("Hard, fair fights and hidden paths."), game count and three cover thumbnails. Hover lifts and glows gold.

#### Screen 3: "Continue your journey"
Returning visitors: cards of guides they opened, with progress bars, saved in the browser. First-time visitors: "Start here" picks.

#### Screen 4: Walkthrough of the week
Split card: large art left; title, summary, checked badge, stage path and *Open walkthrough* right. First ad slot below (fixed height).

#### Screen 5: "What's new in your games"
Dated timeline of patches, DLC and seasons, with a live countdown card for the next big date.

#### Screen 6: The library
All 30 games, with genre filter chips and a ring showing how complete each guide is. Second ad slot below.

#### Screen 7: Ask the Codex (AI)
Purple panel. Example questions on the left, a chat on the right. Every answer names the guide section it came from; unknown questions get "not sure, here's the closest guide". Small print: "AI answers can be wrong; the linked guide is the source."

#### Screen 8: Tools
Build planner · Boss weakness finder · Missables checklist · Which RPG next?

#### Screen 9: Long reads
Three editorial cards: lore, endings, beginner guides, with reading time and spoiler level.

#### Screen 10: How we verify + newsletter
Play → Check → Mark, then a one-email-a-week signup with an inline confirmation (no pop-up).

#### Screen 11: Footer

**Ads on the homepage:** after Screen 4 and Screen 6 only, fixed height, labelled "Advertisement". Never in the hero or the AI panel.

---

### 5. Game hub page (one per game, e.g. /elden-ring/)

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

### 6. Walkthrough stage page (e.g. /elden-ring/walkthrough/liurnia/)

- **Left rail (desktop):** the full stage list with progress ticks; collapses to a "Stages" drawer on mobile.
- **Top:** breadcrumb, title, "Verified on patch / date", reading time, and a *Mark stage done* button.
- **TL;DR box:** where to go, the main boss, the recommended level, and missables (red).
- **Body sections:** Route → Bosses → Key items → NPCs & quests → Missables → Map.
- **Boss cards:** name, location, weakness chips (e.g. Holy, Fire), the reward, and a 3-step tactic. Expand for more.
- **Map block:** your own annotated screenshot; numbered pins match the numbered route steps.
- **Bottom:** Previous / Next stage buttons, and "Ask about this stage" (AI, pre-filled with the stage).
- **Right rail (desktop, sticky):** on-page contents, then one ad slot below it.

### 7. Boss page (mockup: `mockup/boss.html`)
1. **Hero:** boss art, name, title, location, stage, recommended level, checked badge; buttons *Jump to tactics* and *Ask about this boss*.
2. **Stat cards:** HP band, phases, optional/required, summons allowed.
3. **Damage chart:** horizontal bars from "weak" to "resists" per damage type and status.
4. **Phase tabs:** one tab per phase with 3–5 numbered tactic steps and the attacks to watch for (name, tell, how to dodge).
5. **Rewards:** item cards with what each is for.
6. **Common mistakes** box (red).
7. **Recommended builds** linking to build pages.
8. Right rail: on-page contents, "Ask about this boss", one ad.

### 8. Build / class page (mockup: `mockup/build.html`)
1. **Hero:** build name, playstyle tags (ranged, beginner-friendly), difficulty dots, patch badge, *Copy build* button.
2. **Stat bars** for the target level with a level switcher (Early 30 / Mid 80 / End 150): bars animate between levels.
3. **Gear grid:** weapon, spells, armour, talismans; each card shows where to get it and when.
4. **Levelling timeline:** milestones as a vertical line ("Lv 30: Meteorite Staff, Caelid").
5. **Why it works / weaknesses**, side by side.
6. **Swaps** for players missing an item.

### 9. Endings page (mockup: `mockup/endings.html`)
1. **Hero:** "Six endings" with a spoiler level switch (No spoilers / Requirements only / Full).
2. **Point of no return** banner (red) at the top.
3. **Ending cards**, blurred until tapped: name, short requirement checklist (ticks saved in the browser), what blocks it, and which can be seen in one save.
4. **Decision map:** a simple flow from "Beat the final boss" to each ending, with the deciding item on each branch.
5. **FAQ** (FAQPage schema) answering "Can I get all endings in one playthrough?".

### 10. Tools
- **Boss weakness finder:** pick game → boss, see weakness chips instantly.
- **Missables checklist:** ticks saved in the browser.
- **Which RPG next?:** 6 questions → 3 picks with reasons.
- **Build planner:** start with Elden Ring only; add more games later.

### 11. News / patch notes page
A date-led list. Each item: game tag, headline, a 3-bullet summary "What it means for you", and a link to the official notes.

### 12. Search results page
An answer card on top (from Ask the Codex, with sources), then tabs: All · Guides · Bosses · Games. Each result shows the game, the section and the verified badge.

### 13. Utility pages
About, Editorial policy, How we verify, Contact, Privacy, Terms, 404. Same calm style; the 404 says "You've wandered off the map" with search and three popular guides.

---

### 14. AI-era features (what makes it modern)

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

### 15. Accessibility and quality bar
- WCAG 2.2 AA contrast (all token pairs above pass on their own background).
- Keyboard: every control reachable, visible gold focus ring.
- Real alt text on every image; captions on videos.
- Text resize to 200% without breaking layout.
- Spoiler blur is also announced to screen readers ("Spoiler hidden, press to reveal").
- Core Web Vitals targets: LCP < 2.0 s, INP < 200 ms, CLS < 0.05.

### 16. Ads without hurting the look
- Max 3 ad slots per long page, never above the TL;DR box.
- Every slot has a fixed reserved height and an "Advertisement" label.
- No pop-ups, no auto-playing sound, no interstitials on mobile.
- Ad background uses `--surface` so ads sit inside the design instead of fighting it.


---

# Part 2: Game codex (30 games)


Prepared 9 Dec 2026 for the IRPGUniverse gaming relaunch. **Fact check run 9 Dec 2026:** ✅ = checked against news and official sources today. ⚠ = still unconfirmed.

### How to use this file

- Each game has: key facts, a no-spoiler premise, structure (stages / acts / regions), core systems, best settings, story and endings outline, cheats and exploits (allowed types only), versions, official links and the page plan.
- **Sources:** compiled from public knowledge up to mid-2026, not fetched live page by page. Before publishing any hub, an editor must open the official links listed and confirm the **current version, platforms and prices**. Lines marked ⚠ need checking first.
- **Copyright:** all premises and summaries here are written fresh. Keep it that way: never paste text, maps or tables from wikis or other guide sites. Images: your own screenshots plus official press kits, credited.
- **Cheat policy:** only official codes, built-in options, PC console commands and single-player exploits/mods. **No hacks, trainers or tool downloads for online games.** Online games are marked 🔒 Online – no cheat section.

#### Page plan legend (applies to every game)

| Code | Page |
|---|---|
| S | Start here (overview, length, difficulty, rating, 10 things to know) |
| G | Gameplay systems + controls + best settings |
| SC | Screens explained (HUD, inventory, skills, map, settings) |
| ST | Story (spoiler-gated recaps, characters, endings) |
| W | Walkthrough: one page per stage/region/boss |
| B | Builds, items, tier lists |
| C | Cheats, console commands, exploits, mods |
| V | Versions & patches |

---

### Soulslike

#### 1. Elden Ring (+ Shadow of the Erdtree)

| Fact | Detail |
|---|---|
| Developer / Publisher | FromSoftware / Bandai Namco |
| Released | 25 Feb 2022 · DLC *Shadow of the Erdtree* 21 Jun 2024 |
| Platforms | PC, PS4, PS5, Xbox One, Xbox Series X\|S; Switch 2 *Tarnished Edition* (base game + DLC) 28 Aug 2026 ✅ |
| Length | Main ~55 h · Completionist ~130 h+ (with DLC) |
| Current version | 1.16.1 (21 Aug 2025) ✅ check for newer |
| Age rating | ESRB M / PEGI 16 |

**Premise:** You are a Tarnished, called back to the Lands Between after the Elden Ring shatters. Each demigod holds a shard, and you set out to claim them and become Elden Lord.

**Structure (regions):** Limgrave → Weeping Peninsula → Stormveil Castle → Liurnia of the Lakes → Raya Lucaria Academy → Caelid → Altus Plateau → Mt. Gelmir → Leyndell, Royal Capital → Mountaintops of the Giants → Crumbling Farum Azula → Miquella's Haligtree → Leyndell, Ashen Capital. Underground: Siofra River, Ainsel River, Nokron, Deeproot Depths, Lake of Rot, Mohgwyn Palace. DLC: Land of Shadow (Gravesite Plain, Scadu Altus, Shadow Keep, Rauh Base, Abyssal Woods, Cerulean Coast, Jagged Peak, Enir-Ilim).

**Core systems:** 8 attributes (Vigor, Mind, Endurance, Strength, Dexterity, Intelligence, Faith, Arcane); 10 starting classes; Ashes of War; Spirit Ashes; Great Runes; Talismans; crafting; weapon upgrade (Smithing / Somber stones); Scadutree Fragments (DLC scaling).

**Best settings:** PC is locked at 60 FPS. Turn off motion blur, and set the camera auto-adjust to Off. On consoles use performance mode.

**Story & endings (spoiler-gated):** 6 endings: Age of Fracture, Age of Stars, Lord of Frenzied Flame, Age of the Duskborn, Age of Order, Blessing of Despair. Key NPC questlines: Ranni, Fia, Goldmask, Millicent, Hyetta, Sellen, Alexander, Blaidd.

**Cheats & exploits:** No official cheats. PC online uses Easy Anti-Cheat: never mod while online.
- *Single-player exploits:* Mohgwyn Palace bird rune farm; Lenne's Rise / Bridge of Sacrifice early farms.
- *Mods (offline only):* Seamless Co-op (uses its own launcher, not the official servers).
- 🔒 Never link memory editors.

**Versions:** 1.02 → 1.16 (17 Oct 2024) → 1.16.1 (21 Aug 2025, bug fixes). Key balance patches: 1.04, 1.07, 1.10 (DLC), 1.12, 1.14.

**Official links:** en.bandainamcoent.eu/elden-ring · Steam app 1245620 · PlayStation Store · Xbox Store · @ELDENRING

**Page plan:** S, G, SC(6), ST(15), W(~120 incl. 165+ bosses grouped by region), B(30), C(3), V. ~190 pages.

#### 2. Elden Ring Nightreign 🔒 Online – no cheat section

| Fact | Detail |
|---|---|
| Developer / Publisher | FromSoftware / Bandai Namco |
| Released | 30 May 2025 · DLC *The Forsaken Hollows* 4 Dec 2025 ✅ (2 Nightfarers, 2 bosses, 1 Shifting Earth) |
| Platforms | PC, PS4, PS5, Xbox One, Xbox Series X\|S |
| Mode | Solo or 3-player co-op roguelike, ~40-min "expeditions" |

**Premise:** A standalone spin-off. Nightfarers race across Limveld over three in-game days, with the map shrinking each night, then face that expedition's Nightlord.

**Structure:** Hub (Roundtable Hold) → Limveld runs → 8 Nightlords ✅: Gladius (Tricephalos), Adel (Gaping Jaw), Gnoster (Sentient Pest), Maris (Augur), Libra (Creature of Night), Fulghor (Darkdrift Knight), Caligo (Fissure in the Fog), Heolstor (final, unlocks after beating others) + Everdark variants. "Shifting Earth" map events: Mountaintop, Crater, Rotted Woods, Noklateo.

**Nightfarers:** Wylder, Guardian, Ironeye, Duchess, Raider, Revenant, Recluse, Executor (+ DLC Scholar, Undertaker ✅).

**Core systems:** Relics (permanent loadout bonuses), Remembrance quests per character, weapon passives, night circle, Murk currency.

**Page plan:** S, G, SC(5), ST(10 Remembrances), W(8 Nightlords + map events), B(per Nightfarer × 3), V. ~60 pages.

**Links:** Official site · Steam app 2622380

#### 3. Dark Souls III

| Fact | Detail |
|---|---|
| Developer / Publisher | FromSoftware / Bandai Namco |
| Released | 24 Mar 2016 (JP), 12 Apr 2016 (WW) · DLC *Ashes of Ariandel* (2016), *The Ringed City* (2017) |
| Platforms | PC, PS4, Xbox One (plays on PS5/Series via back-compat) |
| Current version | 1.15 / 1.15.2 (2024 online fix) ⚠ |

**Premise:** You are an Unkindled, raised to bring the Lords of Cinder back to their thrones and link the dying First Flame.

**Structure:** Cemetery of Ash → Firelink Shrine → High Wall of Lothric → Undead Settlement → Road of Sacrifices → Farron Keep → Cathedral of the Deep → Catacombs of Carthus → Smouldering Lake → Irithyll of the Boreal Valley → Irithyll Dungeon → Profaned Capital → Anor Londo → Lothric Castle → Consumed King's Garden → Untended Graves → Archdragon Peak → Grand Archives → Kiln of the First Flame. DLC: Painted World of Ariandel; Dreg Heap, Ringed City.

**Endings:** To Link the Fire · The End of Fire · The Usurpation of Fire · Lord of Hollows.

**Exploits (offline):** the Old Wolf Curved Sword farm and the Grand Archives souls farms; the Pus of Man farm at Profaned Capital ⚠ verify.

**Page plan:** ~150 pages (W: 19 areas + 25 bosses + DLC).

#### 4. Lies of P

| Fact | Detail |
|---|---|
| Developer / Publisher | Round8 Studio (Neowiz) / Neowiz |
| Released | 19 Sep 2023 · DLC *Overture* 6 Jun 2025 ✅ (shadow-dropped at Summer Game Fest) |
| Platforms | PC, PS4, PS5, Xbox One, Xbox Series X\|S, macOS |

**Premise:** A dark retelling of Pinocchio, set in the Belle Époque city of Krat. Puppets have turned on humans, and P, a puppet who can lie, searches for Geppetto.

**Structure:** 12 chapters (Krat Central Station → Elysion Boulevard → Venigni Works → Malum District → Krat City Hall → Grand Exhibition → Barren Swamp → Rosa Isabelle Cathedral → Arche Abbey…) ⚠ confirm chapter names.

**Systems:** weapon blade + handle combination; Legion Arm; P-Organ upgrades; Fable Arts; the Lie / Truth dialogue choices that decide the ending.

**Endings:** Free from the Puppet String · Rise of P · Real Boy.

**Page plan:** ~100 pages.

---

### CRPG

#### 5. Baldur's Gate 3

| Fact | Detail |
|---|---|
| Developer / Publisher | Larian Studios |
| Released | PC 3 Aug 2023 · PS5 6 Sep 2023 · Xbox Series 7 Dec 2023 · macOS |
| Current version | Patch 8 (Apr 2025) + Hotfix #36 (26 Mar 2026, v1.800.801) ✅ final major patch done |
| Length | Main ~75 h · Completionist ~170 h |

**Premise:** An illithid tadpole infects you on a nautiloid ship. You crash-land on the Sword Coast and must find a cure before you turn into a mind flayer, while a cult of the "Absolute" spreads.

**Structure:**
- **Act 1:** Nautiloid → Wilderness → Druid Grove → Blighted Village → Underdark / Grymforge → Mountain Pass
- **Act 2:** Shadow-Cursed Lands → Last Light Inn → Moonrise Towers → Gauntlet of Shar
- **Act 3:** Rivington → Wyrm's Crossing → Lower City → Upper City → Netherbrain

**Systems:** D&D 5e rules; 12 classes, 46 subclasses (+12 in Patch 8); Origin companions (Astarion, Gale, Karlach, Lae'zel, Shadowheart, Wyll, Halsin, Minthara, Jaheira, Minsc); camp, romance, dice rolls; Honour Mode.

**Settings:** On PC, set FSR/DLSS to Quality. In Act 3, cap the frame rate and reduce crowd density on mid-range PCs.

**Cheats & exploits (single-player):**
- *Official:* none. Larian's Patch 7 added an in-game Mod Manager (mod.io).
- *Popular exploits:* stacking barrels; dipping weapons in fire; check every exploit against Hotfix #36 before publishing.

**Endings:** many outcomes, depending on companion fates, the Emperor / Orpheus choice, the Dark Urge, and Karlach.

**Links:** baldursgate3.game · Steam app 1086940 · Larian patch notes page

**Page plan:** ~240 pages (W: ~120 quests; B: 12 classes × 4 builds).

#### 6. Divinity: Original Sin 2 – Definitive Edition

| Fact | Detail |
|---|---|
| Developer / Publisher | Larian Studios |
| Released | 14 Sep 2017 · Definitive Edition 31 Aug 2018 |
| Platforms | PC, macOS, PS4, Xbox One, Switch, iPad |

**Premise:** You are a Sourcerer, captured and sent to Fort Joy. Divinity is gone, the Void is rising, and you fight to become the next Divine.

**Structure:** Prologue ship → Fort Joy (Act 1) → Reaper's Coast (Act 2) → Nameless Isle (Act 3) → Arx (Act 4).

**Systems:** Physical and Magic Armour; 12 schools of skills (incl. Summoning, Polymorph, Necromancer); surfaces and elements; Source points; Origin stories (Fane, Lohse, Red Prince, Sebille, Beast, Ifan).

**Cheats:** Game Master mode is official. PC mods come from Steam Workshop (Definitive Edition). Exploit: Lone Wolf builds.

**Page plan:** ~170 pages.

#### 7. Pillars of Eternity II: Deadfire

| Fact | Detail |
|---|---|
| Developer / Publisher | Obsidian Entertainment / Versus Evil |
| Released | 8 May 2018 PC · consoles 2020 |

**Premise:** Eothas, a god thought dead, has risen and wrecked your keep. You follow him across the Deadfire Archipelago by ship.

**Structure:** Port Maje → Neketaka → open archipelago islands → Ukaizo. DLC: Beast of Winter, Seeker Slayer Survivor, The Forgotten Sanctum.

**Systems:** multiclassing; turn-based mode (added in a patch); ship combat; factions (Huana, Príncipi, Royal Deadfire Company, Vailian Trading Company).

**Cheats (official, PC):** open the console with `~`, type `iroll20s` to enable cheats ✅ (same command turns them off; PC only, no console-version cheats); then e.g. `God`, `HealParty`, `AddExperienceToLevel X`, `UnlockAll`. Achievements stay disabled for that save even after you turn cheats off.

**Page plan:** ~130 pages.

#### 8. Disco Elysium – The Final Cut

| Fact | Detail |
|---|---|
| Developer | ZA/UM |
| Released | 15 Oct 2019 · Final Cut 30 Mar 2021 |
| Platforms | PC, macOS, PS4/PS5, Xbox, Switch |

**Premise:** You wake up in a hostel in Martinaise with total amnesia. You turn out to be a detective, and a man has been hanged in the backyard.

**Structure:** 5–6 in-game days; investigation threads (the hanged man, the Union strike, Evrart Claire, the Pale, the Insulindian Phasmid).

**Systems:** 24 skills in 4 attributes (Intellect, Psyche, Physique, Motorics); the Thought Cabinet; white and red skill checks; political vision quests.

**Cheats:** none official. Save-file editing is for PC only.

**Page plan:** ~90 pages (one page per skill + per thought).

---

### Action RPG

#### 9. The Witcher 3: Wild Hunt – Complete Edition

| Fact | Detail |
|---|---|
| Developer | CD Projekt Red |
| Released | 19 May 2015 · Next-gen update (v4.0) 14 Dec 2022 · v4.04 (2023) |
| Platforms | PC, PS4/PS5, Xbox One/Series, Switch |
| DLC | Hearts of Stone (2015), Blood and Wine (2016) |

**Premise:** Geralt of Rivia searches for his adopted daughter Ciri, who is hunted by the spectral Wild Hunt.

**Structure:** White Orchard → Vizima → Velen → Novigrad → Skellige → Kaer Morhen → Isle of Mists → final battle; DLC Oxenfurt / Toussaint.

**Systems:** Signs, alchemy, mutagens, the Gwent card game; next-gen adds a quest-tracking camera, an alternative signs mode and photo mode.

**Endings:** 3 for Ciri (Witcher, Empress, Ciri's death), plus world-state epilogues.

**Cheats (official, PC):** add `DBGConsoleOn=true` under `[General]` in `bin\config\base\general.ini` and in Documents\The Witcher 3\`dx12user.settings`. ⚠ Community-reported only: on v4.04 some players say the line is reset, so test it before publishing and offer the Nexus debug-console mod as the fallback. The console key depends on keyboard layout (`~` on US). Commands: `god`, `addmoney(1000)`, `levelup`, `additem('item')`.

**Page plan:** ~200 pages.

#### 10. Cyberpunk 2077 (+ Phantom Liberty)

| Fact | Detail |
|---|---|
| Developer | CD Projekt Red |
| Released | 10 Dec 2020 · v2.0 21 Sep 2023 · *Phantom Liberty* 26 Sep 2023 · v2.3 Jul 2025 · Switch 2 5 Jun 2025 |
| Platforms | PC, PS5, Xbox Series X\|S, Switch 2 (5 Jun 2025), macOS *Ultimate Edition* (17 Jul 2025, Apple silicon, 16 GB) ✅ |

**Premise:** V, a Night City mercenary, ends up with the digital ghost of rockerboy Johnny Silverhand in their head after a heist goes wrong, and has weeks to live.

**Structure:** Prologue (Streetkid, Corpo or Nomad lifepath) → Act 1 heist → Act 2 open city (Watson, Westbrook, City Center, Heywood, Pacifica, Santo Domingo, Badlands) → Point of No Return. *Phantom Liberty*: Dogtown.

**Systems:** v2.0 rewrote the perk trees (Body, Reflexes, Technical Ability, Intelligence, Cool); cyberware capacity; vehicle combat; Relic tree (DLC).

**Endings:** The Devil, The Star, The Sun, Temperance, Path of Least Resistance, the secret ending, and *Phantom Liberty*'s "The Tower".

**Cheats (PC):** the Cyber Engine Tweaks mod adds a console (single-player). There are no official codes.

**Page plan:** ~180 pages.

#### 11. Diablo IV 🔒 Online – no cheat section

| Fact | Detail |
|---|---|
| Developer / Publisher | Blizzard Entertainment |
| Released | 6 Jun 2023 · *Vessel of Hatred* 8 Oct 2024 · *Lord of Hatred* 28 Apr 2026 ✅ (Mephisto campaign, Skovos region, Paladin + Warlock ⚠ confirm Warlock) |
| Platforms | PC, PS4/PS5, Xbox One/Series |
| Model | Seasons roughly every 3 months |

**Premise:** Lilith, Daughter of Hatred, returns to Sanctuary. The expansion continues with Neyrelle and Mephisto in Nahantu.

**Structure:** Prologue → Acts I–VI + Epilogue across Fractured Peaks, Scosglen, Dry Steppes, Kehjistan, Hawezar; Nahantu (expansion).

**Classes:** Barbarian, Druid, Necromancer, Rogue, Sorcerer, Spiritborn (*Vessel of Hatred*), Paladin and Warlock (*Lord of Hatred*).

**Systems:** Paragon boards, Glyphs, Aspects, Uniques/Mythics, Pit, Infernal Hordes, Helltide, Season mechanics.

**Page plan:** ~160 pages (B: 6 classes × 5 builds each season); V updates every season.

#### 12. Path of Exile 2 🔒 Online – no cheat section

| Fact | Detail |
|---|---|
| Developer | Grinding Gear Games |
| Released | Early Access 6 Dec 2024 · **1.0 full release 11 Dec 2026, free to play** ✅ (adds remaining acts + Duelist) |
| Platforms | PC, PS5, Xbox Series X\|S |

**Premise:** Thirty years after the first game, an exile in Wraeclast fights a spreading corruption.

**Systems:** a shared 1,500-node passive tree; uncut skill gems and support gems; 12 classes with Ascendancies; crafting with currency orbs; the Atlas endgame.

**Page plan:** ~150 pages (B: Ascendancies × builds, updated each league).

#### 13. Monster Hunter Wilds 🔒 online parts – no cheats

| Fact | Detail |
|---|---|
| Developer / Publisher | Capcom |
| Released | 28 Feb 2025 · Update 1.041 (18 Feb 2026) = final base-game update ✅; a large expansion has been announced ⚠ confirm name and date |
| Platforms | PC, PS5, Xbox Series X\|S |

**Premise:** A Hunter guides a research expedition into the Forbidden Lands, following the "White Wraith" monster.

**Regions:** Windward Plains, Scarlet Forest, Oilwell Basin, Iceshard Cliffs, Ruins of Wyveria.

**Systems:** 14 weapon types (Great Sword, Long Sword, Sword & Shield, Dual Blades, Hammer, Hunting Horn, Lance, Gunlance, Switch Axe, Charge Blade, Insect Glaive, Light Bowgun, Heavy Bowgun, Bow); Focus Mode; Seikret mount; dual weapon loadout.

**Settings (PC):** the game is GPU-heavy. Turn on DLSS/FSR, set texture quality to fit your VRAM, and only use frame generation if you have 60+ base FPS.

**Page plan:** ~140 pages (one per monster + 14 weapon guides).

---

### JRPG

#### 14. Final Fantasy VII Rebirth

| Fact | Detail |
|---|---|
| Developer / Publisher | Square Enix |
| Released | PS5 29 Feb 2024 · PC 23 Jan 2025 · Switch 2 & Xbox Series X\|S 3 Jun 2026 ✅ |

**Premise:** The second part of the FFVII remake trilogy. Cloud and the party leave Midgar and chase Sephiroth across the world.

**Structure:** 14 chapters; regions Grasslands, Junon, Corel, Gongaga, Cosmo Canyon, Nibel, Meridian Ocean; Gold Saucer.

**Systems:** ATB + synergy abilities; materia; Queen's Blood card game; Chocobo races; Protorelics; Folios (party levels).

**Cheats:** none. On PC, Hard mode can be unlocked early with a mod (single-player).

**Page plan:** ~170 pages.

#### 15. Final Fantasy XVI

| Fact | Detail |
|---|---|
| Developer / Publisher | Square Enix (Creative Business Unit III) |
| Released | PS5 22 Jun 2023 · PC 17 Sep 2024 · Xbox Series X\|S 8 Jun 2025 ✅ |
| DLC | *Echoes of the Fallen* (Dec 2023), *The Rising Tide* (Apr 2024) |

**Premise:** In Valisthea, Clive Rosfield seeks revenge for his brother and uncovers the truth about the Mothercrystals and Eikons.

**Systems:** real-time combat, Eikon abilities (Phoenix, Garuda, Titan, Ramuh, Shiva, Odin, Bahamut, Leviathan), Timely accessibility rings, Active Time Lore.

**Page plan:** ~120 pages.

#### 16. Persona 5 Royal

| Fact | Detail |
|---|---|
| Developer / Publisher | Atlus / Sega |
| Released | JP 31 Oct 2019 · WW 31 Mar 2020 · PC/Xbox/Switch 21 Oct 2022 |

**Premise:** A student on probation in Tokyo becomes the leader of the Phantom Thieves, who change corrupt adults' hearts by stealing from their Palaces.

**Palaces:** Kamoshida, Madarame, Kaneshiro, Futaba, Okumura, Niijima, Shido, Mementos depths, Maruki (Royal-only third semester).

**Systems:** a day-by-day calendar; Confidants (social links); Persona fusion in the Velvet Room; Baton Pass; Showtimes; Will Seeds.

**Key guide:** a day-by-day calendar guide covering April to February. This is the biggest traffic page.

**Cheats:** none. Exploit: Reaper / Mementos money farming.

**Page plan:** ~220 pages.

#### 17. Persona 3 Reload

| Fact | Detail |
|---|---|
| Developer / Publisher | Atlus / Sega |
| Released | 2 Feb 2024 · *Episode Aigis – The Answer* 10 Sep 2024 |
| Platforms | PC, PS4/PS5, Xbox One/Series · Switch 2 23 Oct 2025 ✅ |

**Premise:** Transfer student, Dark Hour, the tower Tartarus; SEES fights Shadows across a school year.

**Structure:** Tartarus blocks (Thebel, Arqa, Yabbashah, Tziah, Harabah, Adamah); full-moon boss operations each month.

**Systems:** Social Links, Theurgy, Persona fusion, Linked Episodes.

**Page plan:** ~180 pages.

#### 18. Metaphor: ReFantazio

| Fact | Detail |
|---|---|
| Developer / Publisher | Studio Zero (Atlus) / Sega |
| Released | 11 Oct 2024 |
| Platforms | PC, PS4, PS5, Xbox Series X\|S |

**Premise:** After the king is assassinated, a royal tournament decides the next ruler. The protagonist enters it to break a curse on the prince.

**Systems:** Archetypes (40+, inherited skills), Followers (social links), calendar, Gauntlet Runner travel, Synthesis attacks.

**Page plan:** ~150 pages.

#### 19. Dragon Quest XI S: Echoes of an Elusive Age – Definitive Edition

| Fact | Detail |
|---|---|
| Developer / Publisher | Square Enix |
| Released | Switch Sep 2019 · PC/PS4/Xbox Dec 2020 |

**Premise:** The Luminary is reborn and branded a "Darkspawn" by the kingdom, and journeys to uncover the truth about the World Tree.

**Systems:** Pep powers, Fun-Size Forge, 2D mode, character stories; Draconian Quest (optional self-imposed challenge modes).

**Exploits:** the Metal Slime XP farm; Fun-Size Forge money loops.

**Page plan:** ~160 pages.

#### 20. Clair Obscur: Expedition 33

| Fact | Detail |
|---|---|
| Developer / Publisher | Sandfall Interactive / Kepler Interactive |
| Released | 24 Apr 2025 |
| Platforms | PC, PS5, Xbox Series X\|S |

**Premise:** Every year the Paintress paints a number, and everyone of that age vanishes in the Gommage. Expedition 33 sets out to stop her before she paints "33".

**Structure:** Prologue + Acts I–III. ✅ Prologue Lumière; Act 1 Spring Meadows, Flying Waters, Ancient Sanctuary, Gestral Village; Act 2 Forgotten Battlefield, Monolith Peak, Old Lumière; Act 3 Sacred River, The Reacher, Endless Night Sanctuary, Painting Workshop, Flying Manor, Renoir's Drafts; optional Root of All Evil (via Verso's Drafts).

**Systems:** turn-based combat with real-time dodge and parry; Pictos and Lumina; character-specific mechanics.

**Page plan:** ~120 pages.

---

### MMO / Live service 🔒 Online – no cheat sections

#### 21. Final Fantasy XIV Online

- **Facts:** Square Enix. A Realm Reborn 2013 → *Heavensward*, *Stormblood*, *Shadowbringers*, *Endwalker*, *Dawntrail* (7.0, Jul 2024) → 7.4 (16 Dec 2025) → 7.5 *Trail to the Heavens* (28 Apr 2026) ✅. Next expansion **8.0 *Evercold*: 23 Feb 2027** (early access 19 Feb) ✅. Switch 2 version out 4 Aug 2026.
- **Platforms:** PC, macOS, PS4/PS5, Xbox Series. A free trial covers the game up to level 70.
- **Pages:** jobs (21) with rotations, an MSQ story recap per expansion, dungeons, trials, raids, crafting/gathering, the patch timeline. ~250 pages.

#### 22. Genshin Impact

- **Facts:** HoYoverse, 28 Sep 2020, free-to-play. Version cycle about 6 weeks; regions Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, Nod-Krai (Luna versions), Snezhnaya (7.0, Aug 2026). Current **7.2 *Hour of Ruin*** (4 Nov 2026); **7.3 on 16 Dec 2026** ✅.
- **Pages:** a build per character, banner history, Archon Quest recaps by region, Spiral Abyss / Imaginarium Theater per cycle, events. ~250 pages.

#### 23. Honkai: Star Rail

- **Facts:** HoYoverse, 26 Apr 2023. Worlds: Herta Space Station, Jarilo-VI, the Xianzhou Luofu, Penacony, Amphoreus, then 4.x worlds. Current **4.7** (10–11 Nov 2026); **4.8 on 22–23 Dec 2026** (Zenless Zone Zero collab) ✅.
- **Pages:** character builds, Path explanations, Memory of Chaos / Pure Fiction / Apocalyptic Shadow per cycle, Trailblaze story recaps. ~220 pages.

#### 24. The Elder Scrolls Online

- **Facts:** ZeniMax Online, 2014. Annual chapters until *Gold Road* (2024). From **2 Apr 2026** seasons (Season Zero *Dawn and Dusk*), quarterly updates, all content free for owners, plus the Tamriel Tomes battle pass ✅. A return to Skyrim is planned for early 2027.
- **Pages:** class builds, zone story recaps, a chronological story order guide, dungeons, trials. ~200 pages.

---

### Tactics

#### 25. Fire Emblem: Three Houses

| Fact | Detail |
|---|---|
| Developer / Publisher | Intelligent Systems & Koei Tecmo / Nintendo |
| Released | 26 Jul 2019 (Switch) · DLC *Cindered Shadows* 2020 |

**Premise:** You are a mercenary turned professor at Garreg Mach Monastery, teaching one of three houses. War comes five years later.

**Routes:** Crimson Flower (Black Eagles, Edelgard), Azure Moon (Blue Lions), Verdant Wind (Golden Deer), Silver Snow (Church).

**Systems:** teaching and skill levels, class certification, supports, recruitment, combat arts, Divine Pulse.

**Page plan:** ~180 pages (per-route chapter walkthroughs).

#### 26. Triangle Strategy

| Fact | Detail |
|---|---|
| Developer / Publisher | Square Enix / Artdink |
| Released | Switch 4 Mar 2022 · PC Oct 2022 · Meta Quest 2023 |

**Premise:** Serenoa Wolffort leads House Wolffort through a war over salt and iron. Big decisions are made by a vote of conviction.

**Systems:** the Scales of Conviction vote; Convictions (Utility, Morality, Liberty); Exploration persuasion; elevation and facing in combat.

**Endings:** 4, including the Golden Route (true ending) ✅. Collect all Golden Route flags through fixed choices, decided in Chapter 17. Possible on the first run; recruits Avlora. NG+ shows Conviction values.

**Page plan:** ~110 pages.

#### 27. Unicorn Overlord

| Fact | Detail |
|---|---|
| Developer / Publisher | Vanillaware / Atlus (Sega) |
| Released | 8 Mar 2024 |
| Platforms | PS4, PS5, Xbox Series, Switch |

**Premise:** Prince Alain leads a liberation army to free Fevrith from the Zenoiran Empire.

**Systems:** unit tactics (if / then priority rules), 60+ characters, class promotions, Rapport, Valor skills, town restoration.

**Page plan:** ~150 pages (one tactics page per class).

---

### Cozy RPG

#### 28. Stardew Valley

| Fact | Detail |
|---|---|
| Developer | ConcernedApe |
| Released | 26 Feb 2016 · **1.6** PC 19 Mar 2024, consoles/mobile Nov 2024 |
| Platforms | PC, macOS, Linux, PS4, Xbox, Switch, iOS, Android |

**Premise:** You inherit your grandfather's farm in Pelican Town and leave your office job to start over.

**Systems:** farming by season, mines (120 floors) + Skull Cavern, Community Center bundles vs JojaMart, 12 marriage candidates, fishing, skills, Ginger Island.

**Cheats & exploits:**
- *Official secret codes:* none. Do not publish the old naming-trick 'codes'; they don't work in current versions.
- *Single-player mods* from Nexus Mods via SMAPI (the CJB Cheats Menu works with SMAPI).
- *Exploits:* the ancient fruit / starfruit keg money loop; the Skull Cavern staircase strategy.

**Page plan:** ~200 pages (villager pages, bundle checklist, crop profit calculator).

---

### Indie

#### 29. Undertale

| Fact | Detail |
|---|---|
| Developer | Toby Fox |
| Released | 15 Sep 2015 · consoles 2017–2018 |
| Platforms | PC, macOS, Linux, PS4, PS Vita, Switch, Xbox |

**Premise:** A child falls into the Underground, a land of monsters, and can choose to spare or fight everyone they meet.

**Routes:** Pacifist (True Pacifist), Neutral (many variations), Genocide.

**Areas:** Ruins → Snowdin → Waterfall → Hotland / CORE → New Home → True Lab.

**Cheats:** none official. PC save files (`file0`, `undertale.ini`) can be edited; warn readers that the game "remembers".

**Page plan:** ~80 pages.

#### 30. Hades II

| Fact | Detail |
|---|---|
| Developer | Supergiant Games |
| Released | Early Access May 2024 · **1.0 on 25 Sep 2025** (PC, Switch, Switch 2) · PS5 and Xbox Series X\|S + Game Pass 14 Apr 2026 ✅ (120 FPS) |

**Premise:** Melinoë, Princess of the Underworld, trains as a witch to defeat Chronos, the Titan of Time.

**Routes:** the Underworld (Erebus, Oceanus, Fields of Mourning, Tartarus) and the Surface (Ephyra, Rift of Thessaly, Mount Olympus).

**Systems:** Nocturnal Arms (weapons) with Aspects, Boons from Olympians, Arcana cards, Hexes, Fear (Vows), Incantations at the Cauldron.

**Cheats:** **God Mode is an official built-in option** (damage resistance grows each death). Publish a page on how to turn it on.

**Page plan:** ~120 pages (one page per Boon god, weapon Aspect builds).

---

### Launch checklist per hub (copy for each game)

- [ ] Official links opened; version, platforms and price confirmed (date it)
- [ ] 30+ screenshots captured by the team (alt text, WebP, credit)
- [ ] Start here, Gameplay & settings and 5 Screens pages written
- [ ] Story overview + spoiler-gated full recap
- [ ] Versions page with the last 3 patches linked to official notes
- [ ] Cheat section follows the policy (official / single-player only)
- [ ] Named author + "Tested on vX, platform, date" badge
- [ ] Schema: VideoGame, HowTo, FAQPage, Review


---

# Part 3: Walkthroughs (30 games)

## Elden Ring (+ Shadow of the Erdtree): stage-by-stage walkthrough (text draft)

> **Status: DRAFT, verify in-game.** Written 9 Dec 2026 against version 1.16.1. Every stage page needs an editor to play through it, confirm each step, add screenshots and sign the "Tested on" badge before publishing. Lines marked ⚠ are the ones most likely to need correction.
>
> **Copyright:** all text here is original. Use the map links in the last section for reference only; never copy their images or tables onto IRPGUniverse.

### How each stage page is laid out

Every region section below has the same parts, which map one-to-one onto the page template:

- **At a glance:** recommended level, the order to do it in, and what you can miss
- **Sites of Grace:** the main ones, in route order
- **Route:** numbered steps
- **Bosses:** required vs optional
- **Key items:** the ones worth the detour
- **NPC quest steps:** what happens in this region
- **Missables:** things you can lose for good

**Recommended level** assumes a balanced build with weapons upgraded on schedule. Add 10–15 levels for a first blind playthrough.

---

### Stage 0: Prologue, Stranded Graveyard & Chapel of Anticipation

**At a glance:** Level 1–10 · 15 min · Missable: nothing permanent.

**Route:**
1. Pick your class and Keepsake. The Golden Seed (one extra flask use) is the safest Keepsake.
2. In the Chapel of Anticipation, fight the Grafted Scion. You're meant to lose; dying sends you on.
3. You wake in the Stranded Graveyard. Follow the path to the Cave of Knowledge grace for the tutorial (optional; it teaches guarding, jumping and Spirit Ashes).
4. Cross the main room and take the lift up to the Church of Elleh in Limgrave.

**Bosses:** Grafted Scion (scripted loss), Soldier of Godrick (tutorial, optional).

**Tip for the page:** say clearly that losing to the Grafted Scion is intended. First-time players often assume they've failed.

---

### Stage 1: Limgrave

**At a glance:** Level 1–30 · 4–8 h · Grace hubs: The First Step, Church of Elleh, Gatefront, Agheel Lake North, Murkwater Cave.

**Route:**
1. **The First Step:** meet White Mask Varré. Go to the Church of Elleh, then rest: Melina appears after your third Site of Grace and gives you Torrent (the spirit steed) and the ability to level up.
2. **Church of Elleh:** buy the Crafting Kit and a Torch from Merchant Kalé. At night, Renna (Ranni) gives you the Spirit Calling Bell at the church. Spirit Ashes need this bell.
3. **Gatefront Ruins:** clear the camp. The Map: Limgrave, West sits on the stele beside the Gatefront grace. The Flail and the Whetstone Knife (Ashes of War) are in the camp cellar.
4. **Agheel Lake:** a Flying Dragon Agheel fight (optional, easier on Torrent).
5. **Murkwater Cave:** an early dungeon with Patches. Spare him for a merchant.
6. **Stormhill:** take the Stormhill Shack grace, then follow the path to Margit (Stage 2).
7. **East Limgrave:** Mistwood (Blaidd's howl quest begins), Fort Haight (Dectus Medallion, Left half), Third Church of Marika (a Flask of Wondrous Physick).

**Bosses (optional unless marked):**
- Margit, the Fell Omen: required, at the Stormveil gate.
- Tree Sentinel (near the Church of Elleh): come back at level 20+.
- Field bosses: Night's Cavalry, Bloodhound Knight Darriwil (Forlorn Hound Evergaol), Erdtree Avatar (Minor Erdtree).
- Dungeon bosses: Stranded Graveyard catacombs (Fringefolk Hero's Grave, Ulcerated Tree Spirit), Coastal Cave (Demi-Human Chiefs), Groveside Cave (Beastman), Murkwater Cave (Patches).

**Key items:**
- Flask of Wondrous Physick (Third Church of Marika)
- Golden Seeds at the Minor Erdtrees and Stormhill
- Lordsworn's Greatsword (Gatefront)
- Dectus Medallion (Left) at Fort Haight

**NPCs:** White Mask Varré · Merchant Kalé · Roderika (Stormhill Shack, gives a Spirit Jellyfish ash) · Blaidd (the "half-wolf" quest starts at Mistwood) · Alexander (stuck in the ground on the cliff south-east of the Saintsbridge grace, near Agheel Lake North ✅; hit him from behind until he pops out).

**Missables:** Roderika's later questline. Talk to her at Stormhill before you clear Stormveil, so she moves to the Roundtable Hold.

---

### Stage 2: Stormveil Castle (legacy dungeon)

**At a glance:** Level 25–40 · 2–3 h · Grace: Castleward Tunnel, Margit's gate, Gateside Chamber, Stormveil Cliffside, Rampart Tower, Liftside Chamber, Secluded Cell.

**Route:**
1. **Margit, the Fell Omen:** at the gate. Summon the Spirit Ashes, and use Margit's Shackle from Patches or the Murkwater Cave merchant to stun him twice.
2. **Two ways in:** the front gate (dangerous ballistas) or Gostoc's side path (the recommended route, through the Gateside Chamber).
3. **Climb the cliffside path** to the Rampart Tower and Liftside Chamber.
4. **Rooftops** to the Secluded Cell, where Nepheli Loux is (later questline).
5. **Godrick the Grafted:** at the Godrick grace. He has a dragon-arm second phase. Summon Nepheli if she's available.

**Bosses:** Margit (required), Godrick (required for the main path), Ulcerated Tree Spirit (the castle basement, optional), Lion Guardian (optional), the Crucible Knight in the Stormhill Evergaol (optional, outside).

**Key items:** Godrick's Great Rune ✅: activate it at the Divine Tower of Limgrave, which unlocks after Godrick. Either take the waygate at Stormveil (touch the portal at the top) or cross Limgrave Tower Bridge from the castle's main entrance, ride the lift and use the rune between the two giant fingers. Also: Golden Seed, Hookclaws.

**Missables:** Gostoc steals runes if you rest at the Gateside Chamber. Watch your rune count.

---

### Stage 3: Weeping Peninsula (optional region)

**At a glance:** Level 20–35 · 3–5 h.

**Route:**
1. From Limgrave, cross the Bridge of Sacrifice south.
2. **Castle Morne:** Edgar's questline (Irina's letter starts at the bridge). Boss: Leonine Misbegotten.
3. **Ailing Village and the Minor Erdtree:** Erdtree Avatar.
4. **Tombsward Catacombs** and the Impaler's Catacombs ⚠ confirm both in-game.
5. **Castle Morne Rampart:** the Map: Weeping Peninsula stele is on the road just south of the Castle Morne Rampart grace ✅.

**Bosses:** Leonine Misbegotten (Castle Morne), Erdtree Avatar, Ancient Hero of Zamor (Weeping Evergaol), Night's Cavalry (Castle Morne Rampart, night), Cemetery Shade (Tombsward Catacombs).

**Key items:** Grafted Blade Greatsword (Castle Morne), Golden Seed.

**NPCs:** Irina and Edgar (starts at the Bridge of Sacrifice). Irina's quest ends badly if you go to Castle Morne before talking to her father.

---

### Stage 4: Liurnia of the Lakes

**At a glance:** Level 35–60 · 8–12 h · Big, open lake region. Reached from Stormveil's back exit (Lake-Facing Cliffs grace).

**Route:**
1. **Lake-Facing Cliffs:** you arrive here from Stormveil's back exit. Sorcerer Rogier is in Stormveil Castle, then moves to the Roundtable Hold's east balcony after Godrick ✅. Sorceress Sellen is in Waypoint Ruins (Limgrave).
2. **Liurnia Lake Shore:** Map: Liurnia, East is the first fragment you reach in Liurnia, guarded by a few enemies ✅.
3. **Glintstone Key** ✅: on a small island west of the academy, reached on horseback west from the South Raya Lucaria Gate through the shallow lake. It's on a corpse against the rock behind Glintstone Dragon Smarag. You can sneak in and out without fighting it. Map: Liurnia, North is at the edge of Academy Gate Town ✅.
4. **Raya Lucaria Academy (Stage 5).**
5. **Northern Liurnia:** Caria Manor and Three Sisters (Ranni's Rise: Ranni's quest begins).
6. **Bellum Highway** east to the Grand Lift of Dectus and Altus (needs both Dectus Medallion halves); alternative: Ruin-Strewn Precipice (north) to Altus.

**Bosses:**
- Required for progress: Rennala (Stage 5). Magma Wyrm Makar blocks the end of the Ruin-Strewn Precipice, the optional route to Altus that skips the Grand Lift of Dectus ✅.
- Optional: Royal Knight Loretta (Caria Manor), Glintstone Dragon Smarag, Red Wolf of Radagon (academy), Royal Revenant (Kingsrealm Ruins), Adan (Malefactor's Evergaol), Bols (Cuckoo's Evergaol), Alecto (Ringleader's Evergaol), Tibia Mariner, Night's Cavalry and others.

**Key items:** Carian Regal Scepter (Rennala), Cerulean Amber Medallion, Golden Seeds, Glintstone Key (Academy).

**NPCs:** Ranni (Three Sisters), Blaidd, Iji, Seluvis (Ranni's Rise), Sellen (moves to the academy), Thops (Church of Irith), Rya (Boilprawn Shack, starts Volcano Manor), Hyetta (the Lake-Facing Cliffs, Fia's / Frenzied Flame route).

**Missables:** Rya's necklace ✅: buy it from Blackguard Big Boggart at the Boilprawn Shack for 1,000 runes (or kill him), then return it to Rya for the Volcano Manor invitation. Thops' quest needs the Academy Glintstone Key (the second one, which drops in the Church of the Cuckoo rafters after Red Wolf).

---

### Stage 5: Academy of Raya Lucaria (legacy dungeon)

**At a glance:** Level 40–60 · 2–3 h.

**Route:**
Order confirmed against guides ✅:
1. **Main Academy Gate:** use the Glintstone Key.
2. **Church of the Cuckoo.**
3. **Schoolhouse Classroom**, then the Schoolhouse Library.
4. **Red Wolf of Radagon** (required): its arena holds the Debate Parlor grace. Drops a Memory Stone.
5. **Debate Parlor** → the rooftops.
6. **Rennala, Queen of the Full Moon**, in the Raya Lucaria Grand Library at the academy's north end. In phase 1, hit the students glowing yellow to break her shield.

**Rewards:** Great Rune of the Unborn, the Remembrance of the Full Moon Queen, Carian Regal Scepter. Rennala then lets you respec (needs Larval Tears).

---

### Stage 6: Caelid & Dragonbarrow

**At a glance:** Level 50–70 (Dragonbarrow 70–90) · 6–10 h · Scarlet Rot everywhere: carry Preserving Boluses.

**Route:**
1. Ride east out of East Limgrave into Caelid; the Smoldering Church sits at Caelid's western edge ⚠ confirm the entry road.
2. **Map: Caelid** ✅: at the fork in the road east of Rotview Balcony (Caelid Highway South).
3. **Sellia, Town of Sorcery:** light the 3 braziers to break the blue barrier over the town ✅; the Sellia Backstreets grace is behind it.
4. **Redmane Castle:** the Radahn Festival starts ✅ when you rest at a Site of Grace on the Altus Plateau (not Volcano Manor), or by progressing Ranni's questline. While it's active, some NPCs and doors are blocked until Radahn falls. Talk to Jerren at Redmane Castle.
5. **Radahn, Starscourge:** in Wailing Dunes. Summon all NPCs (Alexander, Blaidd and others).
6. **Dragonbarrow:** Bestial Sanctum (Gurranq, Deathroot quest), Lenne's Rise, and the Divine Tower of Caelid.

**Bosses:** Starscourge Radahn (required later for the Nokron path), Commander O'Neil (Swamp of Aeonia), Decaying Ekzykes (dragon), Magma Wyrm (Gael Tunnel), Night's Cavalry, Putrid Avatar, Elder Dragon Greyoll (Dragonbarrow).

**Key items:** Meteorite Staff (Street of Sages Ruins), Rock Sling sorcery, the Moonveil katana (Gael Tunnel), Golden Seeds, Somber Smithing Stones.

**Missables:** Radahn's festival removes the arena for good once won. Kill him before the Mountaintops if you want Jerren's summon.

---

### Stage 7: Altus Plateau & Mt. Gelmir

**At a glance:** Level 60–80 · 8–12 h · Reach it via the Grand Lift of Dectus (both medallion halves) or the Ruin-Strewn Precipice (Liurnia north).

**Route:**
1. **Altus Plateau:** the Abandoned Coffin, Windmill Village, Shaded Castle (Elemer of the Briar).
2. **Mt. Gelmir:** Volcano Manor (Rya's quest leads here; Tanith's assassination contracts).
3. **Toward the capital:** the Sealed Tunnel is a minor dungeon near Windmill Village on the Altus Plateau ✅, not in Leyndell. The Map: Altus Plateau is near the Altus Highway Junction / Outer Wall area (guides disagree on which ⚠).
4. **Draconic Tree Sentinel** guards the capital gate.

**Bosses:**
- Volcano Manor: Godskin Noble (optional) and Rykard, Lord of Blasphemy, a remembrance boss. Use the Serpent-Hunter spear, which is in the boss arena.
- Others: Magma Wyrm Makar (Precipice), Godefroy the Grafted (Golden Lineage Evergaol), Ancient Dragon Lansseax, Elemer of the Briar (Shaded Castle), Draconic Tree Sentinel (capital gate), Full-Grown Fallingstar Beast.

**Key items:** Great Rune of Rykard, Golden Seeds, Somber Smithing Stones.

**NPCs:** Rya / Tanith / Bernahl (Volcano Manor contracts), Corhyn and Goldmask (Altus, Goldmask quest), Diallos, the Mausoleum Knight.

---

### Stage 8: Leyndell, Royal Capital (legacy dungeon)

**At a glance:** Level 80–100 · 3–5 h · Needs **two Great Runes** to enter.

**Route:**
1. **Outer Wall:** Draconic Tree Sentinel, then the Outer Wall Phantom Tree grace.
2. **Map: Leyndell, Royal Capital** ✅: next to the Outer Wall Phantom Tree grace, east of the two Tree Sentinels.
3. **The sewers** (Subterranean Shunning-Grounds): optional, leads to Mohg, the Omen.
4. **Erdtree Sanctuary:** route over the roofs.
5. **Elden Throne:** Godfrey, First Elden Lord (golden shade), then Morgott, the Omen King. Morgott is required.

**Bosses:** Morgott (required), Godfrey (shade, required), Mohg, the Omen (sewers, optional). Crucible Knight & Crucible Knight Ordovis are in Auriza Hero's Grave, outside the capital ✅.

**Key items:** the Remembrance of the Omen King, Morgott's Great Rune.

**NPCs:** Melina leads you to the Forge of the Giants after Morgott. Goldmask questline continues.

---

### Stage 9: Mountaintops of the Giants & Consecrated Snowfield

**At a glance:** Level 100–120 · 5–8 h · Reached via the Forbidden Lands and the Grand Lift of Rold (needs the Rold Medallion from Melina).

**Route:**
1. **Forbidden Lands:** Black Blade Kindred.
2. **Grand Lift of Rold** to the Mountaintops.
3. **Castle Sol:** Commander Niall (optional; gives the Haligtree Secret Medallion, Right half).
4. **Fire Giant** at the Forge approach (required).
5. **Forge of the Giants:** Melina leaves you here. The Lord of Frenzied Flame ending ✅ comes from the Three Fingers at the bottom of the Subterranean Shunning-Grounds (Leyndell sewers). You must be fully unequipped to pass the Frenzied Flame Proscription door. Meeting them before the Forge adds an extra Melina scene; meeting them after means Melina leaves you for good.
6. **Consecrated Snowfield** (optional; needs both Haligtree Secret Medallion halves, the left from Albus in Liurnia's Village of the Albinaurics).

**Bosses:** Fire Giant (required), Commander Niall, Borealis, the Freezing Fog (dragon), Death Rite Bird, Great Wyrm Theodorix.

**Missables:** the Forge burns the Erdtree, and Leyndell changes into Ashen Capital. Finish Leyndell side content (Goldmask, Seluvis) before burning.

---

### Stage 10: Crumbling Farum Azula (legacy dungeon)

**At a glance:** Level 110–130 · 3–4 h.

**Route:** Godskin Duo (required) → Beside the Great Bridge → Maliketh, the Black Blade (required; destroys the Rune of Death).

**Bosses:** Godskin Duo, Dragonlord Placidusax (optional ✅: from the Beside the Great Bridge grace, go back and take the lift all the way down, head west down the steps, through a building to an outside area, and you're transported to his arena), Maliketh.

---

### Stage 11: Leyndell, Ashen Capital → Elden Throne (final)

**Route:** Sir Gideon Ofnir (required) → Godfrey, First Elden Lord / Hoarah Loux (required) → Radagon of the Golden Order + the Elden Beast (final).

**Ending choice:** decided at the Elden Throne after Radagon and the Elden Beast. See the Endings page for the six endings and their quest requirements.

---

### Optional legacy areas

#### Miquella's Haligtree & Elphael (Level 120–150)
- **Route:** Consecrated Snowfield → Ordina, Liturgical Town (Evergaol puzzle) → Haligtree branches → Elphael, Brace of the Haligtree.
- **Bosses:** Loretta, Knight of the Haligtree; Malenia, Blade of Miquella. Malenia is the hardest base-game boss: summon the Mimic Tear.

#### Caria Manor & Ranni's questline
- Covered as quest steps in Stage 4. The full questline runs through Nokron, Ainsel River, Lake of Rot, Moonlight Altar and Cathedral of Manus Celes.

#### Underground: Siofra River, Ainsel River, Nokron, Deeproot Depths, Lake of Rot
- **Siofra River** ✅: the Siofra River Well lift in Mistwood, just north of the Minor Erdtree. Ancestor Spirit boss; Dragonkin Soldier.
- **Nokron, Eternal City:** opens after Radahn's star falls. Mimic Tear and Regal Ancestor Spirit; Fingerslayer Blade (Ranni's quest).
- **Ainsel River** ✅: the Ainsel River Well lift in eastern Liurnia (Ainsel River Well Depths grace at the bottom). Dragonkin Soldier of Nokstella; leads to the Lake of Rot and Astel, Naturalborn of the Void.
- **Deeproot Depths:** Fia's Champions, Lichdragon Fortissax (Fia's quest), and Crucible Knight Siluria (near The Nameless Eternal City grace; drops Siluria's Tree) ✅.
- **Mohgwyn Palace:** via the White Mask Varré quest (bloody finger) or the Consecrated Snowfield waygate. Mohg, Lord of Blood. The bird rune farm sits on the stairs here.

---

### Shadow of the Erdtree DLC (Land of Shadow)

**Requirements:** defeat Starscourge Radahn and Mohg, Lord of Blood, then touch the withered arm in Mohgwyn Palace.

**Progression note:** the Scadutree Fragment level matters more than rune level. Aim for **Blessing 10+ before Messmer and 15–20 for the final boss**.

| Stage | Main route | Key bosses |
|---|---|---|
| Gravesite Plain | Arrival, Belurat Tower Settlement | Divine Beast Dancing Lion (required) |
| Castle Ensis | Cross to Scadu Altus | Rellana, Twin Moon Knight (required) |
| Scadu Altus | Moorth Ruins, Bonny Village, Ruined Forge areas | Commander Gaius (optional), Golden Hippopotamus (Shadow Keep) |
| Shadow Keep | Main Plaza → Church District → Specimen Storehouse (lift) ✅ | Messmer the Impaler (required; his flame burns the seal) |
| Rauh Base / Ancient Ruins of Rauh | Church of the Bud | Romina, Saint of the Bud (required) |
| Abyssal Woods / Midra's Manse | Optional | Midra, Lord of Frenzied Flame |
| Cerulean Coast / Finger Ruins | Optional | Putrescent Knight, Metyr |
| Jagged Peak | Optional (dragon area) | Bayle the Dread |
| Enir-Ilim | Final | Promised Consort Radahn (final) |

**Scadutree Fragments:** 50 in total. Crosses of Miquella mark many fragments.
**Revered Spirit Ash:** 25 in total, found in the Land of Shadow.

---

### Map data

#### In-game map fragments (base game)

Each region's map is a "Map Fragment" collected from a stele (pillar), except the underground maps, which are found on corpses. Most guides list **19 base-game fragments**. The DLC has its own set, which reveal the Land of Shadow.

| Region | Fragment | Where (summary) |
|---|---|---|
| Limgrave | West | Stele beside the Gatefront grace |
| Limgrave | East | Mistwood area, east of the first Limgrave fragment ⚠ confirm exact stele |
| Weeping Peninsula | — | Road just south of Castle Morne Rampart grace ✅ |
| Liurnia | East / North / West | East: first one on entering Liurnia, near Liurnia Lake Shore ✅ · North: edge of Academy Gate Town ✅ · West: ⚠ confirm |
| Caelid | — | Road fork east of Rotview Balcony (Caelid Highway South) ✅ |
| Dragonbarrow | — | Along the road east of the Dragonbarrow West grace, south of the Divine Tower of Caelid ✅ |
| Altus Plateau | — | Guides disagree: Altus Highway Junction or Outer Wall Phantom Tree area ⚠ |
| Mt. Gelmir | — | Down the slope from the peak, guarded by a giant severed hand ✅ |
| Leyndell | — | Beside the Outer Wall Phantom Tree grace, east of the two Tree Sentinels ✅ |
| Mountaintops of the Giants | West / East | East: near Giant's Gravepost grace, across the chain south of the fortress ✅ · West: ⚠ confirm |
| Consecrated Snowfield | — | Short ride north across the river from the Inner Consecrated Snowfield grace ✅ |
| Siofra River | — | Corpse on the right of the stairs approaching the grace ✅ |
| Ainsel River | — | Corpse in a columned structure in the south-west ✅ |
| Deeproot Depths | — | Corpse in a gazebo in the middle of the city area ✅ |
| Mohgwyn Palace (Dynasty Mausoleum) | — | Stone ruin just before the Mohgwyn Dynasty Mausoleum grace ✅ |
| Lake of Rot | — | Corpse at the lake's edge, entering from Nokstella ✅ |

Several locations above are summaries from memory: confirm each with your own play.

#### Reference maps to link (do not copy)

- **PC Gamer:** [All Elden Ring map fragment locations](https://www.pcgamer.com/elden-ring-map/)
- **GamesRadar:** [All map fragment locations](https://www.gamesradar.com/elden-ring-map-fragments) · [Shadow of the Erdtree fragments](https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-map-fragments)
- **Windows Central:** [All Map Fragment locations](https://www.windowscentral.com/elden-ring-all-map-fragment-locations)
- **TechRadar:** [Complete list of map fragment locations](https://techradar.com/how-to/elden-ring-map-where-to-find-all-of-the-map-fragments)

Interactive community maps (Fextralife, MapGenie) can be linked from "Further reading". Don't embed or copy their maps.

#### Making IRPGUniverse's own maps

For each stage page:
1. Take an in-game map screenshot after collecting the fragment (your own screenshot of the game's map is fine as commentary).
2. Overlay numbered markers matching the walkthrough steps: grace (◆), boss (☠), key item (★), NPC (●).
3. Export as WebP with alt text "Elden Ring [region] map with numbered walkthrough points".


---

## Elden Ring Nightreign: expedition-by-expedition walkthrough (text draft)

> **Status: DRAFT, verify in-game.** Written 9 Dec 2026, from knowledge, not fact-checked yet. ⚠ = check first. 🔒 Online game: no cheat section.

### How a run works (the "stage" in Nightreign)

Every expedition follows the same three-day loop on Limveld. Each day is a stage:

| Stage | What happens | Goal |
|---|---|---|
| **Day 1** | Drop onto Limveld. Rain of the Night shrinks the map in circles. | Clear churches (flask charges), forts and camps; reach level 5–7. |
| **Day 1 night boss** | The circle closes on a random night boss. | Beat it to start Day 2. |
| **Day 2** | New map events open; a Shifting Earth event may appear. | Reach level 10–12; get one strong weapon and passives. |
| **Day 2 night boss** | Harder night boss. | Beat it to reach Day 3. |
| **Day 3** | Teleport to the Nightlord's arena. | Defeat the expedition's Nightlord. |

**Weekly loop tip:** every run grants Murk and relics, even when you lose. That's how players get stronger between runs.

### Day 1 route (every expedition)

1. **Before dropping:** mark the nearest church (Sacred Flask +1) and one camp.
2. **First 2 minutes:** clear small enemy groups for runes. Don't fight big bosses.
3. **Use Spiritstreams (updrafts) and Spectral Hawk perches** to cross the map fast ⚠ confirm names in-game.
4. **Upgrade weapons** at the small smithing tables in forts.
5. **When the circle warns,** move inside it early. Fighting at the edge kills runs.

### Expedition guides (8 Nightlords)

Each expedition gets its own page: its Nightlord, weaknesses, recommended Nightfarers, and the night bosses most often seen.

| # | Expedition | Nightlord | Weakness (checked 9 Dec 2026) |
|---|---|---|---|
| 1 | Tricephalos | Gladius, Beast of Night | Holy (some guides say Madness ⚠) |
| 2 | Gaping Jaw | Adel, Baron of Night | Poison ✅ |
| 3 | Sentient Pest | Gnoster, Wisdom of Night | Fire ✅ |
| 4 | Augur | Maris, Fathom of Night | Lightning ✅ |
| 5 | Equilibrious Beast | Libra, Creature of Night | Madness ✅ (some add Holy, Fire) |
| 6 | Darkdrift Knight | Fulghor, Champion of Nightglow | Lightning ✅ |
| 7 | Fissure in the Fog | Caligo, Miasma of Night | Holy ✅ |
| 8 | Night Aspect (final) | Heolstor the Nightlord | Holy ✅ |

**Final expedition rule ✅:** Heolstor unlocks after you've beaten **4 Nightlords**. Tricephalos counts as one.

**DLC *The Forsaken Hollows* (4 Dec 2025) ✅:**
- 2 new Nightlords: **the Balancers** (Weapon Bequeathed Harmonia), unlocked after the new Nightfarers plus two bosses; then **the Dreglord**. Balancers are weak to Sleep; the Dreglord has no weakness.
- 8 new Night Bosses, including Knight Artorias.
- Nightfarers Scholar and Undertaker.

### Shifting Earth events (map variants)

Each changes Limveld for that run, opening one big region:
- **The Crater:** lava, fire-heavy enemies, strong fire weapons. Boss.
- **Mountaintop:** frost, a dragon.
- **Rotted Woods:** Scarlet Rot, poison-resistant enemies.
- **Noklateo, the Shrouded City:** a hidden city, tough knights, best loot.
- Shifting Earth events appear after your first Nightlord wins (guides say after 1–2 ⚠). Changing one costs 1 Sovereign Sigil ✅.

### Nightfarer pages (one per character)

| Nightfarer | Role | Character skill | Ultimate art |
|---|---|---|---|
| Wylder | All-rounder | Claw Shot grapple | Onslaught Stake |
| Guardian | Tank | Whirlwind | Wings of Salvation (revive) |
| Ironeye | Ranged / support | Marking | Single Shot |
| Duchess | Stealth / burst | Restage (repeat damage) | Finale (invisibility) |
| Raider | Heavy damage | Retaliate | Totem Stela |
| Revenant | Summoner | Summon Spirit | Immortal March |
| Recluse | Mage | Magic Cocktail | Soulblood Song |
| Executor | Parry katana | Cursed Sword | Aspects of the Crucible: Beast |
| Scholar (DLC) | Support / debuff | Analyze (faster when close) ✅ | Communion (shares damage across linked foes, heals threaded allies) ✅ |
| Undertaker (DLC) | Melee burst | Trance ✅ | Loathsome Hex ✅ (passive Confluence: ult when an ally ults) |

**Remembrance quests:** each Nightfarer has a story told in ~8 chapters, unlocked from the journal at the Roundtable Hold. Each chapter becomes a story page.

### Relics

- Collected after runs, equipped at the Roundtable Hold in three colour slots per vessel.
- A page per Nightfarer: best relic sets for solo and trio.

### Map data

- Limveld's base layout is fixed; points of interest (camps, forts, churches) change each run.
- **Make your own:** a base Limveld map with every possible church, fort and evergaol spot marked.
- **Reference (link only):** community seed-tracking tools exist for Nightreign. Link them, don't copy.


---

## Dark Souls III (+ Ashes of Ariandel, The Ringed City): stage-by-stage walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

### Stage list (main path, in order)

| # | Area | Rec. level | Required boss | Optional boss |
|---|---|---|---|---|
| 1 | Cemetery of Ash | 1–10 | Iudex Gundyr | — |
| 2 | Firelink Shrine (hub) | — | — | — |
| 3 | High Wall of Lothric | 10–20 | Vordt of the Boreal Valley | Dancer (late-game, see 13) |
| 4 | Undead Settlement | 20–30 | Curse-Rotted Greatwood | — |
| 5 | Road of Sacrifices | 25–35 | — | — |
| 6 | Cathedral of the Deep | 30–40 | Deacons of the Deep | — |
| 7 | Farron Keep | 30–40 | Abyss Watchers | — |
| 8 | Catacombs of Carthus | 35–45 | High Lord Wolnir | — |
| 9 | Smouldering Lake | 40–50 | — | Old Demon King |
| 10 | Irithyll of the Boreal Valley | 45–55 | Pontiff Sulyvahn | — |
| 11 | Irithyll Dungeon / Profaned Capital | 50–60 | Yhorm the Giant | — |
| 12 | Anor Londo | 50–60 | Aldrich, Devourer of Gods | — |
| 13 | Lothric Castle | 60–70 | Dragonslayer Armour | Dancer of the Boreal Valley |
| 14 | Consumed King's Garden | 60–70 | — | Oceiros, the Consumed King |
| 15 | Untended Graves (secret) | 65–75 | — | Champion Gundyr |
| 16 | Archdragon Peak (secret) | 70–80 | — | Ancient Wyvern, Nameless King |
| 17 | Grand Archives | 70–80 | Lothric, Younger Prince & Lorian | — |
| 18 | Kiln of the First Flame | 75–90 | Soul of Cinder | — |

### Per-stage route notes

**1. Cemetery of Ash:** pull the coiled sword out of Iudex Gundyr to start the fight. He transforms at half health. Use the Firebombs nearby.

**2. Firelink Shrine:** level up with the Fire Keeper; buy from Shrine Handmaid; Andre the blacksmith upgrades weapons. Give him Coal for infusions.

**3. High Wall of Lothric:**
1. Bonfires: High Wall of Lothric, Tower on the Wall.
2. Get the Cell Key (the tower with the Pus of Man dragon) to free Greirat.
3. Optional mimic chest and the Lothric Knight halls.
4. Boss: Vordt (frost). Use a strike weapon or fire.

**4. Undead Settlement:**
1. Cornyx is in a cage north of the Cliff Underside bonfire ⚠.
2. The Curse-Rotted Greatwood: hit the white bulbs on its body.
3. Siegward's quest starts in the tower area; the Fire Demon fight is here.

**5. Road of Sacrifices → 6. Cathedral of the Deep:**
- Halflight Spear / Crystal Sage at the end of Road of Sacrifices ⚠ (Crystal Sage is required to reach Farron Keep).
- Cathedral: Rosaria's Bed Chamber (covenant), Deacons of the Deep (hit the glowing deacon).

**7. Farron Keep:**
1. Light the 3 flame braziers to open the Abyss Watchers' gate.
2. Abyss Watchers: they fight each other in phase 1.
3. Old Wolf of Farron covenant (Watchdogs of Farron).

**8. Catacombs of Carthus:** High Lord Wolnir. Break his three bracelets. The Rope Bridge takes you to Smouldering Lake.

**10. Irithyll:** the Pontiffbridge with Sulyvahn's beasts; Pontiff Sulyvahn summons a phantom in phase 2.

**11. Irithyll Dungeon:** get the Jailer's Key Ring for Karla; Profaned Capital → **Yhorm**. Use the Storm Ruler (found in the arena); Siegward can help if his quest is up to date.

**12. Anor Londo:** Aldrich. The Darkmoon Blade covenant is here.

**13. Lothric Castle:** Dragonslayer Armour (on the bridge). **Dancer:** normally triggers after three Lords of Cinder ✅; it can be started very early at High Wall by killing Emma (or walking to the statue), which guides call extremely hard ⚠.

**15. Untended Graves:** hit the illusory wall in the Consumed King's Garden (Oceiros's arena area) ✅; Champion Gundyr. The Eyes of a Fire Keeper are here ✅.

**16. Archdragon Peak:** use the Path of the Dragon gesture at the corpse in Irithyll Dungeon ⚠ confirm; the Nameless King is the hardest optional boss.

**17. Grand Archives:** the wax pools let you get through the scholar sections; Lothric and Lorian (Lorian revives his brother).

**18. Kiln:** Soul of Cinder (multi-phase, switches fighting styles), then choose the ending.

### Endings

| Ending | How |
|---|---|
| To Link the Fire | Default: touch the bonfire after Soul of Cinder. |
| The End of Fire | Give the Fire Keeper the Eyes of a Fire Keeper (Untended Graves) ✅, then summon her after the boss. |
| The Usurpation of Fire | Yuria's / Anri's questline including the Rite of Avowal with Anri ✅, plus eight Dark Sigils ✅. |
| Lord of Hollows | Yuria's questline (Dark Sigils) without completing the Usurpation steps ⚠ confirm exact steps. |

### DLC

**Ashes of Ariandel** ✅: from the Cleansing Chapel bonfire in the Cathedral of the Deep. Champion's Gravetender, Sister Friede and Father Ariandel.

**The Ringed City** ✅: from the bonfire at the Kiln before the Soul of Cinder, or the one behind Friede's arena (talk to the painter first). Recommended level 125+. Demon Prince, Halflight, Midir, Slave Knight Gael.

### Map data

No in-game map. **Make your own:** a bonfire-to-bonfire route diagram per area. Reference maps exist on community wikis (link only).


---

## Lies of P (+ Overture): chapter-by-chapter walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first, especially chapter names and boss order.

### Core rules for every chapter
- **Hub:** Hotel Krat. Level up with Sophia; upgrade weapons with Eugénie; trade with Venigni.
- **Stargazers** are the checkpoints.
- **Lie or truth:** dialogue choices change the Humanity level and the ending. Each choice gets a note on the chapter page.

### Chapters

Checked against guide boss lists on 9 Dec 2026 ✅. The game has **11 chapters**, not 12.

| Ch. | Main boss | Notes |
|---|---|---|
| 1 | Parade Master | Krat Central Station; tutorial ✅ |
| 2–5 | Mad Donkey, Scrapped Watchman, King's Flame Fuoco, Fallen Archbishop Andreus, Eldest of the Black Rabbit Brotherhood | Guides agree on this boss order ✅; exact chapter-per-boss split ⚠ |
| 6 | Romeo, King of Puppets | Estella Opera House; two phases ✅ |
| 7 | Champion Victor | Grand Exhibition Gallery ✅ |
| 8 | Green Monster of the Swamp | Barren Swamp; phase 2 is the Puppet-Devouring form ✅ |
| 9 | Corrupted Parade Master | ✅ |
| 10 | Black Rabbit Brotherhood (rematch) | Relic of Trismegistus ✅ |
| 11 | Laxasia the Complete, Simon Manus, Nameless Puppet (final) | Arche Abbey ✅ |

**Optional bosses:** Survivor, Puppet of the Future, The Atoned, White Lady, Mad Clown Puppet, Owl Doctor, Robber Weasel ✅.

**Weaknesses:** guides disagree (e.g. Champion Victor: acid vs fire). Test in-game before publishing them.

**Overture DLC:** its own boss list, starting with the Tyrannical Predator ✅.

### Endings

| Ending | How |
|---|---|
| Free from the Puppet String | Hand over your heart to Geppetto. |
| Rise of P | Refuse Geppetto, then fight the Nameless Puppet. Low humanity. |
| Real Boy | Refuse, beat the final boss and have enough Humanity (lie often). Requires Gemini's / NPC conditions ⚠. |

### Overture (DLC, 6 Jun 2025)
- Prequel set before the Puppet Frenzy.
- Reached from the main game ⚠ confirm unlock point (story progress needed).
- New areas, bosses and weapons each get their own page ⚠.

### Map data
No full in-game map. Make your own stargazer-to-stargazer route diagrams per chapter.


---

## Baldur's Gate 3: act-by-act walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet; tested version should be Patch 8 + Hotfix #36. ⚠ = check first.

### Prologue: Nautiloid
1. Character creation (origin or custom; the Dark Urge is a special origin).
2. Free Shadowheart from the pod; recruit Lae'zel.
3. Fight through to the helm; the ship crashes on the Sword Coast.
4. **Missable:** Us, the intellect devourer (free it from the pod), and the Nautiloid's loot.

### Act 1: Wilderness, Grove, Underdark, Mountain Pass

| Area | Main goals | Key fights | Missables |
|---|---|---|---|
| Crash site / Roadside Cliffs | Recruit Astarion, Gale | Intellect devourers | — |
| Emerald Grove | Tiefling vs druid conflict; Wyll | Goblin raid at the gate | Arabella's fate |
| Blighted Village | Owlbear cave, Auntie Ethel trail | Gnolls ⚠ | — |
| Riverside Teahouse / Sunlit Wetlands | Auntie Ethel (Hag) | Auntie Ethel | Mayrina's husband |
| Goblin Camp (Shattered Sanctum) | The three goblin leaders: Dror Ragzlin, Priestess Gut, Minthara | All three | Minthara recruit (Durge/evil route), Halsin rescue |
| Underdark | Myconid Colony, Grymforge | Spectator ⚠, Nere | Duergar quests |
| Grymforge | Adamantine Forge | Grym (Adamantine Forge) | Adamantine gear |
| Mountain Pass / Rosymorn | Githyanki crèche | Inquisitor W'wargaz | Lae'zel's quest step |

**Act 1 ending:** reach Act 2 by the Mountain Pass (crèche) or the Underdark (Grymforge → Shadow-Cursed Lands).

### Act 2: Shadow-Cursed Lands

1. **Last Light Inn:** Jaheira, Isobel. Protect the inn from the attack; you lose companions here if Isobel is taken.
2. **Moonrise Towers:** Ketheric Thorm's base. First visit is safe; rescue the prisoners from below.
3. **Gauntlet of Shar:** Shadowheart's trials; Balthazar; Nightsong.
4. **House of Healing:** Malus Thorm; Halsin's portal quest (Thaniel).
5. **Final:** assault on Moonrise Towers → Ketheric Thorm (two phases) → Apostle of Myrkul.

**Missables:** Dame Aylin (Nightsong) vs letting Shadowheart kill her; Isobel; the Last Light Inn attack.

### Act 3: Rivington, Wyrm's Crossing, Lower City, Upper City

- **Rivington:** the circus, the Open Hand Temple murders, and Wyrm's Rock Fortress.
- **Lower City:** the Iron Throne (timed rescue), Bhaal temple (Orin), Guildhall, Sorcerous Sundries, Karlach's Infernal Engine.
- **House of Hope:** Raphael's heist; recovering Karlach's heart / the Orphic Hammer.
- **Elder brain finale:** Gortash (Wyrmway / Steel Watch Foundry), Orin, then the Netherbrain.

**Endings:** decided by who controls the Netherbrain, the Emperor vs Orpheus choice, Karlach's fate and the Dark Urge choice.

### Companion quest pages
Astarion · Gale · Karlach · Lae'zel · Shadowheart · Wyll · Halsin · Jaheira · Minsc · Minthara · Dark Urge. One page each with act-by-act steps.

### Map data
In-game map with fast travel (waypoints). **Make your own:** annotated screenshots per region with waypoints numbered.


---

## Divinity: Original Sin 2 – Definitive Edition: act-by-act walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Chapter (guides: Fort Joy, Reaper's Coast, Lady Vengeance, Nameless Isle, Arx ✅) | Area | Main goals | Key fights |
|---|---|---|---|
| Prologue | Merryweather (prison ship) | Meet companions; ship sinks | Voidwoken kraken ⚠ |
| 1 | Fort Joy | Escape the fort, remove the Source collar | Griff / Saheila ⚠, Alexandar, Dallis (escape) |
| 1 | Hall of Echoes | Meet your god | — |
| 2 | Reaper's Coast (Driftwood) | Find the Seeker, Bishop Alexandar? ⚠, Mordus | Lohar, Bloodmoon Island ⚠ |
| 2 | Lady Vengeance (ship) | Sail to the Nameless Isle | — |
| 3 | Nameless Isle | Temple of the Gods, the Academy, Fane's Path ⚠ | Kraken, Dallis ⚠ |
| 4 | Arx | Final city; the Council of Seven / Lucian's tomb | Final fight varies with your allies ✅; Braccus Rex's death ends it ✅; Lucian on some paths ✅ |

**Fort Joy escape routes:** sneaking past the guards, the Sallow Man questline, Griff's tunnels, or the Beach route.

**Endings ✅:** ascend and become Divine, release the Source, or share Divinity with others (e.g. The Doctor); the options depend on companions and choices.

**Companion quests:** Fane, Ifan, Lohse, Red Prince, Sebille, Beast. One page each.

**Map data:** in-game map. Make your own annotated maps per act.


---

## Pillars of Eternity II: Deadfire: region-by-region walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Location | Main goals |
|---|---|---|
| Prologue | The Defiant (ship) | Chase Eothas; tutorial |
| 1 | Port Maje | Recruit crew; Ancient ruins; leave the island |
| 2 | Neketaka | Meet the four factions: Huana, Príncipi, Royal Deadfire Company, Vailian Trading Company |
| 3 | Open archipelago | Islands, side quests, ship combat |
| 4 | Faction choice | Decide who helps you reach Ukaizo |
| 5 | Ukaizo | Final confrontation with Eothas |

**DLC:** Beast of Winter, Seeker Slayer Survivor, The Forgotten Sanctum.

**Endings:** the faction chosen, companion fates and the Watcher's conversation with Eothas decide the epilogue slides.

**Cheats (PC, confirmed):** press `~`, type `iroll20s` to enable or disable. Achievements stay off for that save.

**Map data:** world map with islands. Make your own island location guides.


---

## Disco Elysium – The Final Cut: day-by-day walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Day | Main goals | Key moments |
|---|---|---|
| 1 | Wake up, get your clothes, meet Kim Kitsuragi, examine the body | Removing the hanged man from the tree (needs a skill check or help) |
| 2 | The autopsy; the Union (Evrart Claire); the harbour | Getting the body to the Whirling-in-Rags |
| 3 | Find the shooter; investigate the boardwalk; Klaasje | Klaasje's secret |
| 4 | The Hardie Boys; the Mercenary Tribunal | The tribunal shootout (combat-like event) |
| 5 | The Island | The Deserter, and the Insulindian Phasmid |

**Skill checks:** each page lists the key white (retryable) and red (one-time) checks.

**Thought Cabinet:** a page for every thought, with how to unlock it.

**Map data:** Martinaise is one district map. Make your own annotated version.


---

## The Witcher 3: Wild Hunt – Complete Edition: region-by-region walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet; tested version should be v4.04. ⚠ = check first.

| Stage | Region | Main quests | Key boss / fight |
|---|---|---|---|
| Prologue | Kaer Morhen (dream) | Tutorial with Ciri | — |
| 1 | White Orchard | Lilac and Gooseberries; The Beast of White Orchard | Griffin |
| 2 | Vizima | Imperial Audience with Emhyr | — |
| 3 | Velen | Family Matters (the Bloody Baron); Ladies of the Wood (the Crones) | Botchling or Lubberkin choice; the Crones' trials |
| 4 | Novigrad | Pyres of Novigrad, Get Junior, A Favor for a Friend, Count Reuven's Treasure | Whoreson Junior ⚠, Dudu |
| 5 | Skellige | Destination: Skellige, The King is Dead – Long Live the King, The Calm Before the Storm | Imlerith? (later), Uma curse? ⚠ |
| 6 | Kaer Morhen | Ugly Baby (lifting Uma's curse); Battle of Kaer Morhen | Wild Hunt attack |
| 7 | Isle of Mists | Find Ciri | — |
| 8 | Endgame | Bald Mountain (Imlerith), Caranthir (Ard Skellig), Eredin (Tedd Deireadh) | Eredin |

**Ciri's ending:** decided by five Ciri choices (snowball fight, Skjall's grave, Avallac'h's lab, the lodge, and not taking Emhyr's money ⚠). Make a dedicated page.

**Hearts of Stone** (Velen/Oxenfurt): Gaunter O'Dimm, Olgierd. Two endings.
**Blood and Wine** (Toussaint): the Beast of Beauclair, Regis, Syanna. Three endings.

**Map data:** large in-game map. Make your own annotated maps of signposts, Places of Power and treasure hunts.


---

## Cyberpunk 2077 (+ Phantom Liberty): act-by-act walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet; tested version should be 2.3. ⚠ = check first.

| Stage | Main jobs | Notes |
|---|---|---|
| Prologue | Lifepath intro (Nomad / Streetkid / Corpo) → The Rescue → The Ripperdoc → The Ride | Choose your lifepath |
| Act 1 | The Pickup (Maelstrom), The Information, The Heist | Konpeki Plaza heist |
| Act 2 | Playing for Time; three threads: Judy/Evelyn, Panam (Aldecaldos), Takemura/Hanako | Open-world; Johnny relationship |
| Point of No Return | Nocturne Op55N1 | Ending choice |

**Endings:** The Devil (Arasaka), The Star (Aldecaldos), The Sun (Rogue / Johnny), Temperance (Johnny lives), the secret ending (Johnny relationship ≥70% ⚠), and Path of Least Resistance. *Phantom Liberty* adds The Tower.

**Phantom Liberty:** Dogtown; Songbird, Solomon Reed, Kurt Hansen. Main choice: side with Reed or Songbird.

**Map data:** large in-game map with fast travel points. Make your own district maps.


---

## Diablo IV (+ Vessel of Hatred, Lord of Hatred): act-by-act walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. 🔒 Online game: no cheat section. ⚠ = check first.

### Base campaign

| Act | Region | Main boss |
|---|---|---|
| Prologue | Fractured Peaks (Nevesk) | Vhenard ⚠ |
| I | Fractured Peaks | Vhenard / the Butcher ⚠ |
| II | Scosglen | Lilith's agents / Kor Dragan ⚠ |
| III | Dry Steppes | Astaroth ⚠ (some acts are played in a free order) |
| IV | Kehjistan | Andariel |
| V | Hawezar | Duriel |
| VI | Hell | Lilith |
| Epilogue | — | Sets up the expansion |

### Vessel of Hatred
Nahantu; Neyrelle and Mephisto; Spiritborn class; the Dark Citadel (raid).

### Lord of Hatred (28 Apr 2026)
Mephisto campaign; Skovos region; Paladin and Warlock classes ✅. The Paladin was playable early for pre-orders from 11 Dec 2025 ✅.

### Endgame
Helltides, Nightmare Dungeons, the Pit, Infernal Hordes, Paragon boards. Season pages update each season.

**Map data:** in-game map with waypoints, altars of Lilith (stat bonuses). Make your own altar maps per region.


---

## Path of Exile 2: act-by-act walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. 🔒 Online game: no cheat section. ⚠ = check first. **1.0 launches 11 Dec 2026 and adds the remaining acts.** Rewrite after launch.

| Act | Setting | Final boss |
|---|---|---|
| 1 | Ogham (Clearfell, Grelwood, Freythorn) | Count Geonor |
| 2 | Vastiri desert | Jamanra, the Abomination |
| 3 | Utzaal jungle | Doryani ✅ |
| 4 | Added in The Third Edict update ✅ | ⚠ |
| 5–6 | Oriath; added in 1.0 (24 areas, 18 bosses in total) ✅ | ⚠ |
| Endgame | Atlas of Worlds (maps, Pinnacle bosses) | Arbiter of Ash and others ⚠ |

**Interludes:** being removed in 1.0 ✅.

**Ascendancy trials:** Trial of the Sekhemas and Trial of Chaos unlock ascendancy points.

**Map data:** zones are randomised each run. Publish layout tips (what the exit tends to look like) instead of fixed maps.


---

## Monster Hunter Wilds: chapter-by-chapter walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Locale | Story focus | Key monsters ⚠ |
|---|---|---|---|
| Chapter 1 | Windward Plains | Arrival; the White Wraith | Chatacabra, Quematrice, Lala Barina, Doshaguma |
| Chapter 2 | Scarlet Forest | — | Balahara, Rompopolo |
| Chapter 3 | Oilwell Basin | — | Ajarakan, Nerscylla |
| Chapter 4 | Iceshard Cliffs | — | Hirabami, Gore Magala |
| Chapter 5 | Ruins of Wyveria | The Guardians | Guardian monsters, Arkveld |
| Chapter 6–7 | Wyveria / final | — | Zoh Shia (final) |
| High Rank | All locales | Tempered monsters, Arch-Tempered | Arch-Tempered Arkveld (update 1.041) |

**Weapon guides:** 14 weapons, one page each.

**Map data:** five locales with fixed layouts. Make your own annotated locale maps (camps, gathering spots, endemic life).


---

## Final Fantasy VII Rebirth: chapter-by-chapter walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Ch. | Title / area ⚠ | Key events | Main boss ⚠ |
|---|---|---|---|
| 1 | Fall of a Hero (Nibelheim flashback) | Cloud and Sephiroth's past | Materia Guardian |
| 2 | Grasslands (Kalm, Chocobo Ranch) | Open world begins; Chadley's intel | Midgardsormr ⚠ |
| 3 | Junon Region (Under Junon) | Yuffie joins | Gi Nattak? ⚠ |
| 4 | Junon / Cargo ship | Rufus' parade; ship | Jenova Life-Clinging ⚠ |
| 5 | Costa del Sol | Beach, minigames | Abzu? ⚠ |
| 6 | Corel Region | Mt. Corel reactor | Rude ⚠ |
| 7 | Gold Saucer → Corel Prison | Barret's past; Dyne | Dyne |
| 8 | Gongaga | Zack's home | ⚠ |
| 9 | Cosmo Canyon | Red XIII's past | Gi Nattak ⚠ |
| 10 | Shinra Mansion / Nibelheim | Shinra Manor | Lost Number |
| 11 | Temple of the Ancients | — | Demon Wall |
| 12 | Gold Saucer date | Date scene | — |
| 13 | Forgotten Capital | Aerith | ⚠ |
| 14 | Final | Sephiroth | Sephiroth (multi-phase) |

**Official chapter titles checked 9 Dec 2026 ✅:** 1 Fall of a Hero · 2 A New Journey Begins · 3 Deeper into Darkness · 4 Dawn of a New Era · 5 Blood in the Water · 6 Fool's Paradise · 7 Those Left Behind · 8–11 ⚠ · 12 A Golden Key · 13 Where Angels Fear to Tread · 14 End of the World. The game has 36 boss fights ✅; the final one is Sephiroth ✅.

⚠ The area and boss columns above are still unchecked: confirm every chapter title and boss in-game.

**Side content pages:** Queen's Blood (card game), Chocobo races, Protorelics, World Intel, Fiend Intel, Folios (party levels), Combat Simulator.

**Map data:** seven open regions. Make your own region maps (towers, Lifesprings, Chocobo stops).


---

## Final Fantasy XVI: main-quest walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Part | Period | Key events | Eikon fight |
|---|---|---|---|
| Prologue | Clive's youth (Rosaria) | Phoenix Gate | Ifrit vs Phoenix |
| Part 1 | 13 years later | Cid's Hideaway; Benedikta | Garuda |
| Part 2 | ⚠ | Hugo Kupka; Dhalmekia | Titan |
| Part 3 | 5 years later ⚠ | Clive's mission vs the Mothercrystals; Barnabas | Odin |
| Part 4 | ⚠ | Dion; Bahamut | Bahamut |
| Finale | Origin | Ultima | Ultima |

**DLC:** Echoes of the Fallen; The Rising Tide (Leviathan).

**Map data:** hub-based zones (not fully open). Make your own zone maps with Notorious Mark locations.


---

## Persona 5 Royal: Palace-by-Palace walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first. Deadlines are in-game dates; confirm each.

| # | Palace | Ruler | Deadline ⚠ | Recommended level ⚠ |
|---|---|---|---|---|
| 1 | Castle of Lust | Suguru Kamoshida | 2 May | 10 |
| 2 | Museum of Vanity | Ichiryusai Madarame | 5 Jun | 20 |
| 3 | Bank of Gluttony | Junya Kaneshiro | 2 Jul | 28 |
| 4 | Pyramid of Wrath | Futaba Sakura | 21 Aug | 35 |
| 5 | Spaceport of Greed | Kunikazu Okumura | 1 Oct | 45 |
| 6 | Casino of Envy | Sae Niijima | 20 Nov | 55 |
| 7 | Cruiser of Pride | Masayoshi Shido | 18 Dec | 65 |
| 8 | Depths of Mementos / Qliphoth World | Yaldabaoth | 24 Dec | 75 |
| 9 | Maruki's Lab (Royal) | Takuto Maruki | 2 Feb | 80 |

**Third semester (Royal content):** unlocked by maxing Akechi, Maruki and Kasumi Confidants by their deadlines ⚠.

**Main tool:** a day-by-day calendar (April–February) showing the best activity each day.

**Confidants:** a page for each of the ~23 Confidants, with answers.

**Map data:** Tokyo districts + Mementos. Make your own district maps (shops, part-time jobs).


---

## Persona 3 Reload: month-by-month walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

### Full-moon operations (main bosses)

| Date ⚠ | Boss | Notes |
|---|---|---|
| 9 Apr | Magician Shadow | Dorm attack |
| 9 May | Priestess | ✅ |
| 8 Jun | Empress & Emperor | Shirakawa Boulevard |
| 7 Jul | Hierophant & Lovers | ✅ |
| 6 Aug | Chariot & Justice | ⚠ |
| 5 Sep | Fortune & Strength | ✅ |
| 4 Oct | ⚠ | |
| 3 Nov | Hanged Man | ✅ |
| 2–3 Dec | — | Cutscenes only, no battle ✅ |
| 31 Jan | Nyx Avatar | Final; Strega (Jin, Takaya) fought too ✅ |

### Tartarus blocks
Thebel → Arqa → Yabbashah → Tziah → Harabah → Adamah → Monad Depths (optional).

### Episode Aigis – The Answer (DLC)
Post-game story; the Abyss of Time.

**Social Links:** a page for each, with answers. **Map data:** Tatsumi Port Island districts. Make your own maps.


---

## Metaphor: ReFantazio: region-by-region walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Location ⚠ | Main goal | Main boss ⚠ |
|---|---|---|---|
| Prologue | Grand Trad / Royal Capital | The king's death; the tournament announced | Human ⚠ |
| 1 | Grand Trad | Join the race; Louis Guiabern | ⚠ |
| 2 | Martira | ⚠ | ⚠ |
| 3 | Brilehaven | ⚠ | ⚠ |
| 4 | Altabury | ⚠ | ⚠ |
| 5 | Virga Island / Grand Cathedral ⚠ | ⚠ | ⚠ |
| Final | ⚠ | Louis | Louis |

**Checked 9 Dec 2026 ✅:** the first dungeon is the Grand Cathedral; later arcs include Virga Island, Altabury Heights (Opera House) and the Royal Academy Ruins / Ancient Eldan Sanctum; the penultimate dungeon is Skybound Avatar (bosses Helmsman Cabio, Grand Chief Salva); the final boss is Destroyer Charadrius (Louis), fought by breaking three masks.

⚠ Most regions and bosses still need confirming. Treat this file as an outline.

**Systems pages:** Archetypes (inheritance), Followers, the calendar, the Gauntlet Runner.

**Map data:** a world map of towns and dungeons. Make your own.


---

## Dragon Quest XI S: chapter-by-chapter walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Area | Main goal | Main boss ⚠ |
|---|---|---|---|
| 1 | Cobblestone → Heliodor | Revealed as the Luminary; jailed | — |
| 2 | Heliodor escape → Hotto | Meet Erik, Veronica, Serena | ⚠ |
| 3 | Gallopolis (horse race) | Sylvando joins | Jasper? ⚠ |
| 4 | Gondolia, Puerto Valor | Rab joins | ⚠ |
| 5 | Arboria / World Tree | Jade joins; Yggdrasil | Jasper; Mordegon steals the Sword of Light |
| Act 2 | The world after the fall | Regroup the party | Mordegon |
| Act 3 (post-game) | Turn back time | True ending | Calasmos |

**Missables:** many quests are lost after the World Tree event ⚠. Make a missables page.

**Map data:** world map with towns. Make your own region maps.


---

## Clair Obscur: Expedition 33: act-by-act walkthrough (text draft)

> **Status: DRAFT, verify in-game.** Area list confirmed against guides on 9 Dec 2026; bosses not yet checked. ⚠ = check first.

| Act | Areas (confirmed) | Main boss ⚠ |
|---|---|---|
| Prologue | Lumière | — |
| Act I | Spring Meadows, Flying Waters, Ancient Sanctuary, Gestral Village | Eveque ⚠, Goblu ⚠, Sakapatate ⚠ |
| Act II | Path to Forgotten Battlefield, Monolith Peak, Path to Old Lumière, Old Lumière | Renoir ⚠, The Paintress ⚠ |
| Act III | Sacred River, The Reacher, Endless Night Sanctuary, Painting Workshop, Flying Manor, Renoir's Drafts | ⚠ |

**Optional areas:** Root of All Evil (via Verso's Drafts), the Hidden Gestral Arena (Act I), Stone Wave Cliffs Cave and Crushing Cavern (Act II).

**Endings:** two ⚠, chosen in the final chapter.

**Map data:** a world map linking each area. Make your own.


---

## Final Fantasy XIV Online: Main Scenario Quest (MSQ) walkthrough by expansion (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. 🔒 Online game: no cheat section. ⚠ = check first.

| Stage | Expansion | Levels | Final trial / dungeon of the MSQ |
|---|---|---|---|
| 1 | A Realm Reborn (2.0) | 1–50 | The Praetorium, Castrum Meridianum |
| 2 | ARR patches 2.1–2.55 | 50 | ⚠ (big trial run before Heavensward) |
| 3 | Heavensward (3.x) | 50–60 | The Aetherial Sea → Thordan (The Singularity Reactor) |
| 4 | Stormblood (4.x) | 60–70 | Royal City of Rabanastre ⚠; Emperor Zenos |
| 5 | Shadowbringers (5.x) | 70–80 | The Crystarium; Emet-Selch (Amaurot) |
| 6 | Endwalker (6.x) | 80–90 | Ultima Thule; Meteion |
| 7 | Dawntrail (7.x) | 90–100 | Tural; patches 7.1–7.5 |
| 8 | Evercold (8.0) | ⚠ | Launches 23 Feb 2027 |

**Free trial:** covers the game up to level 70, including Heavensward and Stormblood.

**Pages per job:** 21+ jobs, with a rotation guide for each.

**Map data:** a zone map per region with aether currents (flying unlocks). Make your own aether-current maps.


---

## Genshin Impact: Archon Quest walkthrough by region (text draft)

> **Status: DRAFT, verify in-game.** Version 7.2, from knowledge, not fact-checked yet. 🔒 Online game: no cheat section. ⚠ = check first.

| Stage | Region | Archon Quest chapter | Archon |
|---|---|---|---|
| Prologue | Mondstadt | Prologue (Acts 1–3) | Venti (Anemo) |
| 1 | Liyue | Chapter I | Zhongli (Geo) |
| 2 | Inazuma | Chapter II | Raiden Shogun (Electro) |
| 3 | Sumeru | Chapter III | Nahida (Dendro) |
| 4 | Fontaine | Chapter IV | Furina / Focalors (Hydro) |
| 5 | Natlan | Chapter V | Mavuika (Pyro) |
| 6 | Nod-Krai | Chapter VI, Song of the Welkin Moon (Luna versions 6.x) ✅ | — |
| 7 | Snezhnaya (7.0+) | ⚠ | Tsaritsa (Cryo) ⚠ |

**Per-region pages:** Oculi collectibles, Statues of the Seven, Waypoints, world quests, puzzles.

**Endgame:** Spiral Abyss, Imaginarium Theater, Stygian Onslaught ⚠ (updated each cycle).

**Map data:** HoYoverse runs an official interactive map ([act.hoyolab.com](https://act.hoyolab.com/ys/app/interactive-map/index.html?lang=en-us)). Link to it; don't copy.


---

## Honkai: Star Rail: Trailblaze Mission walkthrough by world (text draft)

> **Status: DRAFT, verify in-game.** Version 4.7, from knowledge, not fact-checked yet. 🔒 Online game: no cheat section. ⚠ = check first.

| Stage | World | Main story arc |
|---|---|---|
| 1 | Herta Space Station | Prologue; Stellaron intro |
| 2 | Jarilo-VI (Belobog) | Cocolia; the Stellaron |
| 3 | The Xianzhou Luofu | Dan Heng's past; Phantylia |
| 4 | Penacony | The Dreamscape; Sunday |
| 5 | Amphoreus (3.x) | The Flame-Chase journey ⚠ |
| 6 | Planarcadia (4.0 "No Aha at Full Moon", 13 Feb 2026) ✅ | ⚠ |

**Endgame:** Memory of Chaos, Pure Fiction, Apocalyptic Shadow, Simulated Universe / Divergent Universe (updated each cycle).

**Map data:** an in-game map for each world. Make your own chest and treasure maps.


---

## The Elder Scrolls Online: story order by zone and chapter (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. 🔒 Online game: no cheat section. ⚠ = check first.

| Order | Story | Zone(s) |
|---|---|---|
| 1 | Tutorial (Coldharbour escape) | Coldharbour |
| 2 | Main Quest | Across Tamriel → Coldharbour (Molag Bal) |
| 3 | Alliance zone stories | Ebonheart Pact / Aldmeri Dominion / Daggerfall Covenant zones |
| 4 | Fighters / Mages Guild | Various |
| 5 | DLC zones | Orsinium, Thieves Guild, Dark Brotherhood, Clockwork City… |
| 6 | Chapters | Morrowind, Summerset, Elsweyr, Greymoor, Blackwood, High Isle, Necrom, Gold Road |
| 7 | Seasons (from 2 Apr 2026) | Season Zero: Dawn and Dusk; later seasons ⚠ |

**Page per zone:** skyshards, delves, world bosses, and the zone story recap.

**Map data:** in-game maps with wayshrines. Make your own skyshard maps.


---

## Fire Emblem: Three Houses: chapter-by-chapter walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

### White Clouds (Part 1, shared by all routes)

| Ch. | Month | Main mission |
|---|---|---|
| 1 | Great Tree Moon | Mock battle |
| 2 | Harpstring Moon | Bandits (Zanado? ⚠) |
| 3 | Garland Moon | Lord Lonato |
| 4 | Blue Sea Moon | The Western Church |
| 5 | Verdant Rain Moon | Holy Tomb? ⚠ |
| 6 | Horsebow Moon | The Holy Tomb / Death Knight ⚠ |
| 7 | Wyvern Moon | Battle of the Eagle and Lion |
| 8 | Red Wolf Moon | Gautier territory (Miklan) |
| 9 | Ethereal Moon | Remire Village |
| 10 | Guardian Moon | The Sealed Forest (Jeralt) |
| 11 | Pegasus Moon | ⚠ |
| 12 | Lone Moon | Holy Tomb; route split |

**Official White Clouds chapter titles ✅:** Prologue An Inevitable Encounter · 1 Three Houses · 2 Familiar Scenery · 3 Mutiny in the Mist · 4 The Goddess' Rite of Rebirth · 5 Tower of Black Winds · 6 Rumors of a Reaper · 7 Field of Eagle and Lion · 8 Flame in the Darkness · 9–12 ⚠.

⚠ The month-to-mission pairing in the table above needs checking.

### Azure Gleam (Part 2): four routes

| Route | House | Final boss |
|---|---|---|
| Crimson Flower | Black Eagles (side with Edelgard) | Rhea (Immaculate One) |
| Azure Moon | Blue Lions | Edelgard (Hegemon) |
| Verdant Wind | Golden Deer | Nemesis |
| Silver Snow | Black Eagles (side with the Church) | Nemesis ⚠ |

**DLC:** Cindered Shadows (Ashen Wolves).

**Map data:** a battle map for each chapter. Make your own deployment and objective diagrams.


---

## Triangle Strategy: chapter walkthrough and route guide (text draft)

> **Status: DRAFT, verify in-game.** Golden Route rules confirmed; chapters not yet checked. ⚠ = check first.

| Stage | Chapters ⚠ | Main events |
|---|---|---|
| Opening | 1–5 | Serenoa's wedding to Frederica; Aesfrost invades |
| Branch | 6–11 | First Scales of Conviction votes |
| Route split | 12–17 | Three routes: Roland (Glenbrook), Frederica (Rosellan), Benedict (Aesfrost / Wolffort) |
| Final | 17–20+ | Route ending |

**Endings:** Roland, Frederica and Benedict routes, plus the **Golden Route** (true ending, confirmed): collect every Golden Route flag through fixed choices, decided in Chapter 17. It's possible on a first playthrough, and Avlora joins. New Game+ shows Conviction values.

**Map data:** a battle map for each chapter. Make your own diagrams.


---

## Unicorn Overlord: region-by-region walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Region | Main goal |
|---|---|---|
| Prologue | Palevia (Cornia) | Alain's escape; the liberation army forms |
| 1 | Cornia | Free Cornia's towns and forts |
| 2 | Drakenhold | Dragon knights; Scarlett ⚠ |
| 3 | Elheim | Elves; Rosalinde ⚠ |
| 4 | Bastorias | Beastmen; Gilbert ⚠ |
| 5 | Albion | Angels; the floating city ⚠ |
| Final | Fevrith / Zenoira | Emperor Galerius |

**Systems pages:** tactics (if/then rules), class promotions, Rapport, Valor skills.

**Map data:** world map with towns and forts. Make your own region maps.


---

## Stardew Valley (v1.6): year-one walkthrough by season (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Season | Main goals |
|---|---|---|
| 1 | Spring, Year 1 | Parsnips on day 1; Community Center Spring bundles; the Mines to floor 40; Egg Festival (13th) |
| 2 | Summer, Year 1 | Blueberries / melons; Summer bundles; Luau (11th); Mines to 80 |
| 3 | Fall, Year 1 | Cranberries / pumpkins; Fall bundles; Stardew Valley Fair (16th); Mines to 120 |
| 4 | Winter, Year 1 | Fishing; Winter bundles; Feast of the Winter Star (25th) |
| 5 | Year 2+ | Skull Cavern, Ginger Island, Qi's challenges, perfection tracker |

**Community Center vs JojaMart:** both routes, with a bundle checklist.

**Villagers:** a page for each, with loved gifts, heart events and the 12 marriage candidates.

**Map data:** a fixed valley map. Make your own maps: forage spots, fishing spots, artifact spots.

**Cheats:** only single-player mods via SMAPI (e.g. CJB Cheats Menu). Don't publish the old item-name tricks; they don't work in current versions.


---

## Undertale: area-by-area walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

| Stage | Area | Boss (spare / fight) |
|---|---|---|
| 1 | Ruins | Toriel |
| 2 | Snowdin | Papyrus (Sans encounter) |
| 3 | Waterfall | Undyne |
| 4 | Hotland / CORE | Mettaton, Muffet |
| 5 | New Home | Asgore |
| True Pacifist | Lab (True Lab) | Asriel / Photoshop Flowey |
| Genocide | All areas | Sans (final) |

### Routes
- **Neutral:** any mix of spares and kills.
- **True Pacifist:** finish a Neutral run without killing anyone, then befriend Papyrus, Undyne and Alphys, and go through the True Lab.
- **Genocide:** kill every possible enemy in each area until "But nobody came".

**Map data:** linear areas. Make your own simple area flowcharts.


---

## Hades II: biome-by-biome walkthrough (text draft)

> **Status: DRAFT, verify in-game.** From knowledge, not fact-checked yet. ⚠ = check first.

### Underworld route (to Chronos)

| Biome | Region | Boss |
|---|---|---|
| 1 | Erebus | Hecate |
| 2 | Oceanus | Scylla and the Sirens |
| 3 | Fields of Mourning | Cerberus (Infernal Beast) |
| 4 | Tartarus | Chronos |

### Surface route (to Olympus)

| Biome | Region | Boss |
|---|---|---|
| 1 | Ephyra | Polyphemus |
| 2 | Rift of Thessaly | Eris |
| 3 | Mount Olympus | Prometheus |
| 4 | Summit | Typhon ✅ (four phases, hidden health bar; the final kill drops the Entropy reagent for the true ending) |

**Hub:** the Crossroads. Upgrade with the Arcana cards, Incantations at the Cauldron, and Nocturnal Arms aspects.

**God Mode:** an official option in Settings. Damage resistance grows with each death.

**Map data:** rooms are randomised. Publish biome route tips instead of fixed maps.

---

# Part 4: Bosses, builds and endings (30 games)


> Data behind `mockup/games/`. ✅ = checked against sources; everything else is a draft to confirm in-game; ⚠ marks the least certain lines.

### Elden Ring

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Margit, the Fell Omen | Stormhill | Holy | Lv 20–25 | Use Margit's Shackle (Patches sells it for 5,000 runes, Murkwater Cave) to pin him twice. Punish after his delayed hammer slam. Summon Spirit Ashes. |
| Godrick the Grafted | Stormveil Castle | Bleed, poison, scarlet rot (guides differ on lightning) | Lv 30–40 | Stay at his side, away from the axe. Phase 2 adds a dragon-head arm: back off from its fire. Summon Nepheli Loux. |
| Rennala, Queen of the Full Moon | Raya Lucaria | Physical; resists Magic | Lv 50–60 | Hit the gold-glowing students to break her shield. Phase 2: roll late through the Full Moon. Spirit Ashes work in phase 2 only. |
| Starscourge Radahn | Redmane Castle (festival) | Scarlet Rot | Lv 60–80 | Use the many summon signs on the battlefield. Ride Torrent to dodge his arrows. Watch for his meteor dive in phase 2. |
| Malenia, Blade of Miquella | Elphael, Haligtree | Frostbite ⚠ | Lv 120+ | She heals on every hit, even blocked ones. Waterfowl Dance: run away from the first flurry, then roll through. Bleed and frost stack fast. |

**Build: Moonlight Sorcerer** (Ranged + melee · Intelligence)

| Stat | Early | Mid | End |
|---|---|---|---|
| Vigor | 20 | 45 | 60 |
| Mind | 14 | 22 | 30 |
| Endurance | 10 | 16 | 25 |
| Intelligence | 30 | 60 | 80 |

- Weapon: Dark Moon Greatsword (End of Ranni's quest)
- Staff: Meteorite Staff (Caelid, Street of Sages Ruins)
- Spells: Rock Sling, Comet Azur (Caelid; Hermit Village)
- Talisman: Graven-Mass Talisman (Albinauric Rise)
- Strength: Most bosses die before reaching you.
- Strength: Rock Sling hits magic-resistant bosses.
- Weakness: Low health early.
- Weakness: Heavy FP use.

**Endings** (draft)

- **Age of Fracture:** Default ending.
- **Age of the Stars:** Finish Ranni's quest; summon her at the throne.
- **Lord of Frenzied Flame:** Accept the Three Fingers' flame (overrides the others).
- **Age of Order:** Goldmask's quest; Mending Rune of Perfect Order.
- **Age of the Duskborn:** Fia's quest; Mending Rune of the Death-Prince.
- **Blessing of Despair:** Dung Eater's quest; Mending Rune of the Fell Curse.

### Elden Ring Nightreign

**Bosses** ✅

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Gladius, Beast of Night | Tricephalos expedition | Holy (some guides: Madness) | Day 3 | Split up so its three heads separate. Holy damage speeds up the kill. |
| Adel, Baron of Night | Gaping Jaw | Poison | Day 3 | Bait the bite, then hit its side. Poison weapons and incantations. |
| Gnoster, Wisdom of Night | Sentient Pest | Fire | Day 3 | Two targets: focus the moth first. Fire builds shine here. |
| Maris, Fathom of Night | Augur | Lightning | Day 3 | Stay mobile; it fights from range. Lightning damage. |
| Libra, Creature of Night | Equilibrious Beast | Madness | Day 3 | Refuse its deals unless you know the cost. Madness builds up fast on it. |
| Fulghor, Champion of Nightglow | Darkdrift Knight | Lightning | Day 3 | Watch its charging lance. Lightning damage. |
| Caligo, Miasma of Night | Fissure in the Fog | Holy | Day 3 | Bring frost resistance. Holy damage. |
| Heolstor the Nightlord | Night Aspect (final) | Holy | After 4 Nightlords | Unlocks after beating 4 Nightlords (Tricephalos counts). Holy damage; save ultimates for phase 2. |
| The Balancers | Forsaken Hollows DLC | Sleep | DLC | Unlocks after the new Nightfarers plus two bosses. Sleep is its main weakness. |
| Dreglord | Forsaken Hollows DLC | None | DLC | Faced after the Balancers. No weakness: bring your best all-round damage. |

**Build: Wylder all-rounder** (Melee · team carry)

- Character: Wylder (Starter Nightfarer)
- Weapon: Any greatsword you find (Field drops)
- Relics: Health and damage relics (Roundtable Hold)
- Strength: Grappling hook skill closes gaps.
- Strength: Ultimate staggers bosses.
- Weakness: Few ranged options.

**Endings** ✅

- **Story completion:** Beat Heolstor the Nightlord.
- **Nightfarer remembrances:** Each character has its own story ending in their Remembrance quest.

🔒 Online game: no cheat section.

### Dark Souls III

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Iudex Gundyr | Cemetery of Ash | Fire | Tutorial | Phase 2: use a Firebomb when he transforms. Stay behind him. |
| Vordt of the Boreal Valley | High Wall of Lothric | Fire, Dark | Lv 15–20 | Fight from his rear left leg. Bring frost resistance. |
| Abyss Watchers | Farron Keep | Physical | Lv 35–45 | Phase 1: let the red-eyed Watchers attack the others. Phase 2: dodge the fire trail late. |
| Pontiff Sulyvahn | Irithyll | Physical | Lv 60 | Kill the phantom clone fast in phase 2. Parryable. |
| Nameless King | Archdragon Peak (optional) | Physical on the King | Lv 80+ | Target the dragon's head in phase 1. Dodge the King's lightning late. |
| Soul of Cinder | Kiln of the First Flame | Physical | Final | Switches movesets each phase. Phase 2 copies Gwyn: parry him. |

**Build: Quality knight** (Melee · Strength + Dexterity)

| Stat | Early | Mid | End |
|---|---|---|---|
| Vigor | 20 | 30 | 40 |
| Endurance | 15 | 20 | 30 |
| Strength | 16 | 30 | 40 |
| Dexterity | 14 | 30 | 40 |

- Weapon: Claymore (High Wall of Lothric)
- Shield: Grass Crest Shield (Farron Keep)
- Ring: Chloranthy Ring (High Wall)
- Strength: Claymore is strong all game.
- Weakness: Needs refined/heavy infusion choice.

**Endings** ✅

- **To Link the First Flame:** Default: link the fire after the final boss.
- **The End of Fire:** Give the Fire Keeper the Eyes of a Fire Keeper (Untended Graves); summon her after the boss.
- **The Usurpation of Fire:** Yuria/Anri questline with the Rite of Avowal, plus eight Dark Sigils.
- **Lord of Hollows:** Yuria's questline without the full Usurpation steps ⚠.

### Lies of P

**Bosses** ✅

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Parade Master | Krat Central Station (Ch. 1) | ⚠ | Tutorial | Hit and run; stay patient. Watch for the spinning wrecking-ball attack. |
| King's Flame Fuoco | Venigni Works ⚠ | Acid ⚠ | Early | Break its arm. Stay under it. |
| Romeo, King of Puppets | Estella Opera House (Ch. 6) | Electric (P1), Acid (P2) | Mid | Two phases. Learn the delayed swings. |
| Champion Victor | Grand Exhibition Gallery (Ch. 7) | Acid or Fire (guides differ) | Mid | Corrupts on hit. Fable Art on stagger. |
| Laxasia the Complete | Arche Abbey (Ch. 11) | ⚠ | Late | Lightning sword arcs: dodge sideways. |
| Nameless Puppet | Arche Abbey (final) | ⚠ | Final | Very fast; learn the guard timing. Use your strongest Legion Arm. |

**Build: Motivity heavy** (Melee · Motivity)

| Stat | Early | Mid | End |
|---|---|---|---|
| Vitality | 15 | 25 | 35 |
| Capacity | 10 | 15 | 20 |
| Motivity | 20 | 40 | 60 |

- Weapon: Puppet Ripper / heavy blade (Shops)
- Legion Arm: Puppeteer (Starter ⚠)
- Amulet: Motivity amulets (Exploration)
- Strength: Big stagger damage.
- Weakness: Slow; needs guard timing.

**Endings** (draft)

- **Free from the Puppet String:** Hand your heart to Geppetto.
- **Rise of P:** Refuse, fight the final boss; low humanity.
- **Real Boy:** Refuse, beat the final boss, high humanity (lie often) ⚠.

### Baldur's Gate 3

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Auntie Ethel | Riverside Teahouse / Sunlit Wetlands | Radiant, fire ⚠ | Act 1 | Kill the illusion copies to find the real one. Bring see-invisibility or area attacks. |
| Minthara / Dror Ragzlin / Priestess Gut | Goblin Camp | Varies | Act 1 | Fight them one at a time. Use high ground. |
| Ketheric Thorm | Moonrise Towers | Radiant ⚠ | Act 2 | Destroy the Nightsong-protection first (story). Phase 2 becomes the Apostle of Myrkul. |
| Orin the Red | Temple of Bhaal | Varies | Act 3 | Rescue the hostage early. She shapeshifts. |
| The Netherbrain | Upper City finale | Story | Final | Hold the Astral Prism choices you made. Use your full party and allies. |

**Build: Battle Master Fighter** (Martial · Strength)

| Stat | Early | Mid | End |
|---|---|---|---|
| STR | 17 | 18 | 20 |
| DEX | 14 | 14 | 14 |
| CON | 16 | 16 | 18 |

- Weapon: Greatsword / Halberd (Act 1 traders)
- Armour: Heavy armour (Grymforge)
- Feat: Great Weapon Master (Level 4)
- Strength: Three attacks at level 11.
- Strength: Manoeuvres control the field.
- Weakness: Limited magic utility.

**Endings** (draft)

- **Many epilogues:** Decided by the Netherbrain choice, the Emperor vs Orpheus decision, Karlach's fate, and the Dark Urge choice.
- **Dark Urge ending:** Origin-only: embrace or reject Bhaal.

### Divinity: Original Sin 2

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Alexandar | Fort Joy | Varies | Act 1 | Fight during the escape; pick off the magisters first. |
| Bloodmoon Island trial ⚠ | Reaper's Coast | ⚠ | Act 2 | Use teleport and elevation. |
| Braccus Rex | Arx finale | Physical armour first | Final | His death ends the fight; focus him. |

**Build: Summoner + Polymorph** (Support · Intelligence)

- Skills: Summoning (Incarnate) (Fort Joy vendors)
- Skills: Polymorph (Chicken Claw) (Fort Joy)
- Talent: Pet Pal (Level up)
- Strength: Incarnate soaks damage.
- Weakness: Slow start.

**Endings** (draft)

- **Ascend to Divinity:** Become the Divine.
- **Release the Source:** Free the Source to all.
- **Share Divinity:** Give it to a companion or ally, e.g. The Doctor.

### Pillars of Eternity II: Deadfire

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Eothas (story) | Ukaizo | Story | Final | Talk, not fight; your choices decide. |
| Ship captains | Open sea | Varies | Any | Board ships when your crew is strong. |

**Build: Chanter** (Support)

- Class: Chanter (Start)
- Phrase: Ancient Memory (Level up)
- Strength: Strong passive buffs.
- Weakness: Low burst.

**Endings** (draft)

- **Faction endings:** Huana, Príncipi, RDC, Vailian or independent.
- **Watcher's choice:** Your talk with Eothas shapes the epilogue.

### Disco Elysium

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| The Tribunal | Day 4, the Whirling | Skill checks | Story | Save before; it's a chain of checks. |
| The Deserter | The Island | Dialogue | Final | Bring your strongest thoughts. |

**Build: Thinker detective** (Intellect)

| Stat | Early | Mid | End |
|---|---|---|---|
| Intellect | 5 | 5 | 5 |
| Psyche | 2 | 2 | 2 |
| Physique | 1 | 1 | 1 |
| Motorics | 4 | 4 | 4 |

- Thoughts: Thought Cabinet picks (Unlock in dialogue)
- Strength: Huge logic checks.
- Weakness: Low health/morale.

**Endings** (draft)

- **One ending, many shapes:** Your politics, Kim's respect and your case solving shape the closing scenes.

### The Witcher 3

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Griffin | White Orchard | Grapeshot, Aard | Lv 3 | Shoot it down with the crossbow. |
| The Crones | Velen | Story | Mid | Follow the quest choices. |
| Imlerith | Bald Mountain | Golden Oriole, Grapeshot, Aard | Late | Break his shield. Silver sword with Elementa Oil. |
| Eredin | Tedd Deireadh | Specter oil | Final | Use Quen; strike after combos. |

**Build: Alchemy/Sign hybrid** (Signs + bombs)

- Gear: Griffin School set (Witcher gear hunts)
- Mutagens: Red/blue (Alchemy)
- Strength: Igni burns crowds.
- Weakness: Weak in long melee.

**Endings** (draft)

- **Ciri becomes a Witcher:** Positive choices with Ciri (snowballs, Skjall, Avallac'h, the Lodge).
- **Ciri becomes Empress:** Visit Emhyr with her, plus the right choices.
- **Ciri lost:** Too many negative choices.

### Cyberpunk 2077

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Royce | The Pickup | Tech/headshots | Act 1 | Hit the backpack. |
| Adam Smasher | Arasaka Tower | Electric | Final | Take out his back pack. |
| Sandayu Oda | Play It Safe (Act 2) | Shock ⚠ | Act 2 | Fight starts after you unplug the netrunner. Hack his optics; you can spare or kill him. |

**Build: Netrunner** (Quickhacks · Intelligence)

| Stat | Early | Mid | End |
|---|---|---|---|
| Body | 3 | 6 | 6 |
| Reflexes | 3 | 6 | 6 |
| Technical | 3 | 6 | 15 |
| Intelligence | 10 | 20 | 20 |
| Cool | 3 | 6 | 9 |

- Cyberdeck: Tetratronic Rippler (Ripperdoc)
- Hacks: Overheat, Short Circuit (Hack shops)
- Strength: Clear rooms unseen.
- Weakness: Few options vs bosses with no hacks.

**Endings** (draft)

- **The Devil:** Arasaka.
- **The Star:** Aldecaldos.
- **The Sun:** Rogue/Johnny.
- **Temperance:** Johnny lives.
- **Secret ending:** High Johnny relationship ⚠.
- **Path of Least Resistance:** Give up.
- **The Tower:** Phantom Liberty.

### Diablo IV

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Andariel | Act IV | Poison resistance helps | Campaign | Dodge the blade spins. |
| Duriel | Act V | Physical | Campaign | Burrow attacks; keep moving. |
| Lilith | Act VI, Hell | — | Final | Two phases; the platforms crumble. |

**Build: Paladin (Lord of Hatred)** (Holy melee)

- Skill: Blessed Hammer (Paladin)
- Aura: Aura skills (Paladin)
- Strength: Returns Diablo II favourites.
- Weakness: Season balance changes ⚠.

**Endings** (draft)

- **Campaign end:** Lilith's defeat; continues into Vessel of Hatred and Lord of Hatred.

🔒 Online game: no cheat section.

### Path of Exile 2

**Bosses** ✅

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Count Geonor | Act 1 | ⚠ | Act 1 | Dodge-roll his charges. |
| Jamanra | Act 2 | ⚠ | Act 2 | Clear adds first. |
| Doryani | Act 3 | ⚠ | Act 3 | Final boss of Act 3. |

**Build: Starter build** (Varies by class)

- Class: Pick a class (Start)
- Gems: Skill gems (Drops)
- Strength: Check builds after 1.0 launch (11 Dec 2026).
- Weakness: Pre-1.0 data.

**Endings** (draft)

- **Campaign end:** Acts 5–6 added with 1.0; endgame Atlas follows.

🔒 Online game: no cheat section.

### Monster Hunter Wilds

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Chatacabra | Windward Plains | Ice, Thunder | Ch. 1 | Break its tongue. |
| Rey Dau | Windward Plains | Guides differ (Ice?) ⚠; resists Water/Thunder | Story | Avoid the railgun beam. |
| Arkveld | Ruins of Wyveria | Dragon (mainly ends its rage) | Story | Watch its chain whips. |
| Zoh Shia | Final | Dragon | Final | Final story fight. |

**Build: Great Sword** (Big hits)

- Weapon: Great Sword (Smithy)
- Skill: Focus Mode (Default)
- Strength: True Charged Slash.
- Weakness: Slow.

**Endings** (draft)

- **Story end:** Low Rank then High Rank continues.

### Final Fantasy VII Rebirth

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Materia Guardian | Nibelheim (Ch. 1) | Ice ⚠ | Ch. 1 | Stagger it with Sephiroth. |
| Dyne | Corel Prison (Ch. 7) | — | Ch. 7 | Barret solo-style fight. |
| Sephiroth | End of the World (Ch. 14) | — | Final | Use elemental spells when he plants the Masamune. |

**Build: Cloud punisher** (Melee)

- Materia: Lightning, Healing (Shops)
- Weapon: Buster Sword (Start)
- Strength: Punisher counters.
- Weakness: Ranged foes.

**Endings** ✅

- **Single ending:** Leads into the trilogy's final part.

### Final Fantasy XVI

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Garuda | Part 1 | — | Early | Eikon battle; dodge wind gusts. |
| Titan | Part 2 | — | Mid | Multi-stage Eikon fight. |
| Ultima | Origin | — | Final | Final battle. |

**Build: Eikon combo** (Action)

- Abilities: Phoenix, Garuda, Titan (Story)
- Strength: Mix cooldowns.
- Weakness: —

**Endings** (draft)

- **Single ending:** Clive's story ends at Origin.

### Persona 5 Royal

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Kamoshida | Castle of Lust | Varies | Lv 10 | Steal the crown with Ryuji. |
| Okumura | Spaceport of Greed | — | Lv 45 | Kill robots fast. |
| Shido | Cruiser of Pride | — | Lv 65 | Multi-phase. |
| Maruki | Maruki's Lab | — | Lv 80 | Royal final boss. |

**Build: Joker fusion** (Persona fusion)

- Persona: Satanael (Story)
- Persona: Lucifer (Fusion)
- Strength: Max Confidants.
- Weakness: Deadlines.

**Endings** (draft)

- **Normal ending:** Story end 24 Dec.
- **Third Semester:** Max Akechi, Maruki, Kasumi by deadlines ⚠.
- **Bad endings:** Miss deadlines or accept bad deals.

### Persona 3 Reload

**Bosses** ✅

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Magician | 9 Apr | — | Full moon | Dorm roof. |
| Hanged Man | 3 Nov | — | Full moon | Story fight. |
| Nyx Avatar | 31 Jan | Varies by arcana | Final | Each phase changes arcana. |

**Build: Protagonist wildcard** (Persona fusion)

- Persona: Messiah (Fusion)
- Strength: Max Social Links.
- Weakness: —

**Endings** (draft)

- **Normal ending:** Beat Nyx.
- **Bad ending:** Accept Ryoji's offer.

### Metaphor: ReFantazio

**Bosses** ✅

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Grand Cathedral boss ⚠ | Grand Cathedral | ⚠ | Early | First dungeon. |
| Helmsman Cabio, Grand Chief Salva | Skybound Avatar | ⚠ | Late | Penultimate dungeon. |
| Destroyer Charadrius (Louis) | Final | — | Final | Break the three masks. |

**Build: Archetypes** (Class mixing)

- Archetype: Seeker → Prince ⚠ (Progress)
- Strength: Inherit skills.
- Weakness: —

**Endings** (draft)

- **True ending:** Win the tournament.
- **Bad endings:** Fail objectives.

### Dragon Quest XI S

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Jasper Unbound | Tower of Terror ⚠ | — | Act 2 ⚠ | Story fight; Hendrik also duels Shadow Jasper post-game. |
| Mordegon | Act 2 | — | Act 2 | Final of Act 2. |
| Calasmos | Post-game | — | True final | True ending boss. |

**Build: Luminary hero** (Sword + magic)

- Weapon: Sword of Light (Story)
- Strength: Pep powers.
- Weakness: —

**Endings** (draft)

- **Act 2 ending:** Beat Mordegon.
- **True ending:** Beat Calasmos.

### Clair Obscur: Expedition 33

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Eveque | Spring Meadows | ⚠ | Act I | Parry-heavy. |
| Renoir | Act II | ⚠ | Act II | Learn parry timing. |
| The Paintress | Act II | ⚠ | Act II | Story fight. |

**Build: Gustave/Maelle** (Turn-based with parries)

- Pictos: Pictos (Exploration)
- Strength: Perfect parries.
- Weakness: —

**Endings** (draft)

- **Two endings:** Chosen in the final chapter ⚠.

### Final Fantasy XIV

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Lahabrea | The Praetorium | — | ARR end | MSQ duty. |
| Emet-Selch | Amaurot | — | Shadowbringers | Party trial. |
| Meteion | Endwalker | — | Endwalker | Final trial. |

**Build: Any job** (Role-based)

- Job: Tank/Healer/DPS (Classes)
- Strength: Follow rotation guides.
- Weakness: —

**Endings** (draft)

- **Ongoing story:** Continues into Evercold (8.0, 23 Feb 2027).

🔒 Online game: no cheat section.

### Genshin Impact

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Stormterror Dvalin | Mondstadt | — | Prologue | Aim at the weak points. |
| La Signora | Inazuma | — | Ch. II | Two phases. |

**Build: Team building** (Elemental reactions)

- Team: Vaporize/Freeze (Banners)
- Strength: Build reactions.
- Weakness: Gacha.

**Endings** (draft)

- **Ongoing story:** Continues each version.

🔒 Online game: no cheat section.

### Honkai: Star Rail

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Cocolia | Jarilo-VI | — | Story | Break weakness bars. |
| Phantylia | Xianzhou Luofu | — | Story | Multi-phase. |

**Build: Team building** (Weakness break)

- Team: DPS + support + sustain (Banners)
- Strength: Match weaknesses.
- Weakness: Gacha.

**Endings** (draft)

- **Ongoing story:** Planarcadia from 4.0.

🔒 Online game: no cheat section.

### The Elder Scrolls Online

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Molag Bal | Coldharbour | — | Main Quest | Final main quest fight. |

**Build: Any class** (Role-based)

- Sets: Two 5-piece sets (Dungeons)
- Strength: Light-attack weave.
- Weakness: —

**Endings** (draft)

- **Ongoing story:** Seasons from 2 Apr 2026.

🔒 Online game: no cheat section.

### Fire Emblem: Three Houses

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Death Knight | Part 1 | — | Mid | Lure him with ranged units. |
| Rhea (Immaculate One) | Crimson Flower and Silver Snow | — | Final | Kill the summons. |
| Nemesis | Verdant Wind | — | Final | Break his barriers. |

**Build: Dark Flier Byleth** (Mobile mage)

- Class: Dark Flier (Female, Part 2)
- Strength: Warp + Physic.
- Weakness: —

**Endings** (draft)

- **Crimson Flower:** Side with Edelgard.
- **Azure Moon:** Blue Lions.
- **Verdant Wind:** Golden Deer.
- **Silver Snow:** Black Eagles, side with the Church.

### Triangle Strategy

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Route finales ⚠ | Chapter 17 onward | — | Late | Final battle depends on your route. |

**Build: Balanced party** (Tactics)

- Units: Healer + archer (Recruit)
- Strength: Use height.
- Weakness: —

**Endings** ✅

- **Roland route:** Roland.
- **Frederica route:** Frederica.
- **Benedict route:** Benedict.
- **Golden Route:** All Golden Route flags; decided in Chapter 17.

### Unicorn Overlord

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Emperor Galerius | Fevrith/Zenoira ⚠ | — | Final | Final battle. |

**Build: Tactics setup** (If/then rules)

- Unit: Hoplite front (Recruit)
- Strength: Set tactics.
- Weakness: —

**Endings** (draft)

- **Main ending:** Beat Galerius.

### Stardew Valley

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Skull Cavern | Calico Desert | — | Year 1+ | Bring bombs and staircases. |

**Build: Year 1 money plan** (Farming)

- Crop: Strawberries/Blueberries (Pierre's)
- Strength: Keg everything.
- Weakness: —

**Endings** (draft)

- **No ending:** Grandpa's evaluation in Year 3.

### Undertale

**Bosses** (draft)

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Toriel | Ruins | — | Area 1 | Spare repeatedly. |
| Papyrus | Snowdin | — | Area 2 | Spare him. |
| Undyne | Waterfall | — | Area 3 | Flee to Hotland. |
| Sans | Genocide final | — | Final | Hardest fight. |

**Build: Pacifist** (Spare everyone)

- Item: None (—)
- Strength: Spare.
- Weakness: —

**Endings** (draft)

- **Neutral:** Any mix.
- **True Pacifist:** No kills, befriend all.
- **Genocide:** Kill all.

### Hades II

**Bosses** ✅

| Boss | Where | Weak to | When | How to beat it |
|---|---|---|---|---|
| Hecate | Erebus | — | Biome 1 | Watch for her clones. |
| Chronos | Tartarus | — | Underworld final | Dodge the time zones. |
| Typhon | Summit | — | Surface final | Four phases; hidden health bar. |

**Build: Witch's Staff** (Melee/spell)

- Weapon: Witch's Staff (Start)
- Strength: Pick boons with Cast.
- Weakness: —

**Endings** (draft)

- **True ending:** Beat Typhon with the Entropy reagent.

---

---

# Part 5: Site map, navbar, footer, company and legal pages


> Operated by AdNexa Tech, India · support@adnexatech.in · +91 74099 32257. Pages built in `mockup/legal/`.

### Site plan: pages, navbar, footer and legal pages

> Operator: AdNexa Tech, India · contact: support@adnexatech.in · governing law: India. Have a lawyer review the legal pages; this text is a strong draft, not legal advice.

#### 1. Full site map

| Section | URL | Page | In navbar | In footer |
|---|---|---|---|---|
| Home | `/` | Homepage (11 screens) | Logo | Logo |
| Games | `/games/` | All 30 games, filterable | Games ▾ | Games column |
| Game hub | `/[game]/` | e.g. `/elden-ring/` | Mega menu | — |
| Walkthrough | `/[game]/walkthrough/[stage]/` | Stage pages | Guides ▾ | Guides column |
| Bosses | `/[game]/bosses/` | Boss list and boss pages | Guides ▾ | Guides column |
| Builds | `/[game]/builds/` | Build pages | Guides ▾ | Guides column |
| Endings | `/[game]/endings/` | Endings guide | Guides ▾ | Guides column |
| Missables | `/[game]/missables/` | Checklist | Guides ▾ | Guides column |
| Settings & cheats | `/[game]/settings/` | Settings, official codes | Guides ▾ | — |
| Tools | `/tools/` | Build planner, weakness finder, missables, Which RPG next? | Tools | Tools column |
| News | `/news/` | Patches, DLC, seasons, with filters and a countdown | News | Guides column |
| Lore | `/lore/` | Long reads | Lore | — |
| Ask the Codex | `/ask/` | AI answers with sources | ✦ Ask | — |
| Search | `/search/?q=` | Results page | Search pill | — |
| About | `/about/` | Who we are, mission, team | — | Company |
| How we verify | `/how-we-verify/` | Checking process | — | Company |
| Editorial policy | `/editorial-policy/` | Standards, corrections, AI use | — | Company |
| Contact | `/contact/` | Form + emails by topic | — | Company |
| Advertise | `/advertise/` | Ad partners, media kit | — | Company |
| Privacy policy | `/privacy/` | Full policy | — | Legal |
| Terms of use | `/terms/` | Rules for using the site | — | Legal |
| Cookie policy | `/cookies/` | Cookies list + settings | — | Legal |
| Disclaimer | `/disclaimer/` | Not affiliated, accuracy | — | Legal |
| Copyright & takedown | `/copyright/` | Trademarks, takedown requests | — | Legal |
| Accessibility | `/accessibility/` | Our commitment, contact | — | Legal |
| 404 | any missing URL | "You've wandered off the map" | — | — |
| Files | `/ads.txt`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` | Machine files | — | ads.txt link |

#### 2. Navbar (every page)

**Top ticker (34 px):** upcoming dates and new guides; pauses on hover.

**Header (64 px, sticky, glass blur):**
`◈ IRPGUniverse` · **Games ▾** (6 genre columns, all 30 games) · **Guides ▾** (Walkthroughs, Bosses, Builds, Endings, Missables, Settings & cheats) · Tools · News · Lore · *Search or ask… Ctrl K* · **✦ Ask** · ♡ Saved · ☾ theme.

Phones: logo, search and menu on top; bottom tab bar Home · Games · Ask · Saved.
Legal pages use the same navbar, so visitors never feel they've left the site.

#### 3. Footer (every page)

| Column | Links |
|---|---|
| Brand | Logo, one-line mission, newsletter box, social icons ([X], [YouTube], [Discord], [Reddit]) |
| Games | Soulslike · CRPG · Action RPG · JRPG · MMO & Live · Tactics & Cozy · All 30 games |
| Guides | Walkthroughs · Bosses · Builds · Endings · Missables |
| Company | About · How we verify · Editorial policy · Contact · Advertise |
| Legal | Privacy policy · Terms of use · Cookie policy · Disclaimer · Copyright & takedown · Accessibility |

**Bottom bar:** © 2026 AdNexa Tech · *Cookie settings* button · ads.txt · Sitemap · "Guides are written and checked by people; AI helps search them." · "Not affiliated with any game publisher."

#### 4. Legal page layout (all legal pages)

1. Same navbar and ticker.
2. **Hero:** eyebrow "Legal" (or "Company"), page title, "Last updated 9 December 2026", reading time.
3. **Summary box** ("The short version") in plain words at the top.
4. **Two columns:** sticky table of contents on the left; text on the right, max 70 characters a line.
5. Numbered sections with anchor links, tables where useful.
6. **"Questions?" card** at the end linking to the contact page.
7. Same footer.

#### 5. Contact page plan

- **Form:** name, email, topic (General · Guide correction · Advertising · Privacy request · Copyright/takedown · Press), message, optional game, consent checkbox for the privacy policy. Spam protection without a puzzle (honeypot field plus rate limit).
- **After sending:** an on-page confirmation with the expected reply time (2 working days).
- **Direct emails by topic:** support@adnexatech.in (one inbox, topic in the subject).
- **Correction shortcut:** "Found a mistake in a guide? Use the *Suggest a fix* button on that page."
- Postal address for legal notices: India.


---

### Privacy policy

> **The short version:** you can read every guide without an account. We collect as little as we can: basic visit data, your email only if you join the newsletter or contact us, and what you type into Ask the Codex. Your reading progress stays in your own browser. Ads and analytics use cookies only with your consent where the law requires it. You can ask us to see or delete your data at any time.

**Last updated:** 9 December 2026
**Website:** IRPGUniverse (https://www.irpguniverse.com)
**Operated by:** AdNexa Tech, India ("we", "us")
**Privacy contact:** support@adnexatech.in · +91 74099 32257

#### 1. Who this policy covers
This policy explains how we handle personal data when you visit IRPGUniverse, read our guides, use our tools (build planner, missables checklist, Which RPG next?), use Ask the Codex, join our newsletter or contact us. It does not cover other websites we link to, such as game publishers or official patch notes.

#### 2. What we collect

| Data | When | Why |
|---|---|---|
| Device and visit data: IP address, browser, device type, pages viewed, referring page, approximate location (country/city) | Every visit | Keep the site secure and working, count visits, fix errors |
| Cookie and similar IDs | When you allow analytics or ad cookies | Measure use, show and limit ads, prevent ad fraud |
| Email address | You join the newsletter | Send the weekly email |
| Name, email, topic, message, optional game | You use the contact form | Reply to you; act on corrections, privacy or copyright requests |
| Questions you type into Ask the Codex | You use Ask the Codex | Answer the question from our guides; improve answers |
| Theme, saved guides, reading progress, checklist ticks, "Seen it" endings | You use these features | Stored **only in your browser** (local storage); we do not receive them |

We do not ask for and do not want sensitive data (health, religion, government IDs, payment card details). Please don't type personal details into Ask the Codex or the contact form beyond what's needed.

#### 3. How we use your data and our legal bases
- **Running the site and keeping it secure** (legitimate interests).
- **Analytics** to see which guides help and what to fix (consent where required, otherwise legitimate interests).
- **Advertising**, which pays for free guides (consent where required).
- **Newsletter** (consent; unsubscribe link in every email).
- **Replying to messages and handling requests** (legitimate interests, or to meet a legal duty).
- **Ask the Codex**: answering your question (to provide the service you asked for) and reviewing anonymised questions to improve guides (legitimate interests).
- **Legal duties**: tax, accounting, responding to lawful requests.

We do not sell your personal data for money. Where ad cookies count as "selling" or "sharing" under US state laws, you can opt out (see section 9).

#### 4. Ask the Codex (AI)
- Answers are generated from our own published guides, and every answer links to its source section.
- Your question and the answer are processed by our AI service provider a third-party AI model provider under a contract that bars it from using your data to train its own models.
- We keep question logs for up to **90 days**, then delete them or keep only anonymised counts (for example "200 people asked about Malenia").
- AI answers can be wrong. The linked guide is the source; for anything important, read the guide.

#### 5. Cookies and similar tech
We use three kinds. Full list and controls: **Cookie policy**.

| Type | Examples | Can you turn it off? |
|---|---|---|
| Essential | Security, load balancing, remembering your cookie choice | No (the site needs them) |
| Analytics | Google Analytics 4 | Yes |
| Advertising | Google AdSense and other partners listed in our ads.txt | Yes |

Theme, saved guides and progress use your browser's local storage, not cookies, and never leave your device. You can clear them in your browser settings at any time.

#### 6. Who we share data with
- **Hosting and security** (Cloudflare): to serve the site.
- **Fonts**: pages load fonts from Google Fonts, which receives your IP address.
- **Analytics** (Google Analytics 4) and **advertising partners** (as listed in our `ads.txt`), only with consent where required.
- **Email service** (our newsletter provider): to send the newsletter.
- **AI service** (our AI model provider): to answer Ask the Codex questions.
- **Authorities**: when the law requires it.
- **A buyer or successor** if the site is sold; this policy keeps applying.

Each provider handles data under a contract and only for our purposes.

#### 7. International transfers
Our providers may process data outside your country, including in the United States. Where the law requires, we use safeguards such as the EU Standard Contractual Clauses or an adequacy decision.

#### 8. How long we keep data

| Data | Kept for |
|---|---|
| Server logs | 30 days |
| Analytics | Up to 14 months |
| Ask the Codex logs | 90 days, then anonymised |
| Contact messages | 2 years after the last reply |
| Newsletter email | Until you unsubscribe |
| Legal and accounting records | As long as the law requires |

#### 9. Your rights
Depending on where you live (for example under the GDPR/UK GDPR, India's Digital Personal Data Protection Act 2023, or US state laws such as California's CCPA/CPRA), you can:
- see the data we hold about you, and get a copy;
- correct it;
- delete it;
- object to or limit how we use it, including for direct marketing;
- withdraw consent at any time (this doesn't affect what we did before);
- opt out of "selling" or "sharing" for targeted ads: use **Cookie settings** in the footer, or turn on Global Privacy Control in your browser, which we honour;
- complain to your data protection authority.

To use a right, email support@adnexatech.in or use the contact form with the topic *Privacy request*. We reply within 30 days and may ask you to confirm your identity. We won't treat you differently for using your rights.

#### 10. Children
IRPGUniverse is a general-audience site for gamers and is **not directed at children under 13** (or under 16 in some countries). We don't knowingly collect personal data from children. If you believe a child has sent us personal data, contact us and we'll delete it. Some games we cover are rated for adults; our guides note age ratings.

#### 11. Security
We use HTTPS everywhere, limit who can access data, and keep providers to the same standard. No system is perfectly secure; if a breach affects you, we'll tell you and the authorities as the law requires.

#### 12. Links to other sites
Guides link to publishers, official patch notes and community maps. Their privacy policies apply when you visit them.

#### 13. Changes to this policy
We'll update the date at the top when we change this policy. For important changes we'll show a notice on the site or email newsletter subscribers.

#### 14. Contact
AdNexa Tech, India
Privacy: support@adnexatech.in
**Grievance Officer (India, DPDP Act 2023):** Grievance Officer, AdNexa Tech, support@adnexatech.in, +91 74099 32257. We acknowledge grievances within 48 hours and resolve them within 30 days.


---

### Terms of use

> **The short version:** read and share our guides freely for personal use; don't copy them wholesale. Guides are checked carefully but can be wrong. Be decent in anything you send us. We're not affiliated with game publishers.

**Last updated:** 9 December 2026
**Operated by:** AdNexa Tech, India

#### 1. Accepting these terms
By using IRPGUniverse you agree to these terms and our Privacy policy. If you don't agree, please don't use the site.

#### 2. Who can use the site
The site is for a general audience aged 13 or over. If you're under 18, use it with a parent or guardian's permission.

#### 3. Our content
Guides, text, layouts, maps we draw, screenshots we take, the IRPGUniverse name and logo belong to us or our licensors.
- **You may:** read, print or save pages for personal use, and share links.
- **You may not:** copy whole guides or large parts onto other sites, apps or AI training datasets, remove credits, or present our work as yours.
- Short quotes with a link back to the page are welcome.

#### 4. Game names, art and trademarks
Game names, logos, characters and official art belong to their publishers. We use them to identify and discuss the games (fair use / fair dealing for commentary and reference). IRPGUniverse is **not affiliated with, endorsed by or sponsored by** any game publisher.

#### 5. Accuracy
We play, check and mark every guide (✅ checked, ⚠ being checked), but games change with patches and mistakes happen. Guides are provided "as is". Always keep backup saves before big choices. Found an error? Use *Suggest a fix* or the contact page.

#### 6. Ask the Codex (AI)
Ask the Codex answers from our guides and links to its sources, but AI can be wrong or incomplete. Don't rely on it for anything outside gaming. Don't type personal or sensitive information into it. Don't try to make it produce harmful or illegal content.

#### 7. Cheats, mods and fair play
We only publish official cheat codes, settings, single-player console commands and single-player mods. We never publish hacks for online games. Using mods may break a game's own terms or void support; you use them at your own risk.

#### 8. Things you must not do
- Break the law or anyone's rights using the site.
- Scrape, mirror or bulk-download the site, or overload it.
- Try to hack, probe or bypass security.
- Send spam, abuse, hate, harassment or malware through any form.
- Pretend to be someone else.

#### 9. What you send us
When you send corrections, suggestions or feedback, you let us use them to improve the site without payment. Don't send anything you don't have the right to share.

#### 10. Ads and links
The site is free because of ads. Advertisers are responsible for their own ads. Links to other sites are for convenience; we don't control them.

#### 11. Liability
To the extent the law allows, we aren't liable for indirect losses, lost saves, lost progress or damage from using the site or following a guide. Nothing here limits rights you have that can't be limited by law.

#### 12. Changes and suspension
We may change, pause or remove parts of the site, and update these terms. The date at the top shows the latest version.

#### 13. Law and disputes
These terms are governed by the laws of India, and Indian courts handle disputes, unless your local consumer law gives you other rights.

#### 14. Contact
support@adnexatech.in · +91 74099 32257 · India


---

### Cookie policy

> **The short version:** essential cookies keep the site running. Analytics and ad cookies only load if you allow them. Your theme and reading progress live in your browser's storage and never reach us. Change your choice any time with **Cookie settings** in the footer.

**Last updated:** 9 December 2026

#### 1. What cookies are
Cookies are small files a site stores in your browser. "Local storage" is similar but stays on your device and isn't sent to us.

#### 2. What we use

| Name | Type | Set by | Purpose | Lasts |
|---|---|---|---|---|
| `irpg_consent` | Essential | Us | Remembers your cookie choice | 12 months |
| `__cf_bm`, `cf_clearance` | Essential | Cloudflare | Blocks bots and attacks | 30 min / up to 1 year |
| `_ga`, `_ga_*` | Analytics | Google Analytics 4 | Counts visits and pages | Up to 14 months |
| `__gads`, `__gpi`, `IDE` | Advertising | Google AdSense and partners in `ads.txt` | Show and limit ads, measure them, stop fraud | Up to 13 months |
| `theme`, `er-liurnia`, `*-end-*` | Local storage | Us | Theme, progress, checklist ticks | Until you clear them |

We review this list whenever we add a provider.

#### 3. Your choices
- **Cookie settings** (footer): turn analytics and advertising on or off.
- **Global Privacy Control:** we treat it as an opt-out of ad "selling/sharing".
- **Your browser:** block or delete cookies and local storage. Blocking essential cookies may break parts of the site.

#### 4. More information
See the Privacy policy, or email support@adnexatech.in.


---

### Contact us

> **The short version:** use the form below and pick a topic; we reply within 2 working days. For a mistake in a guide, the *Suggest a fix* button on that page is fastest.

#### Write to us
**Form fields:** name, email, topic (General · Guide correction · Advertising · Privacy request · Copyright/takedown · Press), optional game, message, privacy-policy consent tick, hidden spam trap. On send: on-page confirmation.

#### Email
Write to **support@adnexatech.in** and put the topic in the subject line (General, Correction, Advertising, Privacy request, Copyright, Press).

#### Phone
Mobile: **+91 74099 32257**. For corrections and privacy requests, email is faster and gives you a written record.

#### Postal address
AdNexa Tech, India (for legal notices only).

#### What happens next
1. You get an on-screen confirmation.
2. A person reads your message; we reply within 2 working days.
3. Corrections that check out are fixed and the guide's "Checked" date is updated.


---

### About IRPGUniverse

> **The short version:** IRPGUniverse is a calm, trustworthy home for RPG players: clear guides for 30 of the best RPGs, checked by people and easy to search.

#### Our mission
Help every player finish the RPGs they love, without spoilers they didn't ask for and without wading through filler.

#### What we cover
30 games across six genres: Soulslike, CRPG, Action RPG, JRPG, MMO & Live, and Tactics & Cozy. Each has a walkthrough, bosses, builds, endings and settings.

#### How we're different
- **Checked, and marked:** every guide shows what's verified (✅) and what's still being checked (⚠).
- **Answer first:** every page opens with the short answer.
- **Spoilers are opt-in.**
- **AI that cites:** Ask the Codex only answers from our guides and links to them.

#### The team
IRPGUniverse is run by AdNexa Tech's editorial team of RPG players. Each guide shows its writer and the date it was last checked.



---

### How we verify guides

> **The short version:** play it, check it against trusted sources, then mark it.

#### 1. Play
Writers play each stage on the current patch and take their own screenshots.

#### 2. Check
Facts are compared with official patch notes, publisher pages and at least one trusted guide source. Conflicts are noted, not guessed.

#### 3. Mark
- ✅ **Checked:** confirmed in-game or by official sources, with the patch and date.
- ⚠ **Being checked:** not yet confirmed; treat with care.

#### 4. Re-check
After each major patch we re-check affected pages and update the "Checked on" date.

#### 5. Fix fast
Reader corrections are reviewed within 2 working days.



---

### Editorial policy

> **The short version:** accurate, original, independent, and honest about AI.

#### Standards
- Original writing; no copying other guides.
- Our own screenshots, or official press-kit images with credit.
- Clear dates and patch numbers on every guide.

#### Independence
Advertisers and publishers never decide what we write. Sponsored content, if any, is clearly labelled "Sponsored".

#### Corrections
We fix mistakes quickly and note significant corrections at the bottom of the page.

#### How we use AI
- People write and check every guide.
- AI helps with search, Ask the Codex and first drafts of summaries; an editor reviews anything published.
- AI answers always cite the guide they come from.

#### Cheats and fair play
Only official codes, settings, single-player commands and single-player mods. Never online hacks.



---

### Advertise with us

> **The short version:** reach RPG players with clean, clearly labelled ads that never interrupt reading.

#### Our audience
Players of Soulslikes, CRPGs, JRPGs, action RPGs, MMOs and cozy games, mostly aged 18–34. Ask us for current traffic figures.

#### Ad rules
- At most 3 ad slots per long page, never above the summary box.
- No pop-ups, auto-playing sound or mobile interstitials.
- Every slot is labelled "Advertisement" and has a fixed height.

#### Partners
Our authorised sellers are listed in `ads.txt`.

#### Contact
support@adnexatech.in (subject: Advertising) · media kit on request.



---

### Disclaimer

> **The short version:** we're fans, not the publishers; guides can be wrong after patches.

#### Not affiliated
IRPGUniverse is not affiliated with, endorsed or sponsored by any game developer or publisher. All game names, logos and art belong to their owners.

#### Accuracy
Guides are checked carefully but games change. Content is provided "as is" without warranty. Keep backup saves before major choices.

#### AI answers
Ask the Codex can be wrong; the linked guide is the source.

#### External links
We aren't responsible for content on sites we link to.

#### Ads
Ads are served by third parties; an ad is not our recommendation.



---

### Copyright and takedown

> **The short version:** we respect creators. If you think something here infringes your rights, tell us and we'll act fast.

#### Our content
Guides, our screenshots and maps we draw are © `AdNexa Tech`. Short quotes with a link back are welcome.

#### Others' content
Game names, art and trademarks belong to their owners and are used for identification and commentary.

#### Takedown requests
Email support@adnexatech.in with:
1. Your name and contact details.
2. The work you own.
3. The exact URL on our site.
4. A statement that you believe in good faith the use isn't authorised.
5. A statement that your notice is accurate and you're the owner or authorised to act.
6. Your signature (typed is fine).

We reply within 5 working days and remove content that infringes.

#### Counter-notice
If we removed your content by mistake, reply with the details and we'll review it.



---

### Accessibility

> **The short version:** we aim for WCAG 2.2 AA and want to hear about anything that gets in your way.

#### What we do
- Colour contrast that meets WCAG 2.2 AA in light and dark themes.
- Full keyboard use with a visible focus outline.
- Real alt text on images and captions on videos.
- Text that resizes to 200% without breaking.
- Spoiler covers announced to screen readers.
- Animations turn off when your device asks for reduced motion.

#### Known gaps
Some older screenshots still need full alt text; we're adding it as each guide is re-checked.

#### Tell us
support@adnexatech.in or the contact form, topic *General*. We reply within 2 working days.


---

# Part 6: News page

**Page plan:** hero; "Next big date" card with a live countdown; "Coming up" list; sticky filter bar (type chips + game dropdown); news feed where each item shows date, game, type, a checked badge, headline, "What it means for you", source and a link to the affected guides; sidebar with newsletter, Ask about a patch, one ad. Built from `tools/build_news.py`.


> Data behind `mockup/news.html`. Dates come from the fact-checked codex.

| Date | Game | Type | Headline | What it means | Source |
|---|---|---|---|---|---|
| 2027-02-23 | Final Fantasy XIV | Expansion | Evercold (8.0) expansion launches | New story after Dawntrail. Finish the 7.x patch quests before launch. Job guides get re-checked at launch. | Square Enix |
| 2026-12-22 | Honkai: Star Rail | Version | Version 4.8 goes live | New story chapter and banners. Endgame modes reset with the new cycle. | HoYoverse |
| 2026-12-16 | Genshin Impact | Version | Version 7.3 arrives | New events and banners. Check team guides after the update. | HoYoverse |
| 2026-12-11 | Path of Exile 2 | Launch | Version 1.0 launches with Acts 5 and 6 | The campaign is complete: Oriath, 24 new areas, 18 bosses. Interludes are removed. Our walkthrough is rewritten for 1.0. | Grinding Gear Games |
| 2026-12-09 | IRPGUniverse | Guide update | All 30 walkthroughs fact-checked | 208 open checks cut to 139. Fixes to Lies of P, Dark Souls III and Persona 3 Reload guides. | IRPGUniverse |
| 2026-08-28 | Elden Ring | Port | Tarnished Edition launches on Switch 2 | Base game plus Shadow of the Erdtree. Our settings guide covers Switch 2. | Bandai Namco |
| 2026-04-28 | Diablo IV | Expansion | Lord of Hatred expansion released | Mephisto campaign. New classes: Paladin and Warlock. | Blizzard |
| 2026-04-14 | Hades II | Port | Hades II arrives on PS5 and Xbox | Same content as PC and Switch. Our biome guide applies to every platform. | Supergiant Games |
| 2026-04-02 | The Elder Scrolls Online | Season | ESO moves to seasons | Season Zero: Dawn and Dusk. Story content now arrives through the year. | ZeniMax Online |
| 2026-02-13 | Honkai: Star Rail | Version | 4.0 "No Aha at Full Moon" opens Planarcadia | New world: Planarcadia. A collectible card game mode arrives. | HoYoverse |
| 2025-12-04 | Elden Ring Nightreign | DLC | The Forsaken Hollows DLC released | New Nightfarers: Scholar and Undertaker. New Nightlords: the Balancers and the Dreglord. 8 new Night Bosses, including Knight Artorias. | Bandai Namco |


---

# Part 7: Tech stack and Codex build prompt


> Operator: AdNexa Tech, India · support@adnexatech.in · +91 74099 32257
> Target: Hostinger **Node.js web app** hosting (hPanel → Websites → Add Website → Node.js web app), deployed from GitHub.

### 1. What Hostinger gives us (checked Dec 2026)

| Fact | Consequence for us |
|---|---|
| Auto-detects Astro, Next.js, Express, Nuxt, SvelteKit, Fastify, Hono and others; Astro runs in server mode | Use **Astro**, which Hostinger detects with no custom config |
| Node.js 18, 20, 22 and 24 selectable | Pin **Node 22 LTS** (`engines` + `.nvmrc`) |
| You set root directory, build script and output directory in hPanel; a `package.json` must sit at the app root | Single app at repo root, no monorepo |
| Connecting a GitHub repo (via the Hostinger GitHub App) **deploys on every push** | Deploy only from a protected `production` branch that CI fast-forwards after tests pass |
| Plan eligibility differs between Hostinger pages (Business Web Hosting / Cloud plans) | Confirm the plan in hPanel before launch |
| MySQL databases and email are included on these plans | Use Hostinger **MySQL** for form data and Hostinger **SMTP** for mail |

Sources: [Hostinger Node.js options](https://www.hostinger.com/support/node-js-hosting-options-at-hostinger/) · [Creating a Node.js app](https://docs.hostinger.com/node.js/creating-an-app) · [Node.js overview](https://docs.hostinger.com/node.js/overview)

### 2. The stack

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

### 3. Repository layout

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

### 4. Environment variables (set in hPanel, never committed)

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

### 5. Ask the Codex design

1. At build time, every guide page is split into sections and written to a JSON index (`dist/server/ask-index.json`): `{id, url, title, game, text}`.
2. On a question, the server picks the game (from the page the reader is on, or keyword match), loads that game's sections (well under the context window) and sends them as **`document` blocks with `citations: {enabled: true}`**, plus a cached system prompt: answer only from the documents, say "not in our guides yet" otherwise, no spoilers past the reader's chosen stage.
3. Request: `claude-opus-5-5`, `max_tokens` 2,000, `output_config: {effort: "low"}`, streamed to the browser as Server-Sent Events, `cache_control` on the documents so repeat questions about the same game are cheap, beta `server-side-fallback-2026-07-01` with `fallbacks: "default"`.
4. The browser renders the answer, then each citation as a link to `url#section`.
5. Guard rails: Zod-validated question (max 500 chars), per-IP daily limit in MySQL, `stop_reason` checked (`refusal` → polite message), typed SDK errors mapped to 429/503, no personal data stored, only the question count.

### 6. Performance and SEO budget

- Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Every page: unique `<title>`, meta description, canonical, Open Graph image, JSON-LD (`VideoGame`, `Article`, `BreadcrumbList`, `FAQPage` where relevant), `sitemap-index.xml`, `robots.txt`.
- Old mockup paths (`games/elden-ring/boss.html`) 301 to clean URLs (`/games/elden-ring/boss/`) via Astro redirects.

### 7. Launch checklist (human steps Codex cannot do)

1. Confirm the Hostinger plan supports Node.js web apps.
2. hPanel: create the MySQL database and a `no-reply@` mailbox; copy credentials into the app's environment variables.
3. hPanel: Add Website → Node.js web app → connect GitHub (install the Hostinger GitHub App on the repo) → branch `production` → settings from section 3.
4. Point the domain's DNS through Cloudflare to Hostinger; SSL "Full (strict)".
5. Create the Anthropic API key and paste it into hPanel.
6. Add GA4 and AdSense IDs once accounts are approved.
7. Name the Grievance Officer and add the postal address (still generic).
8. Have a lawyer review the legal pages.


## Codex prompt


> Copy everything below the line into Codex. Put this whole `irpguniverse-codex` folder (unzipped `IRPGUniverse-Package.zip`) in the repository first, under `/source`.

---

You are building **IRPGUniverse**, a production gaming-guide website for **AdNexa Tech** (India · support@adnexatech.in · +91 74099 32257), and deploying it to **Hostinger Node.js web app hosting** through GitHub. Work autonomously until every acceptance check in section 9 passes. Do not ask me questions; where something is undecided, choose the option in this prompt, record it in `DECISIONS.md`, and continue.

#### 1. Source material (read all of it first)

Everything is in `/source`:
- `IRPGUniverse-FINAL.md`: the complete design spec, 30-game codex, walkthroughs, bosses, builds, endings, site plan, legal pages and news. **This is the source of truth for content.**
- `IRPGUniverse-Tech-Stack.md`: the stack, layout, env vars, Ask design and launch checklist. **Follow it exactly.**
- `mockup/`: the finished HTML/CSS/JS design (homepage, game hub, stage, boss, build, endings, news, 30 game folders, 11 legal pages). **Match it visually, 1:1.** `pages.css`, `polish.css`, `games/games.css` and `pages.js` are the design system.
- `tools/*.py`: the Python generators that produced the mockup. Their data (`games_data.py`, `build_news.py`, `legal/*.md`) is the structured content to migrate.
- `walkthroughs/*.md`, `legal/*.md`.

Content rules: do not invent game facts. Copy text from the source. Items marked ⚠ in the source stay marked "unverified" on the site. Keep every legal page's wording, operator name, email and phone exactly.

#### 2. Stack (non-negotiable)

Node.js 22 LTS · npm · Astro 5 with `@astrojs/node` (`mode: "standalone"`) · TypeScript strict · Astro content collections with Zod schemas · vanilla TS islands (no React/Vue) · Pagefind search · MySQL via `mysql2` + Drizzle ORM · Nodemailer over Hostinger SMTP · Zod for all input · `@anthropic-ai/sdk` for Ask the Codex · Vitest, Playwright, `@axe-core/playwright`, linkinator, Lighthouse CI, ESLint, Prettier, `astro check` · GitHub Actions.

#### 3. Build steps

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

#### 4. Ask the Codex (Claude API)

Implement per Tech-Stack section 5:
- Build step writes `ask-index.json`: every guide section as `{id, url, title, game, text}`.
- `src/lib/ask.ts`: `new Anthropic()` (reads `ANTHROPIC_API_KEY`). Use `client.beta.messages.stream({ model: "claude-opus-5-5", max_tokens: 2000, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default", output_config: { effort: "low" }, system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }], messages: [{ role: "user", content: [...documentBlocks, { type: "text", text: question }] }] })`. Each document block: `{ type: "document", source: { type: "text", media_type: "text/plain", data: section.text }, title: section.title, context: section.url, citations: { enabled: true } }`, with `cache_control: { type: "ephemeral" }` on the last document.
- System prompt: answer only from the documents; if they do not cover it, say "That isn't in our guides yet" and suggest the closest guide; no spoilers beyond the stage the reader passes; short, plain answers.
- Stream text to the browser as SSE; at the end send the citations (title + url) so the UI shows source links. Check `stop_reason`: on `"refusal"` send a polite fallback message. Map `Anthropic.RateLimitError` → 429, other `Anthropic.APIError` → 503. Never send the API key or raw errors to the client.
- Limit: `ASK_DAILY_LIMIT` per IP per day (hashed IP in `rate_limits`), question 3–500 chars.
- Unit tests mock the SDK; one optional live test runs only when `ANTHROPIC_API_KEY` is set.

#### 5. Tests (all must pass locally and in CI)

- **Unit (Vitest)**: content schemas, import script reproducibility, every API route (valid, invalid, honeypot, rate limit, DB down), consent logic, Ask citation mapping.
- **E2E (Playwright, against `npm run build && npm run start` with a MySQL service container)**: navbar and footer links on every page type; news filters and countdown; game hub → stage → boss/build/endings; search returns results; contact form success and validation errors; newsletter; cookie banner accept/reject/GPC; Ask box streams an answer (mocked); every old `.html` URL redirects; 404 page.
- **Accessibility**: axe on every page template, zero serious/critical violations; keyboard-only navigation of navbar, filters, cookie panel, Ask box.
- **Links**: linkinator over `dist`, zero broken internal links.
- **Lighthouse CI** on `/`, a game hub, a boss page, `/news/`, `/legal/privacy/`: mobile Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- **Content parity**: a test that every game, boss, build, ending, news item and legal page in `/source` exists on the built site.

#### 6. CI/CD

- `.github/workflows/ci.yml` on every push and PR: `npm ci` → lint → `astro check` → unit → build → db migrate (MySQL service) → E2E → a11y → links → Lighthouse. Cache npm and Playwright browsers.
- `.github/workflows/promote.yml`: when `ci.yml` succeeds on `main`, fast-forward the `production` branch to that commit (`git push origin <sha>:production`). Hostinger watches `production` and auto-deploys every push.
- After promotion, a post-deploy job waits for `${SITE_URL}/api/health` to report the new `version` (commit SHA, up to 10 min), then runs a smoke Playwright suite against the live URL (home, one game, news, privacy, contact page loads; no form submissions). If smoke fails, it force-pushes the previous good SHA to `production` (rollback) and fails loudly.
- Repository secrets used by CI: `SITE_URL` only. The Anthropic key, DB and SMTP credentials live in hPanel, not GitHub.

#### 7. Hostinger configuration (write it into `DEPLOY.md`)

hPanel → Websites → Add Website → Node.js web app → GitHub → this repo, branch `production`. Framework: Astro (auto-detected). Node 22. Root `/`. Build command `npm ci && npm run build && npm run db:migrate`. Start command `npm run start`. Environment variables: all from `.env.example`. Document Cloudflare DNS (proxied, SSL Full strict), how to view logs, how to roll back (push an older SHA to `production`), and the human launch checklist from Tech-Stack section 7.

#### 8. Working rules

- Commit in small, logical steps on `main` with clear messages; open no PRs unless the repo requires them.
- Never commit secrets; `.env` stays local. Fail CI if a secret pattern is found (`gitleaks`).
- Keep `README.md` current: setup, scripts, content editing (add a game, add a news item), deploy.
- If a step blocks on something only I can provide (Hostinger login, API keys, DNS), finish everything else, mark the step in `DEPLOY.md` under "Waiting on owner", and continue.

#### 9. Acceptance checks (done means all true)

1. `npm ci && npm run build` succeeds from a clean clone on Node 22.
2. All test suites in section 5 pass in GitHub Actions on `main`.
3. The built site contains every page from `/source/mockup`, at clean URLs, visually matching the mockup.
4. Contact, newsletter and Ask work end-to-end against a real MySQL in CI (Ask mocked).
5. No secret in the repo; `gitleaks` clean.
6. `production` branch exists and is updated automatically after green CI; `DEPLOY.md` lists exact hPanel settings.
7. Once I connect Hostinger to the repo, the live `/api/health` returns `ok: true` with the deployed SHA and the smoke suite passes.

Finish with a short report: what was built, test results, anything in "Waiting on owner".
