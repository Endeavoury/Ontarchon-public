document.querySelector(`.site-header a[href="${languageRoot}documentation.html"]`)?.setAttribute('aria-current', 'page');
const index = document.querySelector('.guide-index');
const search = index.querySelector('input');
const links = [...index.querySelectorAll('a')];
search.hidden = false;
search.addEventListener('input', () => {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  for (const link of links) {
    const text = link.dataset.search.toLowerCase();
    link.hidden = !words.every(word => text.includes(word));
  }
  index.querySelector('[role=status]').hidden = links.some(link => !link.hidden);
});
