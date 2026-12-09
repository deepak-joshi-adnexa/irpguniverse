# Site plan: pages, navbar, footer and legal pages

> Operator: AdNexa Tech, India · contact: support@adnexatech.in · governing law: India. Have a lawyer review the legal pages; this text is a strong draft, not legal advice.

## 1. Full site map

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

## 2. Navbar (every page)

**Top ticker (34 px):** upcoming dates and new guides; pauses on hover.

**Header (64 px, sticky, glass blur):**
`◈ IRPGUniverse` · **Games ▾** (6 genre columns, all 30 games) · **Guides ▾** (Walkthroughs, Bosses, Builds, Endings, Missables, Settings & cheats) · Tools · News · Lore · *Search or ask… Ctrl K* · **✦ Ask** · ♡ Saved · ☾ theme.

Phones: logo, search and menu on top; bottom tab bar Home · Games · Ask · Saved.
Legal pages use the same navbar, so visitors never feel they've left the site.

## 3. Footer (every page)

| Column | Links |
|---|---|
| Brand | Logo, one-line mission, newsletter box, social icons ([X], [YouTube], [Discord], [Reddit]) |
| Games | Soulslike · CRPG · Action RPG · JRPG · MMO & Live · Tactics & Cozy · All 30 games |
| Guides | Walkthroughs · Bosses · Builds · Endings · Missables |
| Company | About · How we verify · Editorial policy · Contact · Advertise |
| Legal | Privacy policy · Terms of use · Cookie policy · Disclaimer · Copyright & takedown · Accessibility |

**Bottom bar:** © 2026 AdNexa Tech · *Cookie settings* button · ads.txt · Sitemap · "Guides are written and checked by people; AI helps search them." · "Not affiliated with any game publisher."

## 4. Legal page layout (all legal pages)

1. Same navbar and ticker.
2. **Hero:** eyebrow "Legal" (or "Company"), page title, "Last updated 9 December 2026", reading time.
3. **Summary box** ("The short version") in plain words at the top.
4. **Two columns:** sticky table of contents on the left; text on the right, max 70 characters a line.
5. Numbered sections with anchor links, tables where useful.
6. **"Questions?" card** at the end linking to the contact page.
7. Same footer.

## 5. Contact page plan

- **Form:** name, email, topic (General · Guide correction · Advertising · Privacy request · Copyright/takedown · Press), message, optional game, consent checkbox for the privacy policy. Spam protection without a puzzle (honeypot field plus rate limit).
- **After sending:** an on-page confirmation with the expected reply time (2 working days).
- **Direct emails by topic:** support@adnexatech.in (one inbox, topic in the subject).
- **Correction shortcut:** "Found a mistake in a guide? Use the *Suggest a fix* button on that page."
- Postal address for legal notices: India.
