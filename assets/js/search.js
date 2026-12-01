const input = document.querySelector('#search-input');
const results = document.querySelector('#search-results');
if (input && results) {
  fetch(`${document.querySelector('link[rel="stylesheet"]').href.split('/css/')[0]}/search.json`)
    .then(r => r.json()).then(posts => {
      const render = () => {
        const q = input.value.trim().toLowerCase();
        const matches = q ? posts.filter(p => `${p.title} ${p.description} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q)) : [];
        results.innerHTML = matches.length ? matches.map(p => `<article class="post-card"><h2><a href="${p.url}">${p.title}</a></h2><p>${p.description || ''}</p></article>`).join('') : (q ? '<p class="muted">No reports found.</p>' : '');
      };
      input.addEventListener('input', render);
    });
}
