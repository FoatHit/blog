(() => {
  const bar = document.querySelector('.scroll-progress span');
  if (!bar) return;

  let frame = 0;
  const update = () => {
    const root = document.documentElement;
    const maxScroll = root.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    bar.style.transform = `scaleX(${progress})`;
    frame = 0;
  };
  const requestUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  window.addEventListener('pageshow', requestUpdate);
  new ResizeObserver(requestUpdate).observe(document.documentElement);
  requestUpdate();
})();
