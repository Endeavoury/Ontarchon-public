import { readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: false });
const escape = md.utils.escapeHtml;
const introduction = ['overview', 'tour', 'authority', 'vocabulary', 'contracts', 'history'];
const groups = ['', 'standards', 'applications', 'capabilities'];
const route = slug => slug === 'overview' ? 'documentation.html' : `documentation/${slug}.html`;
const href = slug => `/en/${route(slug)}`;
const legacy = ['start', 'lifecycle', 'architecture', 'api-contracts', 'trust'];

function discover(root, lang) {
  const files = new Map();
  const slugs = new Set();
  for (const group of groups) {
    const names = readdirSync(posix.join(root, lang, group)).filter(name => name.endsWith('.md')).sort();
    for (const name of names) {
      const slug = name.slice(0, -3);
      if (!/^[a-z][a-z0-9-]*$/.test(slug) || slugs.has(slug)) throw Error(`Invalid or duplicate guide: ${name}`);
      slugs.add(slug);
      const file = posix.join(group, name);
      files.set(file, { slug, group, file });
    }
  }
  for (const slug of introduction) {
    if (!files.has(`${slug}.md`)) throw Error(`Missing ${lang} guide: ${slug}`);
  }
  return files;
}

function readChapter(root, lang, files, { slug, group, file }) {
  const path = `docs/guides/${lang}/${file}`;
  const tokens = md.parse(readFileSync(posix.join(root, lang, file), 'utf8'), {});
  const text = tokens.filter(token => ['inline', 'fence'].includes(token.type)).map(token => token.content);
  const headings = [];
  let title;
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open') {
      const label = tokens[index + 1].content;
      if (token.tag === 'h1' && index === 0) title = label;
      else if (token.tag === 'h2') {
        // Stable fragment across language switches, including the original tour URLs.
        const id = (slug === 'overview' && legacy[headings.length]) || `section-${headings.length + 1}`;
        headings.push({ label, id });
        token.attrSet('id', id);
      } else throw Error(`Use one initial H1 and H2 sections in ${path}`);
    }
    for (const child of token.children || []) {
      if (child.type !== 'link_open') continue;
      const url = child.attrGet('href');
      if (url.startsWith('https://ontarchon.com/demo/')) {
        child.attrSet('href', new URL(url).pathname.slice(0, -1));
        continue;
      }
      if (url.startsWith('https://')) continue;
      const target = files.get(posix.join(group, url));
      if (!target || url.startsWith('/')) throw Error(`Unknown guide link ${url} in ${path}`);
      child.attrSet('href', href(target.slug));
    }
  }
  if (!title || !headings.length || tokens[3]?.type !== 'paragraph_open') throw Error(`Missing guide structure: ${path}`);
  const render = items => md.renderer.render(items, md.options, {});
  return { slug, group, path, title, description: text[1], headings, search: text.join(' '),
    intro: render(tokens.slice(0, 6)), content: render(tokens.slice(6)) };
}

