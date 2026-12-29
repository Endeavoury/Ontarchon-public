(() => {

  const constellation = document.querySelector('.intelligence-map');
  document.querySelectorAll('[data-product]').forEach(node => { node.href = `${languageRoot}product/${node.dataset.product.toLowerCase()}/`; });
  if (constellation) {
    const nodes = [...constellation.querySelectorAll('[data-map-node]')];
    const edges = [...constellation.querySelectorAll('.map-edge')];
    const highlight = id => {
      const connected = new Set([id]);
      edges.forEach(edge => {
        const active = !!id && [edge.dataset.from, edge.dataset.to].includes(id);
        edge.classList.toggle('is-connected', active);
        if (active) { connected.add(edge.dataset.from); connected.add(edge.dataset.to); }
      });
      constellation.classList.toggle('has-selection', !!id);
      nodes.forEach(node => node.classList.toggle('is-connected', connected.has(node.dataset.mapNode)));
    };
    nodes.forEach(node => {
      node.addEventListener('pointerenter', () => highlight(node.dataset.mapNode));
      node.addEventListener('focus', () => highlight(node.dataset.mapNode));
      node.addEventListener('pointerleave', () => highlight(document.activeElement?.dataset.mapNode));
      node.addEventListener('blur', () => highlight(null));
    });
  }
})();
