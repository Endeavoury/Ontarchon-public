(() => {
  const language = document.documentElement.lang === 'nl' ? 'nl' : 'en';
  const script = document.createElement('script');
  script.src = `${siteRoot}i18n/${language}.js`;
  script.addEventListener('load', () => {
    const start = () => {
      const dictionary = window.ONTARCHON_I18N || {};
      const originals = new WeakMap();
      const translateValue = value => dictionary[value.trim()] || value.trim();
      const translateText = root => {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode(node) { const parent=node.parentElement; return !parent || parent.closest('[data-i18n-ignore],script,style') || !node.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
        while (walker.nextNode()) { const node=walker.currentNode; if(!originals.has(node)) originals.set(node,node.nodeValue); const original=originals.get(node),key=original.trim(); node.nodeValue=original.replace(key,translateValue(key)); }
      };
      const translateAttributes = root => {
        const elements=root.nodeType===Node.ELEMENT_NODE?[root,...root.querySelectorAll('*')]:[...document.querySelectorAll('*')];
        for(const element of elements) for(const attribute of ['aria-label','title','alt','placeholder']) { if(!element.hasAttribute(attribute)) continue; const storageKey=`i18nOriginal${attribute.replace(/(^|-)([a-z])/g,(_,__,letter)=>letter.toUpperCase())}`; const original=element.dataset[storageKey]||element.getAttribute(attribute); element.dataset[storageKey]=original; element.setAttribute(attribute,translateValue(original)); }
      };
      const translateMetadata = () => { const originalTitle=document.documentElement.dataset.i18nOriginalTitle||document.title; document.documentElement.dataset.i18nOriginalTitle=originalTitle; document.title=translateValue(originalTitle); document.querySelectorAll('meta[name="description"]').forEach(meta=>{const original=meta.dataset.i18nOriginalContent||meta.content;meta.dataset.i18nOriginalContent=original;meta.content=translateValue(original)}); };
      const translate = root => { translateText(root||document.body); translateAttributes(root||document); translateMetadata(); };
      translate(document.body);
      const toggle = document.createElement('button');
      toggle.className = 'language-toggle';
      toggle.type = 'button';
      toggle.setAttribute('variant', 'secondary');
      toggle.setAttribute('size', 'small');
      const next = language === 'nl' ? 'en' : 'nl';
      toggle.textContent = next.toUpperCase();
      toggle.setAttribute('aria-label', language === 'nl' ? 'EN – Schakel over naar Engels' : 'NL – Switch to Dutch');
      toggle.addEventListener('click', () => {
        const path = siteRoot + next + '/' + location.pathname.slice(languageRoot.length);
        location.assign(path + location.search + location.hash);
      });
      (document.querySelector('.site-header') || document.body).appendChild(toggle);
      new MutationObserver(mutations=>{for(const mutation of mutations)for(const node of mutation.addedNodes){if(node.nodeType===Node.ELEMENT_NODE)translate(node);else if(node.nodeType===Node.TEXT_NODE&&node.parentElement)translate(node.parentElement)}}).observe(document.body,{childList:true,subtree:true});
      window.ONTARCHON_TRANSLATE=translate; document.dispatchEvent(new CustomEvent('ontarchon:i18n-ready',{detail:{language}}));
    };
    document.readyState!=='loading'?start():document.addEventListener('DOMContentLoaded',start,{once:true});
  });
  document.head.appendChild(script);
})();
