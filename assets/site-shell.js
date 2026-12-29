(() => {
  const root=languageRoot,header=document.querySelector('.site-header'),main=document.querySelector('main');
  const enhanceSurface=(element,tag='kanonis-card')=>{if(element.localName.startsWith('kanonis-'))return element;const component=document.createElement(tag);for(const attribute of element.attributes)component.setAttribute(attribute.name,attribute.value);component.classList.add('kanonis-enhanced-surface');while(element.firstChild)component.appendChild(element.firstChild);element.replaceWith(component);return component};
  document.querySelectorAll('article.page-card,article.cap,div.icon-tile,div.arch-column').forEach(element=>enhanceSurface(element));
  document.querySelectorAll('.page-band').forEach(element=>enhanceSurface(element,'kanonis-panel'));
  document.querySelectorAll('main a.button').forEach(link=>{const button=document.createElement('kanonis-button');button.href=link.href;button.target=link.target;button.variant=link.classList.contains('button-small')?'secondary':'primary';button.size=link.classList.contains('button-small')?'small':'medium';button.innerHTML=link.innerHTML;button.className=link.className;link.replaceWith(button)});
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
      <a href="${root}platform.html">Platform</a><a href="${root}products.html">Products</a>
      <a href="${root}architecture.html">Architecture</a><a href="${root}standards.html">Standards</a>
    </div>
    <div><strong>Documentation</strong>
      <a href="${root}documentation.html">Product guide</a>
      <a href="${root}#example">A registry example</a>
      <a href="${siteRoot}demo/">Open the demo</a>
    </div>
  </div>`;
  document.body.append(footer);
  if(header){const nav=header.querySelector('nav');if(nav){nav.id='primary-navigation';nav.setAttribute('aria-label','Primary navigation');}const existing=header.querySelector('.menu');const button=document.createElement('kanonis-icon-button');button.className='menu';button.setAttribute('label',existing?.getAttribute('aria-label')||'Open menu');button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls','primary-navigation');button.innerHTML='<kanonis-icon name="menu"></kanonis-icon>';existing?.replaceWith(button);if(!existing)header.appendChild(button)}
  {const motion=document.createElement('button');motion.className='motion-toggle';motion.type='button';motion.setAttribute('aria-pressed','false');motion.textContent='Pause animation';motion.addEventListener('click',()=>{const paused=document.body.classList.toggle('motion-paused');motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Play animation':'Pause animation';document.dispatchEvent(new CustomEvent('ontarchon:motion',{detail:{paused}}));if(window.ONTARCHON_TRANSLATE)window.ONTARCHON_TRANSLATE(motion)});footer.querySelector('.foot-content > div:last-child').append(motion)}
})();
