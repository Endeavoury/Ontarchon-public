# Editing content and translations

## Publish a reader guide

Edit the matching Markdown files in [guides/en](guides/en/) and [guides/nl](guides/nl/). Only these directories supply the reader. Contributor and release instructions stay separate.

1. Use the same path in both languages. Place standards guides under `standards/`, demo workspaces under `applications/`, design and review capabilities under `capabilities/`, and general chapters directly in the language folder. The filename stem must be unique across these groups and use lowercase letters, digits or hyphens, beginning with a letter. For a catalogue entry use its product slug, e.g. `applications/node.md`.
2. Begin with one plain `# Title` and an introductory paragraph for the page description. Use `##` headings in the same order in both languages. Section numbers preserve the reader's position during language changes. The overview keeps the public fragments for its introductory sections; `#standards` now leads to the generated Standards directory.
3. Use paragraphs, lists, emphasis, blockquotes, inline code and fenced code. Link with relative Markdown paths such as `[Node](node.md)` or `[Gateway](../capabilities/gateway.md)` from an application. Public HTTPS links are supported. Links to the public demos are rebased for local previews. Raw HTML is disabled.
4. Run `npm test` and preview both languages. Test the search field, section links, Markdown source link and next/previous navigation. The source link points to `master` and becomes available when the files land there.

The build discovers the files directly. For example, adding `en/capabilities/sample.md` and `nl/capabilities/sample.md` under `docs/guides/` automatically adds `/en/documentation/sample.html` and its Dutch counterpart. The title and introductory paragraph supply the directory entry. The sidebar, reading order and per-language search index update in the same build. The six introductory guides retain their order; new entries follow in filename order within each group. Only the product catalogue needs additional work if you are launching a new product.

## Correct a sentence

1. Find the English source in [templates](../templates/) or a browser script. Product descriptions and capabilities live in [product.js](../assets/product.js).
2. Update the English entry in [en.js](../assets/i18n/en.js) and its matching key and translation in [nl.js](../assets/i18n/nl.js). Search for other uses before removing a key.
3. Rebuild and compare both language routes. Check the browser title, page heading, links and accessible names as well as body text.

The translator looks up trimmed text nodes. Capitalization, punctuation and internal whitespace matter. Inline elements can split one sentence into multiple keys. An unmatched key displays its source text, which can leave an English phrase on a Dutch page.

## Add a product

Use an existing entry such as Relay as a model. Choose a stable lowercase slug and preserve the object entry format used in [product.js](../assets/product.js). The build recognizes a word key directly followed by `:{name:`. A formatting change can silently drop a route.

Add a workspace row or capability card with an explicit detail link in [platform.html](../templates/platform.html). For each new workspace add a `data-tour` section to [product.html](../templates/product.html); for a capability add an example and guide destination in `product.js`. Check that the generated directory and the card link agree. If the name needs hyphens, update the build's key extraction and test direct navigation before publishing.

Update the map only when the new product belongs in that view. Preserve keyboard access, product names and [icon proportions](../assets/brand/README.md). Update counts in the guides and [test both languages](TESTING.md).

## Add a general page

Start from an existing HTML template with a single main heading. Preserve the literal `<head>`, `{{header}}` and `</body>` markers used by the build. Add links from related pages and update [shared navigation](../build.mjs) if appropriate. Keep drafts outside `templates/` because the build processes every entry there.
