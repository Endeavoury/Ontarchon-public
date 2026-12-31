import { readFileSync, readdirSync } from 'node:fs';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: false });
const escape = md.utils.escapeHtml;
const order = ['overview', 'tour', 'authority', 'vocabulary', 'contracts', 'history'];
const route = slug => slug === 'overview' ? 'documentation.html' : `documentation/${slug}.html`;
const href = slug => `/en/${route(slug)}`;
const legacy = ['start', 'lifecycle', 'architecture', 'standards', 'trust'];

function readChapter(lang, slug) {
  const path = `docs/guides/${lang}/${slug}.md`;
  const tokens = md.parse(readFileSync(path, 'utf8'), {});
  const text = tokens.filter(token => token.type === 'inline').map(token => token.content);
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
      const key = url.replace(/\.md$/, '');
      if (!url.endsWith('.md') || !order.includes(key)) throw Error(`Unknown guide link ${url} in ${path}`);
      child.attrSet('href', href(key));
    }
  }
  if (!title || !headings.length || tokens[3]?.type !== 'paragraph_open') throw Error(`Missing guide structure: ${path}`);
  return { slug, path, title, description: text[1], headings, search: text.join(' '),
    content: md.renderer.render(tokens, md.options, {}) };
}

export function guides(lang) {
  const files = readdirSync(`docs/guides/${lang}`).filter(file => file.endsWith('.md'));
  if (files.length !== order.length) throw Error(`Check guide list for ${lang}`);
  const chapters = order.map(slug => readChapter(lang, slug));
  const t = (en, nl) => lang === 'nl' ? nl : en;
  const label = t('Documentation', 'Documentatie');
  const search = t('Search guides', 'Gidsen doorzoeken');
  const sequence = (chapter, direction) => chapter ? `<a href="${href(chapter.slug)}">
    <small>${direction}</small>${escape(chapter.title)}</a>` : '';

  return chapters.map((chapter, i) => ({
    page: route(chapter.slug),
    title: `${escape(chapter.title)} · Ontarchon ${label}`,
    description: escape(chapter.description),
    body: `<aside class="guide-index">
        <p class="eyebrow">${label}</p>
        <input hidden type="search" aria-label="${search}" placeholder="${search}">
        <nav aria-label="${t('Guides', 'Gidsen')}">
          ${chapters.map((item, n) => `<a href="${href(item.slug)}" data-search="${escape(item.search)}"
            ${n === i ? 'aria-current="page"' : ''}><span>0${n + 1}</span>${escape(item.title)}</a>`).join('\n')}
        </nav>
        <p role="status" hidden>${t('No matching guides', 'Geen gidsen gevonden')}</p>
      </aside>
      <article class="guide-copy">
        ${chapter.content}
        <nav class="guide-next" aria-label="${t('Reading order', 'Leesvolgorde')}">
          ${sequence(chapters[i - 1], t('← Previous', '← Vorige'))}
          ${sequence(chapters[i + 1], t('Next →', 'Volgende →'))}
        </nav>
      </article>
      <nav class="guide-outline" aria-label="${t('On this page', 'Op deze pagina')}">
        <strong>${t('On this page', 'Op deze pagina')}</strong>
        ${chapter.headings.map(h => `<a href="#${h.id}">${escape(h.label)}</a>`).join('\n')}
        <a class="source" href="https://github.com/Endeavoury/Ontarchon-public/blob/master/${chapter.path}">${t('View Markdown', 'Bekijk Markdown')} ↗</a>
      </nav>`
  }));
}
