(() => {
  const term = document.querySelector('#ops-term');
  if (!term) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lines = [
    ['prompt', 'foathit@blog:~$ ', './identify --operator'],
    ['ok', '', '[+] operator authenticated — Foathit'],
    ['dim', '', '[+] focus: web exploitation research'],
    ['', '', ''],
    ['prompt', 'foathit@blog:~$ ', 'cat ROE.txt'],
    ['warn', '', '[!] lab-only targets — zero production impact'],
    ['warn', '', '[!] responsible disclosure only'],
    ['', '', ''],
    ['prompt', 'foathit@blog:~$ ', './blog --status'],
    ['ok', '', '✔ ACTIVE — reports available below']
  ];
  const render = () => lines.forEach(([kind, prefix, text]) => {
    const line = document.createElement('div');
    line.className = `term-line ${kind ? `term-${kind}` : ''}`;
    line.textContent = prefix + text;
    term.append(line);
  });
  if (reduce) return render();
  let row = 0;
  const type = () => {
    if (row >= lines.length) {
      const end = document.createElement('div');
      end.className = 'term-prompt';
      end.textContent = 'foathit@blog:~$ ';
      term.append(end);
      return;
    }
    const [kind, prefix, text] = lines[row++];
    const line = document.createElement('div');
    line.className = `term-line ${kind ? `term-${kind}` : ''}`;
    line.textContent = prefix;
    term.append(line);
    let i = 0;
    const tick = () => {
      line.textContent = prefix + text.slice(0, i++);
      if (i <= text.length) setTimeout(tick, 14);
      else setTimeout(type, text ? 180 : 100);
    };
    tick();
  };
  type();
})();
