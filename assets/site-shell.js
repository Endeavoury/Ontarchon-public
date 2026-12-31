(() => {
  const root=languageRoot,header=document.querySelector('.site-header'),main=document.querySelector('main');
  document.querySelectorAll('.page-card, .cap, .icon-tile, .arch-column, .doc-steps > div').forEach(card => {
    card.classList.add('spartan-card');
  });
  document.querySelectorAll('a.primary, a.secondary, a.button').forEach(link => {
    const variant = link.classList.contains('secondary') ? 'outline' : 'default';
    link.classList.add('spartan-button', 'spartan-button-variant-' + variant);
  });
  if(main){main.id=main.id||'main-content';main.tabIndex=-1;const skip=document.createElement('a');skip.className='skip-link';skip.href=`#${main.id}`;skip.textContent='Skip to main content';document.body.prepend(skip)}
  document.querySelectorAll('.brand-mark').forEach(mark=>mark.setAttribute('aria-hidden','true'));
  document.querySelectorAll('.brand').forEach(brand=>brand.href=root);
  const footer = document.createElement('footer');
  footer.innerHTML = `<div class="wrap foot-content">
    <a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true">O</span><b>ONTARCHON</b></a>
    <div><strong>Products</strong>
      ${['Nexus','Studio','Node','Lexicon','Ontology'].map(name =>
        `<a href="${root}product/${name.toLowerCase()}/" data-i18n-ignore>${name}</a>`).join('')}
    </div>
    <div><strong>Platform</strong>
      <a href="${root}">Home</a><a href="${root}platform.html">Platform</a>
      <a href="${root}architecture.html">Architecture</a>
    </div>
    <div><strong>Documentation</strong>
      <a href="${root}documentation.html">Product guide</a>
      <a href="${root}documentation.html#standards">Standards</a>
      <a href="${root}#example">A registry example</a>
      <a href="${siteRoot}demo/">Open the demo</a>
    </div>
  </div>`;
  document.body.append(footer);
  if (header) {
    const nav = header.querySelector('nav');
    nav.id = 'primary-navigation';
    nav.setAttribute('aria-label', 'Primary navigation');
    const button = header.querySelector('.menu') || document.createElement('button');
    button.type = 'button';
    button.className = 'menu spartan-button spartan-button-variant-outline';
    button.setAttribute('aria-controls', nav.id);
    header.append(button);
  }
  {const motion=document.createElement('button');motion.className='motion-toggle';motion.type='button';motion.setAttribute('aria-pressed','false');motion.textContent='Pause animation';motion.addEventListener('click',()=>{const paused=document.body.classList.toggle('motion-paused');motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Play animation':'Pause animation';document.dispatchEvent(new CustomEvent('ontarchon:motion',{detail:{paused}}));if(window.ONTARCHON_TRANSLATE)window.ONTARCHON_TRANSLATE(motion)});footer.querySelector('.foot-content > div:last-child').append(motion)}
})();
