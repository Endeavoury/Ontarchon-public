import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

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
    if (lang === 'en') assert.throws(build, /Guide filenames must match/);
  }
  build();
  for (const lang of ['en', 'nl']) {
    const dir = join(cwd, root, lang);
    const landing = read(join(dir, 'documentation.html'));
    assert.ok(landing.includes(`<strong>Sample ${lang}</strong><span>Preview ${lang}.</span>`));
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
      assert.equal(page.match(/<h2 id=/g).length, source.match(/^## /gm).length + (slug === 'overview' ? 2 : 0));
      assert.ok(search[slug].includes(title));
      assert.ok(landing.includes(`data-guide="${slug}"`));
      if (catalogue.includes(slug)) {
        assert.ok(landing.includes(`<strong>${title}</strong><span>`));
        assert.ok(page.includes(`href="../../${lang}/product/${slug}/"`));
        const detail = read(join(dir, 'product', slug, 'index.html'));
        assert.ok(detail.includes(`href="../../documentation/${slug}.html"`));
      }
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
    assert.equal(pages.length, 6 + readdirSync(join(dir, 'product')).length + files(`docs/guides/${lang}`).length);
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
