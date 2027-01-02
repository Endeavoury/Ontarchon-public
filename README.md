# Ontarchon

[![Publish Ontarchon](https://github.com/Endeavoury/Ontarchon-public/actions/workflows/pages.yml/badge.svg)](https://github.com/Endeavoury/Ontarchon-public/actions/workflows/pages.yml)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)

**[Explore the website](https://ontarchon.com/) · [Latest release](https://github.com/Endeavoury/Ontarchon-public/releases/latest) · [Get help](SUPPORT.md)**

Ontarchon is a master data management platform for organizations where different teams own different records. It connects those records to shared definitions, ownership, relationships and change history.

Consider a customer address. One team maintains the address, another defines what counts as a billing address, and several applications need to know when it changes. Ontarchon lets those teams describe the same concept, identify the authoritative source and trace how a change reaches other systems.

This repository contains the **public website**. Its interactive map and 14 product and capability guides explain the platform in English and Dutch. The site runs as static HTML, CSS and JavaScript. You can explore it without an account, database or running Ontarchon services.

[Try the five demos](https://ontarchon.com/demo/) with fictional records from ten registry models. Changes are local to the current page and reset on reload. The API examples are simulated.

## Platform Docker images

See [Docker downloads and verification](DOCKER.md) for versioned platform releases. These proprietary images are distributed separately from this Apache-2.0 website. The website version and the platform version are independent.

## Explore the platform

| Question | Where to start |
| --- | --- |
| Who maintains each domain? | **Node** holds authoritative records and **Studio** gives its operators a workspace. |
| Where does a record come from? | **Registry** identifies sources and owners. **Nexus** explores the portfolio and **Graph** shows relationships. |
| How do teams agree on meaning? | **Lexicon** manages vocabulary, **Forge** defines models and **Semantics** publishes machine-readable definitions. |
| How can we trust a change? | **Steward** records accountability, **Resolve** handles duplicates and **Chronicle** preserves history. |
| How do applications receive data? | **Gateway** exposes APIs and **Relay** distributes events. |

Open [Platform](https://ontarchon.com/en/platform.html#products) for the walkthrough and product catalogue. Browse [Documentation](https://ontarchon.com/en/documentation.html) for the Markdown guides to [standards](docs/guides/en/standards/), [applications](docs/guides/en/applications/) and [capabilities](docs/guides/en/capabilities/). The [Dutch directory](https://ontarchon.com/nl/documentation.html) uses the matching [Dutch guides](docs/guides/nl/). Select **NL** or **EN** to change languages on the current page.

## Run locally

Use a current Node.js LTS release and Python 3 for the preview server. The build uses markdown-it to render the guides to static HTML.

```sh
git clone https://github.com/Endeavoury/Ontarchon-public.git
cd Ontarchon-public
npm ci --ignore-scripts
node build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [English](http://127.0.0.1:8080/Ontarchon-public/en/) or [Nederlands](http://127.0.0.1:8080/Ontarchon-public/nl/). After an edit, run `node build.mjs` again in another terminal and reload the page. Stop the server with Ctrl+C.

## Documentation

| Task | Guide |
| --- | --- |
| Understand the build, routes and browser code | [Architecture](docs/ARCHITECTURE.md) |
| Edit product pages and translate copy | [Content and localization](docs/CONTENT.md) · [Brand assets](assets/brand/README.md) |
| Test a change | [Testing](docs/TESTING.md) · [Accessibility](ACCESSIBILITY.md) |
| Submit or review work | [Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Governance](GOVERNANCE.md) |
| Publish or restore a version | [Releases](docs/RELEASING.md) · [Changelog](CHANGELOG.md) |
| Troubleshoot or report a problem | [Support](SUPPORT.md) · [Security](SECURITY.md) · [Privacy](PRIVACY.md) |

## License and credits

The repository uses the [Apache License 2.0](LICENSE). See [Credits](ACKNOWLEDGMENTS.md) and the [third-party notices](assets/THIRD-PARTY-NOTICES.txt) for bundled components and their licenses.
