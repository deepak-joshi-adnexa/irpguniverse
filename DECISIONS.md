# Decisions

- Created the rebuild as its own repository root in irpguniverse-rebuild. The existing live Node.js installation and its editorial automation were left intact while launch checks are outstanding.
- Used the supplied archive as the source package. The archive contains 109 HTML mockups and 30 walkthrough files. The importer maps mockup paths to clean routes and adds game hubs and numbered walkthrough pages.
- Imported the 11 legal mockups directly to preserve their wording. The contact form maps the source’s display labels to the API’s allowed topics.
- Retained draft and warning markers from the source. The build does not imply independent verification of game facts.
- Chose Brevo for optional newsletter forwarding. Without a key, confirmed signups stay in MySQL. The provider and runtime commit metadata settings are documented in DEPLOY.md.
- Upgraded to Astro 7.4.14, Node adapter 11.1.15, and Zod 4.6.7 to resolve the security findings. The minimum supported Node.js patch is 22.23.4.
- Disabled all ad loading in the application and set ads.txt to the standardized no-seller state until the publisher CMP and seller records can be verified on hosted staging.