export function guides(lang, products, root = 'docs/guides') {
  const files = discover(root, lang);
  const other = discover(root, lang === 'en' ? 'nl' : 'en');
  if (files.size !== other.size || [...files.keys()].some(file => !other.has(file))) {
    throw Error('Guide filenames must match across English and Dutch');
  }
  const rank = ({slug}) => introduction.includes(slug) ? introduction.indexOf(slug) : introduction.length;
  const chapters = [...files.values()].sort((a, b) => rank(a) - rank(b))
    .map(item => readChapter(root, lang, files, item));
  for (const key of products) {
    if (!chapters.some(item => ['applications', 'capabilities'].includes(item.group) && item.slug === key)) {
      throw Error(`Missing product guide: ${key}`);
    }
  }
  const t = (en, nl) => lang === 'nl' ? nl : en;
  const label = t('Documentation', 'Documentatie');
  const search = t('Search guides', 'Gidsen doorzoeken');
  const sequence = (chapter, direction) => chapter ? `<a href="${href(chapter.slug)}">
    <small>${direction}</small>${escape(chapter.title)}</a>` : '';

  const sections = [
    { id: '', label: t('Field guide', 'Praktijkgids') },
    { id: 'standards', label: t('Standards', 'Standaarden'),
      note: t('Choose a standard for your task. Each guide pairs a worked example with the original specifications.',
        'Kies een standaard voor je taak. Elke gids combineert een uitgewerkt voorbeeld met de oorspronkelijke specificaties.') },
    { id: 'applications', label: t('Applications', 'Toepassingen'),
      category: t('Application guide', 'Toepassingsgids'),
      note: t('Try these workspaces with fictional records in the demo.', 'Probeer deze werkruimten met fictieve records in de demo.') },
    { id: 'capabilities', label: t('Capabilities', 'Mogelijkheden'),
      category: t('Capability guide', 'Gids voor mogelijkheden'),
      note: t('Work through design and review exercises. These capabilities have no separate demo application.',
        'Oefen met ontwerp en controle. Deze mogelijkheden hebben geen eigen demotoepassing.') }
  ].map(section => ({ ...section, items: chapters.filter(item => item.group === section.id) }));
  const catalogue = sections.slice(1).map(section => `
    <section class="guide-directory">
      <h2 id="${section.id}">${section.label}</h2><p>${section.note}</p>
      ${section.items.map(item => `<a href="${href(item.slug)}">
        <strong>${escape(item.title)}</strong><span>${escape(item.description)}</span></a>`).join('\n')}
    </section>`).join('\n');
  const categories = Object.fromEntries(sections.map(s => [s.id, s.category || s.label]));
  const pages = chapters.map((chapter, i) => ({
    page: route(chapter.slug),
    title: `${escape(chapter.title)} · Ontarchon ${label}`,
    description: escape(chapter.description),
    body: `<aside class="guide-index">
        <p class="eyebrow">${label}</p>
        <input hidden type="search" aria-label="${search}" placeholder="${search}">
        <details open>
          <summary>${t('Browse guides', 'Alle gidsen')}</summary>
          <nav aria-label="${t('Guides', 'Gidsen')}">
            ${sections.map(section => `<div><strong>${section.label}</strong>
              ${section.items.map(item => `<a href="${href(item.slug)}" data-guide="${item.slug}"
                ${item === chapter ? 'aria-current="page"' : ''}>${escape(item.title)}</a>`).join('\n')}
            </div>`).join('\n')}
          </nav>
          <p role="status" hidden>${t('No matching guides', 'Geen gidsen gevonden')}</p>
        </details>
      </aside>
      <article class="guide-copy">
        ${chapter.group ? `<p class="eyebrow"><a href="${href('overview')}#${chapter.group}">${categories[chapter.group]}</a></p>` : ''}
        ${chapter.intro}
        ${chapter.slug === 'overview' ? catalogue : ''}
        ${chapter.content}
        ${products.includes(chapter.slug) ? `<a class="guide-product" href="/en/product/${chapter.slug}/">${t('Explore', 'Bekijk')} ${escape(chapter.title)} →</a>` : ''}
        <nav class="guide-next" aria-label="${t('Reading order', 'Leesvolgorde')}">
          ${sequence(chapters[i - 1], t('← Previous', '← Vorige'))}
          ${sequence(chapters[i + 1], t('Next →', 'Volgende →'))}
        </nav>
      </article>
      <nav class="guide-outline" aria-label="${t('On this page', 'Op deze pagina')}">
        <strong>${t('On this page', 'Op deze pagina')}</strong>
        ${chapter.slug === 'overview' ? sections.slice(1).map(s => `<a href="#${s.id}">${s.label}</a>`).join('') : ''}
        ${chapter.headings.map(h => `<a href="#${h.id}">${escape(h.label)}</a>`).join('\n')}
        <a class="source" href="https://github.com/Endeavoury/Ontarchon-public/blob/master/${chapter.path}">${t('View Markdown', 'Bekijk Markdown')} ↗</a>
      </nav>`
  }));
  return { pages, search: Object.fromEntries(chapters.map(c => [c.slug, `${categories[c.group]} ${c.search}`])) };
}
