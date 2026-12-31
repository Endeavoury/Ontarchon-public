# Testing the static site

Run these commands from the repository root with Node.js and Python 3 available.

```sh
npm ci --ignore-scripts
npm test
find dist/Ontarchon-public -name '*.html' | wc -l
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

The current build produces 96 HTML files. One is the root redirect, 44 belong to each language, and seven serve the demo entry, five applications and API explorer. Tests also add temporary application and standards guides and rebuild to verify automatic discovery. Browser checks catch missing scripts, wrong content and broken navigation.

## Browser checks

1. Open the [root](http://127.0.0.1:8080/Ontarchon-public/). A browser listing Dutch should land on `/nl/`. Other preferences should select `/en/`.
2. Open Architecture. Focus a map link with Tab, then follow it with Enter. Check the destination title and heading.
3. Open the [English catalogue](http://127.0.0.1:8080/Ontarchon-public/en/platform.html#products). Check all five workspaces and nine capability links. Confirm the old `products.html#studio` bookmark opens Studio on Platform and `standards.html#exchange` opens the data exchange guide.
4. Load [Dutch Relay](http://127.0.0.1:8080/Ontarchon-public/nl/product/relay/) directly, refresh, then switch to English. Verify the product remains Relay and the URL retains the project prefix.
5. Follow the four primary links and Demo in both languages. Search Documentation for PKCE and check the matching Standards guide. Check the console for errors and network requests for missing styles, icons, scripts and dictionaries.
6. Repeat the affected flow on a narrow screen and run the [accessibility checklist](../ACCESSIBILITY.md#reviewing-a-change).

## Documentation checks

Search Documentation for `RFC 9457`, open the API chapter and follow a section link. Switch languages and confirm the same section remains visible. Preview Markdown on GitHub, follow relative links from their own directories and check examples from a clean checkout. Use `git diff --check` for whitespace errors. Keep publishing commands out of a routine preview.

Record browser, viewport, language, route and results in the pull request. Say which checks you skipped.
