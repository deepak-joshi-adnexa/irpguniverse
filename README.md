# IRPGUniverse

RPG guides, walkthroughs, game news, and publisher pages for AdNexa Tech.

## Author

IRPGUniverse was written by Deepak Joshi, known in the coding community as **CodeHippies** and the founder of **Dharmarth Labs**.

## Local development

Use Node.js 22 and npm. Run npm ci, then npm run dev. The content snapshot is already generated. Copy .env.example to .env for Astro development. For production commands, export the values in the environment or use the hosting app’s environment settings.

Build with npm run build and start with npm run start. Pagefind indexes the generated HTML. Run npm run db:migrate with DATABASE_URL set. Run npm run check, npm run lint, and npm test for local validation. See DEPLOY.md for CI and hosting.

## Editing content

The delivered package is kept under source. Edit the matching walkthrough, mockup or generator data and run npm run import:mockup with Python 3 installed. Set PYTHON to the interpreter path if it is named differently. The importer reads Python literal data without running the source generators. Update the corresponding mockup when a data edit changes display content, then commit the generated collection files and public assets. Review the clean URLs before publishing.

Edit published boss, build and ending guides in `src/content/combat-guides.json`. Keep each encounter ID stable so Boss Finder links continue to work. Each build needs gear, stat priorities, upgrade locations, play instructions and its own HTTPS references. The importer refreshes the generated guide inventory.

For a new game, add its metadata, walkthrough, combat guides and corresponding mockup pages. Keep slug names consistent and retain unverified markers until the facts are sourced.

Write original newsroom articles in `src/content/news-briefings.json` and add their credited 1200 × 630 WebP graphics to `public/editorial/`. Use a stable ID, an accurate publication timestamp, a direct answer, source links, and a distinct search description and card summary. Use `News` for reporting, `Preview` for announced releases, and `Explainer` for practical questions. Add relevant `topics`, and use `questions` for sourced answers displayed in the article. Add `release` with the publisher’s date, exact platforms, and release stage to place a story on the release radar.

The sitemap index lists canonical articles and topic pages. `/news/sitemap.xml` lists original reports and Studio Dispatches published in the last 48 hours. Older stories remain in the regular sitemaps.

## Game imagery

Game artwork and wordmarks belong to their respective rights holders. The editorial guides use publisher promotional assets from Steam, Nintendo, Atlus, and PlayStation. The WebP files in `public/game-art` use the guide slug for key art and the same slug plus `-logo` for standalone wordmarks where available.

The homepage hero serves a new lineup from `scripts/featured-worlds.mjs` at midnight UTC. Each five-day cycle features all 30 games once. Keep each lineup at six slugs and maintain at least five library genres per day. The portraits live in `public/worlds` at 240 and 384 pixels wide. Most are cropped from the guide artwork. [Unicorn Overlord artwork from Atlus](https://atlus.com/atlus-titles/unicorn-overlord/?ItemID=18) and [Path of Exile 2 artwork from Steam](https://store.steampowered.com/app/2694490/Path_of_Exile_2/).

The homepage Field Notes are original editorial explainers in `src/content/field-notes.json`. Link each new note to the relevant guide sections and keep its opening answer visible in the article. The compass mark and atlas artwork in `public/brand` were generated with built-in image generation using a flat antique-gold compass with a violet core on transparency and a lantern-lit fantasy cartographer's desk with a dark left side.
