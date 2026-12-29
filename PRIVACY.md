# Website privacy notes

These notes describe the public site's code and hosting. Separate Ontarchon installations have their own data handling arrangements.

## In your browser

The landing page reads the browser's preferred languages to choose the initial English or Dutch URL. On a localized page, [site-lang.js](assets/site-lang.js) writes `en` or `nl` to local storage under `ontarchon-language`. Clearing the site's browser data removes that entry. Opening a localized page writes it again.

The language switch changes the URL. Bookmark a specific language URL to return to it directly. The root redirect uses browser preferences even when a language value is stored.

The background effect uses pointer position to move particles within the page. The website has no account sign-in, contact form or dedicated analytics script.

## Interactive demos

The demos run in the current page with sample data. Reloading or leaving the page discards edits. Language and display preferences may persist in browser storage. Use fictional examples only. Exported files remain on your device.

## Hosting and participation

GitHub Pages serves the files. A page request reaches the hosting provider, which can receive network and browser information. See [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

Issues, comments, commits and pull requests in this repository are public. Remove personal data and confidential records from examples, logs and images before sharing them. For sensitive reports see [Security](SECURITY.md).
