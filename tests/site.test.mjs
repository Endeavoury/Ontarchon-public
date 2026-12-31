import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { runInNewContext } from 'node:vm';

const root = 'dist/Ontarchon-public';
const read = file => readFileSync(file, 'utf8');
const files = dir => readdirSync(dir, { recursive: true }).filter(file => file.endsWith('.md'));

test('a new bilingual Markdown pair alone generates guides, directory entries, search and navigation', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'ontarchon-guides-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const dir of ['docs/guides', 'templates']) cpSync(dir, join(cwd, dir), { recursive: true });
  mkdirSync(join(cwd, 'assets'));
  cpSync('assets/product.js', join(cwd, 'assets/product.js'));
  const build = () => execFileSync(process.execPath, [resolve('build.mjs')], { cwd, stdio: 'pipe' });
  for (const lang of ['en', 'nl']) {
    const path = join(cwd, `docs/guides/${lang}/applications/sample.md`);
    writeFileSync(path, `# Sample ${lang}\n\nPreview ${lang}.\n\n## Check\n\nUnique-${lang} [Node](node.md) <script>bad()</script>`);
    writeFileSync(join(cwd, `docs/guides/${lang}/standards/sample-standard.md`),
      `# Standard ${lang}\n\nSpecification ${lang}.\n\n## Review\n\n[Example](../applications/sample.md)`);
    if (lang === 'en') assert.throws(build, /Guide filenames must match/);
  }
  build();
  for (const lang of ['en', 'nl']) {
    const dir = join(cwd, root, lang);
    const landing = read(join(dir, 'documentation.html'));
    assert.ok(landing.includes(`<strong>Sample ${lang}</strong><span>Preview ${lang}.</span>`));
    assert.ok(landing.includes(`<strong>Standard ${lang}</strong><span>Specification ${lang}.</span>`));
    assert.ok(read(join(dir, 'documentation/sample-standard.html')).includes(`href="../../${lang}/documentation/sample.html"`));
    const page = read(join(dir, 'documentation/sample.html'));
    assert.ok(page.includes(`href="../../${lang}/documentation/node.html"`));
    assert.ok(page.includes('&lt;script&gt;bad()&lt;/script&gt;'));
    assert.ok(read(join(dir, 'documentation/studio.html')).includes(`href="../../${lang}/documentation/sample.html"`));
    assert.ok(JSON.parse(read(join(dir, 'guide-search.json'))).sample.includes(`Unique-${lang}`));
  }
});

