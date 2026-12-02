/* FAQ: live search, Open all / Close all per section */
(() => {
  'use strict';
  const groups = [...document.querySelectorAll('.fq-group')];
  const items = [...document.querySelectorAll('.fq-item')];
  if (!items.length) return;

  groups.forEach((g) => {
    const btn = g.querySelector('.fq-toggle');
    const ds = [...g.querySelectorAll('details')];
    const label = () => { btn.textContent = ds.every((d) => d.open) ? 'Close all' : 'Open all'; };
    btn.addEventListener('click', () => { const open = btn.textContent === 'Open all'; ds.forEach((d) => { d.open = open; }); label(); });
    ds.forEach((d) => d.addEventListener('toggle', label));
    label();
  });

  const q = document.getElementById('fq-q');
  const empty = document.querySelector('.fq-empty');
  const original = new Map(items.map((d) => [d, d.querySelector('.fq-answer').innerHTML]));
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Wrap matches in <mark>, touching text only (never tags or links)
  const highlight = (root, re) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (!re.test(n.nodeValue)) return;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      n.nodeValue.split(re).forEach((part, i) => {
        if (!part) return;
        if (i % 2) { const m = document.createElement('mark'); m.textContent = part; frag.appendChild(m); }
        else frag.appendChild(document.createTextNode(part));
      });
      n.replaceWith(frag);
    });
  };

  q.addEventListener('input', () => {
    const term = q.value.trim();
    const re = term ? new RegExp(`(${esc(term)})`, 'gi') : null;
    let any = false;
    items.forEach((d) => {
      const ans = d.querySelector('.fq-answer');
      ans.innerHTML = original.get(d);
      const title = d.querySelector('summary span');
      title.textContent = title.textContent;
      const hit = !re || re.test(d.textContent);
      if (re) re.lastIndex = 0;
      d.hidden = !hit;
      any = any || hit;
      if (re && hit) { d.open = true; highlight(ans, re); highlight(title, re); }
      else if (!re) d.open = false;
    });
    groups.forEach((g) => { g.hidden = !g.querySelector('details:not([hidden])'); });
    empty.hidden = any;
  });
})();
