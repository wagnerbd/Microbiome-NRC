// Search and type tabs for the resource library page.
(function () {
  const search = document.getElementById('search');
  const tabs = [...document.querySelectorAll('.type-tab')];
  const cards = [...document.querySelectorAll('.resource-card')];
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty');
  if (!search || tabs.length === 0) return;

  // Start on the tab named in the address, e.g. /resources/?type=Publication
  let kind = 'All';
  const initial = new URLSearchParams(location.search).get('type');
  if (initial && tabs.some(tab => tab.dataset.type === initial)) kind = initial;

  // Show how many resources each tab holds
  tabs.forEach(tab => {
    const n = tab.dataset.type === 'All'
      ? cards.length
      : cards.filter(card => card.dataset.type === tab.dataset.type).length;
    tab.querySelector('.tab-count').textContent = n;
  });

  function update() {
    const term = search.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const match = (kind === 'All' || card.dataset.type === kind) &&
                    card.dataset.search.includes(term);
      card.hidden = !match;
      if (match) shown++;
    });
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.type === kind)));
    count.textContent = shown + ' resource' + (shown === 1 ? '' : 's') + ' found';
    empty.hidden = shown !== 0;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      kind = tab.dataset.type;
      // Keep the address in sync so the current tab can be bookmarked or shared
      const url = new URL(location.href);
      if (kind === 'All') url.searchParams.delete('type');
      else url.searchParams.set('type', kind);
      history.replaceState(null, '', url);
      update();
    });
  });

  search.addEventListener('input', update);
  update();
})();