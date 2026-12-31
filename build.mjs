import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { guides } from './guides.mjs';

const output = 'dist/Ontarchon-public';
rmSync(output, { recursive: true, force: true });
cpSync('assets', output, { recursive: true });
writeFileSync(output + '/index.html', `<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Ontarchon</title>
<script>
  const dutch = (navigator.languages || [navigator.language]).some(lang => /^nl/i.test(lang));
  location.replace((dutch ? 'nl/' : 'en/') + location.search + location.hash);
</script>
<a href="en/">English</a> · <a href="nl/">Nederlands</a></html>`);

const styles = names => names.map(name => `<link rel="stylesheet" href="${name}.css">`).join('\n');
const scripts = names => names.map(name => `<script src="${name}.js"></script>`).join('\n');
const head = scripts(['site-lang', 'i18n']) +
  '<link rel="icon" href="ontarchon-mark.svg">' +
  styles(['spartan']);
const appearance = styles(['brand', 'iconography-svg', 'wcag', 'product-family', 'home-enterprise', 'site-appearance']);
const footer =
  scripts(['site-nav', 'site-shell', 'ambient-particles', 'iconography', 'product-links', 'responsive']);

const products = [...readFileSync('assets/product.js', 'utf8').matchAll(/(\w+):\{name:/g)].map(match => match[1]);
if (!products.length) throw Error('Missing product routes');

for (const lang of ['en', 'nl']) {
  const docs = guides(lang, products);
  mkdirSync(`${output}/${lang}`, { recursive: true });
  writeFileSync(`${output}/${lang}/guide-search.json`, JSON.stringify(docs.search));
  for (const file of readdirSync('templates')) {
    const template = readFileSync('templates/' + file, 'utf8');
    const pages = file === 'documentation.html' ? docs.pages
      : file === 'product.html' ? products.map(key => ({ page: `product/${key}/index.html`, key }))
      : [{ page: file }];
    for (const { page, title, description, body, key } of pages) {
      const root = '../'.repeat(page.split('/').length);
      const html = template.replace('lang="en"', `lang="${lang}"`)
        .replace('{{title}}', () => title)
        .replace('{{description}}', () => description)
        .replace('{{body}}', () => body)
        .replace('{{product}}', key)
        .replace('<head>', '<head>' + head)
        .replace('</head>', appearance + '</head>')
        .replace('</body>', footer + '</body>')
        .replaceAll('href="/en/', `href="${root}${lang}/`)
        .replace(/href="\/demo(?:\/([a-z-]+))?"/g, (_, app) => `href="${root}demo/${app ? app + '/' : ''}"`)
        .replace(/(src|href)="\/?([^"]+\.(?:js|css|svg|webp))(?=["#])/g, `$1="${root}$2`);
      const path = `${output}/${lang}/${page}`;
      mkdirSync(path.slice(0, path.lastIndexOf('/')), { recursive: true });
      writeFileSync(path, html);
    }
  }
}
