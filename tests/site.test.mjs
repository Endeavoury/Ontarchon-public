import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const root = 'dist/Ontarchon-public';
const read = file => readFileSync(file, 'utf8');

for (const lang of ['en', 'nl']) {
  const dir = join(root, lang);
  test(`${lang}: all documentation chapters render from the matching source`, () => {
    const sources = `docs/guides/${lang}`;
    for (const file of readdirSync(sources)) {
      const source = read(`${sources}/${file}`);
      const route = file === 'overview.md' ? 'documentation.html' : `documentation/${file.replace('.md', '.html')}`;
      const page = read(join(dir, route));
      const title = source.split('\n')[0].slice(2);
      assert.ok(page.includes(`<h1>${title}</h1>`), file);
      assert.ok(page.includes(`/blob/master/${sources}/${file}`), file);
      assert.equal(page.match(/<h2 id=/g).length, source.match(/^## /gm).length);
      assert.equal(page.match(/aria-current="page"/g).length, 1);
      assert.doesNotMatch(page, /href="[^"]+\.md"(?!>[^<]+ ↗)/);
      assert.doesNotMatch(page, /\{\{(title|description|body)\}\}/);
    }
    const schema = read(`${sources}/contracts.md`).match(/```json\n([\s\S]*?)```/)[1];
    const pattern = new RegExp(JSON.parse(schema).properties.postcode.pattern);
    assert.ok(pattern.test('1234 AB'));
    assert.ok(!pattern.test('1234AB'));
    assert.match(read(join(dir, 'documentation/contracts.html')), /<pre><code class="language-json">/);
  });

  test(`${lang}: local page links, anchors, assets and SVG symbols resolve`, () => {
    const pages = readdirSync(dir, { recursive: true }).filter(name => name.endsWith('.html'));
    assert.equal(pages.length, 26);
    for (const page of pages) {
      const file = join(dir, page);
      for (const [, url] of read(file).matchAll(/\b(?:href|src)="([^"]+)"/g)) {
        if (/^(https:|mailto:)/.test(url)) continue;
        const [path, fragment] = url.split('#');
        let target = path ? join(dirname(file), path) : file;
        const context = `${page}: ${url}`;
        assert.ok(!url.startsWith('/') && !relative(root, target).startsWith('..'), context);
        assert.ok(existsSync(target), context);
        if (statSync(target).isDirectory()) target = join(target, 'index.html');
        assert.ok(existsSync(target), context);
        if (fragment) assert.ok(read(target).includes(`id="${fragment}"`), context);
      }
    }
  });
}
