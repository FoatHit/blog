(() => {
  const panel = document.querySelector('#post-toc');
  const list = panel?.querySelector('ol');
  const headings = document.querySelectorAll('.post-content h2[id], .post-content h3[id]');
  if (!panel || !list || !headings.length) return;

  headings.forEach((heading) => {
    const item = document.createElement('li');
    if (heading.tagName === 'H3') item.className = 'toc-h3';

    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent.trim();
    item.append(link);
    list.append(item);
  });

  panel.hidden = false;
})();
