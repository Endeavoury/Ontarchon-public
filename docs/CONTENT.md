# Editing content and translations

## Publish a reader guide

Edit the matching Markdown files in [guides/en](guides/en/) and [guides/nl](guides/nl/). Only these directories supply the reader. Contributor and release instructions stay separate.

1. Use the same lowercase filename in both languages and add its stem to `order` in [guides.mjs](../guides.mjs) when adding a chapter.
2. Begin with one plain `# Title` and an introductory paragraph for the page description. Use `##` headings in the same order in both languages. Section numbers preserve the reader's position during language changes. The first five overview headings keep the original public fragment names.
3. Use paragraphs, lists, emphasis, blockquotes, inline code and fenced code. Link to a sibling using `[Read the contract](contracts.md)` or to a public HTTPS URL. Links to the public demos are rebased for local previews. Raw HTML is disabled.
4. Run `npm test` and preview both languages. Test the search field, section links, Markdown source link and next/previous navigation. The source link points to `master` and becomes available when the files land there.

## Correct a sentence

1. Find the English source in [templates](../templates/) or a browser script. Product descriptions and capabilities live in [product.js](../assets/product.js).
2. Update the English entry in [en.js](../assets/i18n/en.js) and its matching key and translation in [nl.js](../assets/i18n/nl.js). Search for other uses before removing a key.
3. Rebuild and compare both language routes. Check the browser title, page heading, links and accessible names as well as body text.

The translator looks up trimmed text nodes. Capitalization, punctuation and internal whitespace matter. Inline elements can split one sentence into multiple keys. An unmatched key displays its source text, which can leave an English phrase on a Dutch page.

## Add a product

Use an existing entry such as Relay as a model. Choose a stable lowercase slug and preserve the object entry format used in [product.js](../assets/product.js). The build recognizes a word key directly followed by `:{name:`. A formatting change can silently drop a route.

Add a workspace row or capability card in [products.html](../templates/products.html). For each new workspace add a `data-tour` section to [product.html](../templates/product.html); for a capability add an example and guide destination in `product.js`. The link script derives the capability slug from the heading after “Ontarchon”. Check that the generated directory and the card link agree. If the name needs hyphens, update the build's key extraction and test direct navigation before publishing.

Update the map only when the new product belongs in that view. Preserve keyboard access, product names and [icon proportions](../assets/brand/README.md). Update counts in the guides and [test both languages](TESTING.md).

## Add a general page

Start from an existing HTML template with a single main heading. Preserve the literal `<head>` and `</body>` markers used by the build. Add links from related pages and update [shared navigation](../assets/site-nav.js) if appropriate. Keep drafts outside `templates/` because the build processes every entry there.
