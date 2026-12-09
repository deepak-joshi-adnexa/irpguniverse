# Decisions

- Created the rebuild as its own repository root in irpguniverse-rebuild. The existing live Node.js installation and its editorial automation were left intact while launch checks are outstanding.
- Used the supplied archive as the source package. The archive contains 109 HTML mockups and 30 walkthrough files. The importer maps mockup paths to clean routes and adds game hubs and numbered walkthrough pages.
- Imported the 11 legal mockups directly to preserve their wording. The contact form maps the source’s display labels to the API’s allowed topics.
- Retained draft and warning markers from the source. The build does not imply independent verification of game facts.
- The supplied spec leaves the newsletter provider and runtime commit metadata unspecified. These launch dependencies are documented in DEPLOY.md.
