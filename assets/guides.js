document.querySelector(`.site-header a[href="${languageRoot}documentation.html"]`)?.setAttribute('aria-current', 'page');
const index = document.querySelector('.guide-index');
const search = index.querySelector('input');
const links = [...index.querySelectorAll('a')];
const menu = index.querySelector('details');
const mobile = matchMedia('(max-width: 760px)');
const showMenu = () => {
  menu.open = !mobile.matches || Boolean(search.value);
  if (!mobile.matches) {
    const nav = menu.querySelector('nav');
    const active = nav.querySelector('[aria-current]');
    const offset = active.getBoundingClientRect().bottom - nav.getBoundingClientRect().bottom;
    if (offset > 0) nav.scrollTop += offset + 32;
  }
};
mobile.addEventListener('change', showMenu);
showMenu();

let contents = {};
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
function filterGuides() {
  const words = normalize(search.value).trim().split(/\s+/);
  for (const link of links) {
    const text = normalize(contents[link.dataset.guide] || link.textContent);
    link.hidden = !words.every(word => text.includes(word));
  }
  for (const group of menu.querySelectorAll('nav > div')) {
    group.hidden = !group.querySelector('a:not([hidden])');
  }
  index.querySelector('[role=status]').hidden = links.some(link => !link.hidden);
  if (search.value) {
    menu.open = true;
    menu.querySelector('nav').scrollTop = 0;
  }
}

// Keep title search and direct links usable even if the full index is unavailable.
search.hidden = false;
search.addEventListener('input', filterGuides);
fetch(`${languageRoot}guide-search.json`).then(response => response.json()).then(data => {
  contents = data;
  filterGuides();
}).catch(() => {
  search.placeholder = language === 'nl' ? 'Zoek op titel' : 'Search titles';
  search.setAttribute('aria-label', search.placeholder);
});
