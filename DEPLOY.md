# Deployment

## Direct Hostinger releases

The production deployment can use a ZIP of the committed Git tree. Build with npm run build on Node 22.23.4 or later in the Node 22 line. Configure the Node app entry file as server.js. The entry point applies the idempotent MySQL migration when DATABASE_URL is configured before starting the app.

The archive records its commit SHA automatically. Keep GitHub as the source backup and push the commit for each change. The archive excludes local tooling, build output, environment files, and credentials. Advertising remains disabled and ads.txt declares that there are no authorized sellers.

Hostinger provisioned a dedicated MySQL database for the live Node.js app on December 9, 2026. After the automatic restart, the homepage and `/api/health` returned HTTP 200, and health reported `db: up`. The earlier database remains assigned to the domain.

## Archive and newsroom

The WordPress archive contains the 44 published posts extracted from the pre-cutover SQL backup. Only the public article records and image files are in Git. The app serves the posts and uploads at their original paths, redirects WordPress post-ID queries and old page aliases, and provides a browsable archive at `/archive/`.

Run `npm run newsroom:publish` from the active release directory. The job checks official Steam studio feeds for covered games and publishes up to one dispatch per UTC day, skipping days with no qualifying new source. The homepage and news desk fetch the same validated edition file. The initial edition ships with the release and subsequent editions are written atomically to `~/.irpguniverse/newsroom.json` outside the public directory. The deployment account runs the job daily through Hostinger Cron Jobs. For local testing, point `IRPG_NEWSROOM_FILE` to a scratch JSON path and use `npm run newsroom:publish -- --dry-run`.

## Hostinger

In hPanel, use Websites → Add Website → Node.js web app → GitHub. Connect this repository through the Hostinger GitHub App and select production. Use Astro, Node 22, root /, build command npm ci && npm run build && npm run db:migrate, and start command npm run start. Set the values from .env.example in hPanel. Use a separate staging hostname until CI and smoke succeed, then switch the production domain.

Set STAGING=1 for a staging instance to prevent indexing. Use separate or disposable database and SMTP fixtures there. Run npm audit --omit=dev against the deployed lockfile before cutover.

Set SITE_URL in GitHub Actions secrets for the smoke job. The build records its SHA from APP_VERSION, GITHUB_SHA, COMMIT_SHA or the checked-out Git history. Confirm that the Hostinger build gets one of these values before enabling production smoke verification. Never copy MySQL, SMTP or Anthropic credentials to GitHub. Use a durable random value for RATE_LIMIT_SECRET in hPanel.

For Cloudflare, point the web records to the Hostinger endpoint, preserve existing mail records, and set SSL to Full (strict) after confirming the origin certificate. Cache versioned static assets and keep /api/ uncached. Serve robots.txt and ads.txt directly.

Review application logs in the Node.js web app’s hPanel dashboard. To roll back, update production to a previously verified SHA with force-with-lease, then check health and smoke. The promotion workflow does this after a failed live check when a previous production SHA is available.

## Waiting on owner

- Complete the GitHub-to-Hostinger deployment checks before cutover. Use a Node 22 patch release meeting the package engine range.

- Authenticate Git for the configured `deepak-joshi-adnexa/irpguniverse` remote and push the local `main` branch.
- Connect the GitHub repository to Hostinger and authorize Hostinger’s GitHub App on it. Let green CI create production before attaching that branch.
- Configure an authorized SMTP sender and enter the SMTP credentials, `ANTHROPIC_API_KEY`, and `RATE_LIMIT_SECRET` in hPanel. Add these to the existing environment and preserve the database variables Hostinger generated. Verify contact, newsletter confirmation, and Ask the Codex after the restart.
- Confirm DNS and SSL configuration before cutover. Configure GA4 only if approved.
- Supply the named Grievance Officer and postal address, and arrange review of the supplied legal wording before launch.
- If newsletter forwarding is desired, set NEWSLETTER_API_KEY to an authorized Brevo API key and NEWSLETTER_LIST_ID to its numeric list ID. Forwarding runs only after the subscriber follows the confirmation link.

## Advertising release

The app does not load advertising scripts. The advertising settings control is disabled and the site sends denied ad signals, including when a browser has a saved opt-in. The root ads.txt declares no authorized sellers using the IAB placeholder. Setting ADSENSE_CLIENT alone does not activate ads.

Before a separate advertising release, configure a Google-certified TCF 2.3 CMP for relevant regions. Verify the CMP registration and consent signals on hosted staging using Google’s integration checks and the IAB CMP validator. Verify applicable GPP signals if the selected vendor or region requires them. Obtain the exact approved seller records from the publisher account, verify the seller relationship and account, and confirm the root file serves those records over HTTPS. Only then enable the verified CMP-controlled ad integration. Exercise accept, reject, withdrawal, and Global Privacy Control, and measure real creative layout shift and labeling before release.
