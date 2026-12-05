// Montador das lições da teoria
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;

function lesson(L, n) {
  const num = String(n).padStart(2, '0');
  const left = `
    ${L.idea ? `<div><p class="lab">💡 A ideia</p><p class="idea">${L.idea}</p></div>` : ''}
    ${L.formula ? `<div><p class="lab">📐 ${L.flabel || 'A fórmula'}</p><div class="fbig">${L.formula}</div>
      ${L.legend ? `<dl class="legend">${L.legend.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>` : ''}</div>` : ''}
    ${L.extra || ''}`;
  const right = L.fig ? `<figure class="figbox" style="margin:0">${L.fig}${L.figcap ? `<figcaption>${L.figcap}</figcaption>` : ''}</figure>` : '';
  const ex = L.ex ? `<div><p class="lab">✍️ Exemplo resolvido</p><div class="worked">
      <div class="wq"><b class="tag">QUESTÃO</b>${L.ex.q}</div>
      ${L.ex.fig ? `<div class="wf">${L.ex.fig}</div>` : ''}
      <ol class="ws">${L.ex.steps.map(([k, v]) => `<li><i class="k">${k}</i>${v}</li>`).join('')}<li class="ans">✅ ${L.ex.ans}</li></ol>
      <div class="wctl"><button data-act="next">Próximo passo ▸</button><button class="alt" data-act="all">Mostrar tudo</button><button class="alt" data-act="reset">↺ Esconder</button></div>
    </div></div>` : '';
  return `<article class="lesson" id="${L.id}">
    <header class="lh"><span class="lnum">${num}</span><div><small>${L.sub}</small><h3>${L.title}</h3>${L.when ? `<p>${L.when}</p>` : ''}</div></header>
    <div class="lb">
      ${right ? `<div class="two"><div style="display:grid;gap:16px">${left}</div>${right}</div>` : left}
      ${L.steps ? `<div><p class="lab">🧭 Como usar, passo a passo</p><ol class="steps">${L.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>` : ''}
      ${ex}
      ${L.trap ? `<div class="trap"><b>⚠️ Pegadinha:</b> ${L.trap}</div>` : ''}
      ${L.tip ? `<div class="tip"><b>🎯 Macete:</b> ${L.tip}</div>` : ''}
    </div></article>`;
}

function buildTheory(gold, list) {
  return `${gold}
    <nav class="toc">${list.map((L, i) => `<a href="#${L.id}"><b>${String(i + 1).padStart(2, '0')}</b>${L.short || L.title}</a>`).join('')}</nav>
    ${list.map((L, i) => lesson(L, i + 1)).join('')}`;
}

const TEORIA = {
  mat: () => buildTheory(GOLD_MAT, LESSONS_MAT),
  ing: () => buildTheory(GOLD_ING, LESSONS_ING)
};

// Revelar os passos do exemplo resolvido
document.addEventListener('click', e => {
  const b = e.target.closest('.wctl button'); if (!b) return;
  const box = b.closest('.worked'), items = [...box.querySelectorAll('ol.ws li')], next = box.querySelector('[data-act=next]');
  if (b.dataset.act === 'next') { const h = items.find(li => !li.classList.contains('on')); if (h) h.classList.add('on'); }
  if (b.dataset.act === 'all') items.forEach(li => li.classList.add('on'));
  if (b.dataset.act === 'reset') items.forEach(li => li.classList.remove('on'));
  next.disabled = items.every(li => li.classList.contains('on'));
});
