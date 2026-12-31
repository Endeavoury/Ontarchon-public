(() => {
  const menu = document.querySelector('.site-header .menu');
  const nav = document.querySelector('.site-header nav');
  if (!menu || !nav) return;

  function render(open) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const path = open ? 'M6 6l12 12M6 18L18 6' : 'M3 6h18M3 12h18M3 18h18';
    menu.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>`;
    window.ONTARCHON_TRANSLATE?.(menu);
  }
  render(false);
  menu.addEventListener('click', () => render(!nav.classList.contains('is-open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) render(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      render(false);
      menu.focus();
    }
  });
  matchMedia('(max-width: 1060px)').addEventListener('change', () => render(false));
})();