for (const lang of ['en', 'nl']) {
  const dir = join(root, lang);
  test(`${lang}: all documentation chapters render from the matching source`, () => {
    const sources = `docs/guides/${lang}`;
    const search = JSON.parse(read(join(dir, 'guide-search.json')));
    const landing = read(join(dir, 'documentation.html'));
    const catalogue = readdirSync(join(dir, 'product')).sort();
    for (const slug of catalogue) {
      const group = existsSync(join(root, 'demo', slug, 'index.html')) ? 'applications' : 'capabilities';
      assert.ok(existsSync(join(sources, group, `${slug}.md`)), `Missing ${group} guide for ${slug}`);
    }
    for (const file of files(sources)) {
      const source = read(`${sources}/${file}`);
      const slug = basename(file, '.md');
      const route = file === 'overview.md' ? 'documentation.html' : `documentation/${slug}.html`;
      const page = read(join(dir, route));
      const title = source.split('\n')[0].slice(2);
      assert.ok(page.includes(`<h1>${title}</h1>`), file);
      const translated = read(`docs/guides/${lang === 'en' ? 'nl' : 'en'}/${file}`);
      assert.equal(source.match(/^## /gm).length, translated.match(/^## /gm).length, file);
      assert.ok(page.includes(`/blob/master/${sources}/${file}`), file);
      assert.equal(page.match(/<h2 id=/g).length, source.match(/^## /gm).length + (slug === 'overview' ? 3 : 0));
      assert.ok(search[slug].includes(title));
      assert.ok(landing.includes(`data-guide="${slug}"`));
      if (catalogue.includes(slug)) {
        assert.ok(landing.includes(`<strong>${title}</strong><span>`));
        assert.ok(page.includes(`href="../../${lang}/product/${slug}/"`));
        const detail = read(join(dir, 'product', slug, 'index.html'));
        assert.ok(detail.includes(`href="../../documentation/${slug}.html"`));
      }
      assert.equal(page.match(/aria-current="page"/g).length, 2);
      assert.doesNotMatch(page, /href="[^"]+\.md"(?!>[^<]+ ↗)/);
      assert.doesNotMatch(page, /\{\{(title|description|body)\}\}/);
    }
    const schema = read(`${sources}/contracts.md`).match(/```json\n([\s\S]*?)```/)[1];
    const pattern = new RegExp(JSON.parse(schema).properties.postcode.pattern);
    assert.ok(pattern.test('1234 AB'));
    assert.ok(!pattern.test('1234AB'));
    assert.match(read(join(dir, 'documentation/contracts.html')), /<pre><code class="language-json">/);
  });

  test(`${lang}: platform, standards, navigation and legacy bookmarks`, () => {
    const platform = read(join(dir, 'platform.html'));
    for (const slug of readdirSync(join(dir, 'product'))) {
      assert.ok(platform.includes(`id="${slug}"`));
      assert.ok(platform.includes(`href="product/${slug}/"`));
    }
    assert.ok(platform.includes('id="walkthrough"'));
    const landing = read(join(dir, 'documentation.html'));
    assert.equal(landing.match(/id="standards"/g).length, 1);
    for (const file of files(`docs/guides/${lang}/standards`)) {
      const source = read(`docs/guides/${lang}/standards/${file}`);
      for (const [, json] of source.matchAll(/```json\n([\s\S]*?)```/g)) JSON.parse(json);
      assert.ok(landing.includes(`<strong>${source.split('\n')[0].slice(2)}</strong>`));
    }
    const cases = [
      ['products.html', '', 'platform.html#products'],
      ['products.html', '#capabilities', 'platform.html#capabilities'],
      ['products.html', '#node', 'platform.html#node'],
      ['standards.html', '', 'documentation.html#standards'],
      ['standards.html', '#meaning', 'documentation/meaning-and-semantics.html'],
      ['standards.html', '#exchange', 'documentation/data-exchange.html'],
      ['standards.html', '#access', 'documentation/access-and-interoperability.html'],
      ['standards.html', '#formats', 'documentation/formats-and-specifications.html']
    ];
    for (const [file, hash, target] of cases) {
      const script = read(join(dir, file)).match(/<script>([\s\S]*?)<\/script>/)[1];
      const location = new URL(`https://example.org/site/${lang}/${file}?ref=test${hash}`);
      let destination;
      location.replace = url => { destination = url; };
      runInNewContext(script, { URL, location });
      const expected = new URL(target, location);
      expected.search = location.search;
      assert.equal(destination, expected.href);
      assert.ok(existsSync(join(dir, target.split('#')[0])));
    }
  });

  test(`${lang}: local page links, anchors, assets and SVG symbols resolve`, () => {
    const pages = readdirSync(dir, { recursive: true }).filter(name => name.endsWith('.html'));
    assert.equal(pages.length, 6 + readdirSync(join(dir, 'product')).length + files(`docs/guides/${lang}`).length);
    for (const page of pages) {
      const file = join(dir, page);
      if (!['products.html', 'standards.html'].includes(page)) {
        const nav = read(file).match(/<header[\s\S]*?<nav>([\s\S]*?)<\/nav>/)[1];
        assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1].replace(/^(\.\.\/)+/, '')),
          [`${lang}/`, `${lang}/platform.html`, `${lang}/architecture.html`, `${lang}/documentation.html`, 'demo/']);
        assert.doesNotMatch(read(file), /href="[^"]*\/?(products|standards)\.html"/);
      }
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
