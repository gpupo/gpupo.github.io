(() => {
  const query = document.getElementById('image-catalog-query');
  if (!query) return;
  const entries = [...document.querySelectorAll('[data-image-search]')];
  const status = document.getElementById('image-catalog-status');
  const empty = document.getElementById('image-catalog-empty');
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
  const indexed = entries.map(entry => [entry, normalize(entry.dataset.imageSearch)]);
  function filter() {
    const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const [entry, text] of indexed) {
      entry.hidden = !words.every(word => text.includes(word));
      if (!entry.hidden) shown += 1;
    }
    status.textContent = words.length ? `${shown} de ${entries.length} imagens` : `${entries.length} imagens`;
    empty.hidden = shown !== 0;
  }
  query.addEventListener('input', filter);
  query.addEventListener('keydown', event => {
    if (event.key === 'Escape') { query.value = ''; filter(); }
  });
})();
