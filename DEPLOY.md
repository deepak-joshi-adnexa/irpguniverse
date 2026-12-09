# Deployment

## Hostinger

In hPanel, use Websites → Add Website → Node.js web app → GitHub. Connect this repository through the Hostinger GitHub App and select production. Use Astro, Node 22, root /, build command npm ci && npm run build && npm run db:migrate, and start command npm run start. Set the values from .env.example in hPanel. Use a separate staging hostname until CI and smoke succeed, then switch the production domain.

Set SITE_URL in GitHub Actions secrets for the smoke job. The build records its SHA from APP_VERSION, GITHUB_SHA, COMMIT_SHA or the checked-out Git history. Confirm that the Hostinger build gets one of these values before enabling production smoke verification. Never copy MySQL, SMTP or Anthropic credentials to GitHub. Use a durable random value for RATE_LIMIT_SECRET in hPanel.

For Cloudflare, point the web records to the Hostinger endpoint, preserve existing mail records, and set SSL to Full (strict) after confirming the origin certificate. Cache versioned static assets and keep /api/ uncached. Serve robots.txt and ads.txt directly.

Review application logs in the Node.js web app’s hPanel dashboard. To roll back, update production to a previously verified SHA with force-with-lease, then check health and smoke. The promotion workflow does this after a failed live check when a previous production SHA is available.

## Waiting on owner

- Release is on hold after the production dependency audit reported critical and high advisories in the required Astro 5 stack and transitive dependencies. The compatible Nodemailer and direct Sharp updates are applied. The registry still reports advisories for Astro, its Node adapter, and transitive packages. Resolve the framework version decision and rerun the audit before cutover.

- Make the intended GitHub repository available to this checkout with push access. The current workspace has a local main branch and no configured remote or usable GitHub credential.
- Connect the GitHub repository to Hostinger and authorize Hostinger’s GitHub App on it. Let green CI create production before attaching that branch.
- Create or select the production MySQL database and sender mailbox. Enter SMTP, database, rate-limit and Anthropic credentials in hPanel. Verify version propagation from Hostinger.
- Confirm DNS and SSL configuration before cutover. Enable GA4 and AdSense only after approval and set the applicable IDs.
- Supply the named Grievance Officer and postal address, and arrange review of the supplied legal wording before launch.
- If newsletter forwarding is desired, set NEWSLETTER_API_KEY to an authorized Brevo API key and NEWSLETTER_LIST_ID to its numeric list ID. Forwarding runs only after the subscriber follows the confirmation link.
