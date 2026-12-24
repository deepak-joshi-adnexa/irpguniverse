# Deployment

## Direct Hostinger releases

The production deployment can use a ZIP of the committed Git tree. Build with npm run build on Node 22.23.4 or later in the Node 22 line. Configure the Node app entry file as server.js. The entry point applies the idempotent MySQL migration when DATABASE_URL is configured before starting the app.

The archive records its commit SHA automatically. Keep GitHub as the source backup and push the commit for each change. The archive excludes local tooling, build output, environment files, and credentials. Advertising remains disabled and ads.txt declares that there are no authorized sellers.

Hostinger provisioned a dedicated MySQL database for the live Node.js app on December 9, 2026. After the automatic restart, the homepage and `/api/health` returned HTTP 200, and health reported `db: up`. The earlier database remains assigned to the domain.

## Archive and newsroom

The WordPress archive preserves the 44 public article paths, post IDs and image paths recovered from the pre-cutover SQL backup. Every original path now serves an editorial article with the date of the new edition. The original records are available in Git history. The app redirects WordPress post-ID queries and old page aliases and provides a topic index at `/archive/`.

Run `npm run newsroom:publish` from the active release directory. Hostinger Cron Jobs runs it daily against 25 official Steam publisher feeds. The job publishes up to one dispatch per UTC day, requires a concrete change from the studio’s notes, labels test builds, and skips duplicate versions, promotions, and older announcements. The homepage and news desk fetch the same validated edition file. The initial edition ships with the release and later dispatches are written atomically to `~/.irpguniverse/newsroom.json` outside the public directory. For local testing, point `IRPG_NEWSROOM_FILE` to a scratch JSON path and use `npm run newsroom:publish -- --dry-run`.

The separate 9 a.m. Asia/Kolkata Codex schedule researches and writes original gaming coverage and explainers. Illustrated articles and their at-a-glance summaries are committed in `src/content/news-briefings.json` and released after CI passes. Each process can skip a day when its sources do not support a new story.

## Hostinger

IRPGUniverse is deployed directly from the release ZIP. In the existing Hostinger app use Node 22, root /, build script build, output directory dist, and entry file server.js. Each committed release is also pushed to GitHub as a backup. The Hostinger deployment can be rolled back by republishing the previous successful archive deployment in hPanel.

Set STAGING=1 for a staging instance to prevent indexing. Use separate or disposable database and SMTP fixtures there. Run npm audit --omit=dev against the deployed lockfile before cutover.

Set SITE_URL in GitHub Actions secrets for the smoke job. The build records its SHA from APP_VERSION, GITHUB_SHA, COMMIT_SHA or the checked-out Git history. Confirm that the Hostinger build gets one of these values before enabling production smoke verification. Never copy MySQL or SMTP credentials to GitHub. Use a durable random value for RATE_LIMIT_SECRET in hPanel.

For Cloudflare, point the web records to the Hostinger endpoint, preserve existing mail records, and set SSL to Full (strict) after confirming the origin certificate. Cache versioned static assets and keep /api/ uncached. Serve robots.txt and ads.txt directly.

Review application logs in the Node.js web app’s hPanel dashboard. After republishing a previous release from hPanel, verify its SHA at `/api/health` and rerun the smoke checks.

## Waiting on owner

- Configure an authorized SMTP sender and enter the SMTP credentials and `RATE_LIMIT_SECRET` in hPanel. Add these to the existing environment and preserve the database variables Hostinger generated. Verify contact and newsletter confirmation after the restart.
- Configure GA4 only if approved.
- Supply the named Grievance Officer and postal address, and arrange review of the supplied legal wording before launch.
- If newsletter forwarding is desired, set NEWSLETTER_API_KEY to an authorized Brevo API key and NEWSLETTER_LIST_ID to its numeric list ID. Forwarding runs only after the subscriber follows the confirmation link.

## Advertising release

The app does not load advertising scripts. The advertising settings control is disabled and the site sends denied ad signals, including when a browser has a saved opt-in. The root ads.txt declares no authorized sellers using the IAB placeholder. Setting ADSENSE_CLIENT alone does not activate ads.

Before a separate advertising release, configure a Google-certified TCF 2.3 CMP for relevant regions. Verify the CMP registration and consent signals on hosted staging using Google’s integration checks and the IAB CMP validator. Verify applicable GPP signals if the selected vendor or region requires them. Obtain the exact approved seller records from the publisher account, verify the seller relationship and account, and confirm the root file serves those records over HTTPS. Only then enable the verified CMP-controlled ad integration. Exercise accept, reject, withdrawal, and Global Privacy Control, and measure real creative layout shift and labeling before release.
