(() => {

  document.querySelectorAll('.page-card h2').forEach(title=>{const match=title.textContent.trim().match(/^Ontarchon\s+(.+)$/);if(!match||title.querySelector('a'))return;const link=document.createElement('a');link.href=`${languageRoot}product/${match[1].toLowerCase().replace(/\s+/g,'-')}/`;link.textContent=title.textContent;title.replaceChildren(link)});
})();
