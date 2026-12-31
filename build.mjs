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
  scripts(['site-shell', 'ambient-particles', 'iconography', 'responsive']);

function header(page, lang) {
  const active = page.startsWith('product/') ? 'platform.html'
    : page.startsWith('documentation/') ? 'documentation.html' : page;
  const navigation = [
    ['index.html', 'Home'],
    ['platform.html', 'Platform'],
    ['architecture.html', lang === 'nl' ? 'Architectuur' : 'Architecture'],
    ['documentation.html', lang === 'nl' ? 'Documentatie' : 'Documentation']
  ];
  return `<header class="site-header home-header">
    <a class="brand brand-light" href="/en/"><span class="brand-mark" aria-hidden="true">O</span>
      <span><b>ONTARCHON</b><small>The intelligent meaning layer</small></span></a>
    <nav>
      ${navigation.map(([file, label]) => `<a href="/en/${file === 'index.html' ? '' : file}"${active === file ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}
      <a class="button button-small" href="/demo">Demo <span>↗</span></a>
    </nav>
  </header>`;
}

function redirect(lang, target, sections = {}) {
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>Ontarchon</title>
<script>
  const sections = ${JSON.stringify(sections)};
  const fragment = location.hash.slice(1);
  const destination = new URL(Object.hasOwn(sections, fragment) ? sections[fragment] : '${target}', location.href);
  destination.search = location.search;
  if (fragment && !Object.keys(sections).length) destination.hash = fragment;
  location.replace(destination.href);
</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
</head><body><a href="${target}">${lang === 'nl' ? 'Ga verder' : 'Continue'}</a></body></html>`;
}

const products = [...readFileSync('assets/product.js', 'utf8').matchAll(/(\w+):\{name:/g)].map(match => match[1]);
if (!products.length) throw Error('Missing product routes');

for (const lang of ['en', 'nl']) {
  const docs = guides(lang, products);
  mkdirSync(`${output}/${lang}`, { recursive: true });
  writeFileSync(`${output}/${lang}/guide-search.json`, JSON.stringify(docs.search));
  writeFileSync(`${output}/${lang}/products.html`, redirect(lang, 'platform.html#products'));
  writeFileSync(`${output}/${lang}/standards.html`, redirect(lang, 'documentation.html#standards', {
    meaning: 'documentation/meaning-and-semantics.html',
    exchange: 'documentation/data-exchange.html',
    access: 'documentation/access-and-interoperability.html',
    formats: 'documentation/formats-and-specifications.html'
  }));
  for (const file of readdirSync('templates')) {
    const template = readFileSync('templates/' + file, 'utf8');
    const pages = file === 'documentation.html' ? docs.pages
      : file === 'product.html' ? products.map(key => ({ page: `product/${key}/index.html`, key }))
      : [{ page: file }];
    for (const { page, title, description, body, key } of pages) {
      const root = '../'.repeat(page.split('/').length);
      const html = template.replace('lang="en"', `lang="${lang}"`)
        .replace('{{header}}', () => header(page, lang))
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
