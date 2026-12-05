const BANK = { mat: Q_MAT, ing: Q_ING };
const ST = { mat: {}, ing: {} }; // respostas: índice global -> opção escolhida
const VIEW = { mat: { topic: '', lv: '', order: null, onlyWrong: false }, ing: { topic: '', lv: '', order: null, onlyWrong: false } };
const LV = { F: 'Fácil', M: 'Médio', D: 'Difícil' };

function go(v) {
  document.querySelectorAll('section.view').forEach(s => s.classList.toggle('on', s.id === v));
  document.querySelectorAll('nav.tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  window.scrollTo({ top: 0 });
}
function sub(s, part, btn) {
  document.getElementById(s + '-teo').style.display = part === 'teo' ? '' : 'none';
  document.getElementById(s + '-qst').style.display = part === 'qst' ? '' : 'none';
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
}

function buildQuiz(s) {
  const bank = BANK[s], topics = [...new Set(bank.map(q => q.t))];
  const root = document.getElementById(s + '-qst');
  root.innerHTML = `
    <div class="qbar">
      <select id="${s}-tp"><option value="">Todos os assuntos</option>${topics.map(t => `<option>${t}</option>`).join('')}</select>
      <select id="${s}-lv"><option value="">Todos os níveis</option><option value="F">Fácil</option><option value="M">Médio</option><option value="D">Difícil</option></select>
      <button id="${s}-mix" title="Embaralhar a ordem">🔀 Embaralhar</button>
      <button id="${s}-wr" title="Mostrar só as que errei">↺ Só as erradas</button>
      <button id="${s}-rs">Recomeçar</button>
      <div class="prog"><div class="bar"><i id="${s}-bar"></i></div><small id="${s}-pt"></small></div>
      <span class="score" id="${s}-sc"></span>
    </div>
    <div id="${s}-list"></div>
    <div class="result" id="${s}-res"></div>`;
  const V = VIEW[s];
  root.querySelector(`#${s}-tp`).onchange = e => { V.topic = e.target.value; renderList(s); };
  root.querySelector(`#${s}-lv`).onchange = e => { V.lv = e.target.value; renderList(s); };
  root.querySelector(`#${s}-mix`).onclick = () => { V.order = bank.map((_, i) => i).sort(() => Math.random() - .5); renderList(s); };
  root.querySelector(`#${s}-wr`).onclick = e => {
    V.onlyWrong = !V.onlyWrong; e.target.classList.toggle('pri', V.onlyWrong);
    if (V.onlyWrong) Object.keys(ST[s]).forEach(k => { if (ST[s][k] !== bank[k].a) delete ST[s][k]; });
    renderList(s);
  };
  root.querySelector(`#${s}-rs`).onclick = () => { ST[s] = {}; V.onlyWrong = false; V.order = null; root.querySelector(`#${s}-wr`).classList.remove('pri'); renderList(s); };
  renderList(s);
}

function visible(s) {
  const V = VIEW[s], bank = BANK[s];
  let idx = V.order || bank.map((_, i) => i);
  idx = idx.filter(i => (!V.topic || bank[i].t === V.topic) && (!V.lv || bank[i].lv === V.lv));
  if (V.onlyWrong) idx = idx.filter(i => V._wrong ? V._wrong.has(i) : true);
  return idx;
}

function renderList(s) {
  const bank = BANK[s], V = VIEW[s];
  if (V.onlyWrong && !V._wrongSnap) { V._wrong = new Set(bank.map((_, i) => i).filter(i => !(i in ST[s]))); }
  if (!V.onlyWrong) V._wrong = null;
  const idx = visible(s);
  const list = document.getElementById(s + '-list');
  if (!idx.length) { list.innerHTML = `<div class="q">Nenhuma questão aqui. ${V.onlyWrong ? 'Parabéns, você não tem erros pendentes! 🎉' : ''}</div>`; }
  else list.innerHTML = idx.map((i, k) => card(s, i, k + 1)).join('');
  idx.forEach(i => {
    const el = document.getElementById(`${s}-q${i}`);
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(s, i, +b.dataset.o));
    el.querySelector('.hintbtn').onclick = () => el.querySelector('.hint').classList.toggle('on');
    if (i in ST[s]) paint(s, i);
  });
  stats(s);
}

function card(s, i, n) {
  const q = bank(s)[i];
  return `<article class="q" id="${s}-q${i}">
    <div class="meta"><span>${q.t}</span><span class="lv-${q.lv}">${LV[q.lv]}</span><span class="rz">🧠 ${q.rz}</span></div>
    <div class="stem"><b class="n">${n}.</b>${q.q}</div>
    ${q.fig ? `<div class="fig">${q.fig}</div>` : ''}
    <div class="opts">${q.o.map((o, j) => `<button class="opt" data-o="${j}"><span class="L">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
    <button class="hintbtn">💡 Preciso de uma dica</button><div class="hint">${q.h}</div>
    <div class="expl"></div></article>`;
}
const bank = s => BANK[s];

function answer(s, i, j) { if (i in ST[s]) return; ST[s][i] = j; paint(s, i); stats(s); }
function paint(s, i) {
  const q = BANK[s][i], j = ST[s][i], el = document.getElementById(`${s}-q${i}`);
  el.querySelectorAll('.opt').forEach(b => {
    const o = +b.dataset.o; b.disabled = true;
    if (o === q.a) b.classList.add('right'); else if (o === j) b.classList.add('wrong');
  });
  const ok = j === q.a, ex = el.querySelector('.expl');
  ex.innerHTML = `<div class="verdict ${ok ? 'ok' : 'no'}">${ok ? '✅ Acertou!' : `❌ Não foi dessa vez. Resposta: (${'ABCD'[q.a]})`}</div><div>${q.e}</div>`;
  ex.classList.add('on');
}

function stats(s) {
  const bankS = BANK[s], idx = visible(s), done = idx.filter(i => i in ST[s]), right = done.filter(i => ST[s][i] === bankS[i].a);
  const pct = idx.length ? done.length / idx.length * 100 : 0;
  document.getElementById(`${s}-bar`).style.width = pct + '%';
  document.getElementById(`${s}-pt`).textContent = `${done.length} de ${idx.length} respondidas`;
  document.getElementById(`${s}-sc`).textContent = `${right.length} ✔ · ${done.length - right.length} ✘`;
  const res = document.getElementById(`${s}-res`);
  if (idx.length && done.length === idx.length) {
    const nota = (right.length / idx.length * 10).toFixed(1).replace('.', ',');
    const by = {};
    idx.forEach(i => { const t = bankS[i].t; by[t] = by[t] || [0, 0]; by[t][1]++; if (ST[s][i] === bankS[i].a) by[t][0]++; });
    const msg = right.length / idx.length >= .8 ? 'Excelente! Você está pronto(a) para a prova. 🏆' : right.length / idx.length >= .5 ? 'Bom caminho! Revise os assuntos abaixo e refaça as erradas. 💪' : 'Volte à teoria, releia a Dica de Ouro e tente de novo. 📘';
    res.innerHTML = `<h3>Nota ${nota}</h3><p>${right.length} acertos em ${idx.length} questões. ${msg}</p>
      <div class="bytopic">${Object.entries(by).map(([t, [a, n]]) => `<div><b>${t}</b><br>${a}/${n} ${a === n ? '🌟' : a / n >= .5 ? '👍' : '⚠️ revisar'}</div>`).join('')}</div>`;
    res.classList.add('on');
  } else res.classList.remove('on');
}

document.getElementById('mat-teo').innerHTML = TEORIA.mat();
document.getElementById('ing-teo').innerHTML = TEORIA.ing();
document.getElementById('cntM').textContent = Q_MAT.length;
document.getElementById('cntI').textContent = Q_ING.length;
buildQuiz('mat'); buildQuiz('ing');

// ---- Frações na vertical (Matemática) ----
(function () {
  const OP = '−?(?:\\d+(?:,\\d+)?)?√?(?:\\d+(?:,\\d+)?|[A-Za-z]{1,3})';
  const RE = new RegExp(`(?<![\\w√,.])(${OP})\\/(${OP})(?![\\w,³²])`, 'g');
  const NO_NUM = ['sen', 'cos', 'tg', 'g', 'kg', 'mg', 'km'], NO_DEN = ['sen', 'cos', 'tg', 'L', 'mL', 'cm', 'km', 'h', 's'];
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function convertText(node) {
    const txt = node.nodeValue;
    if (!/[\/½]/.test(txt)) return;
    let html = esc(txt).replace(RE, (m, a, b) => (NO_NUM.includes(a) || NO_DEN.includes(b)) ? m : fr(a, b));
    html = html.replace(/½/g, fr('1', '2'));
    if (html === esc(txt)) return;
    const tmp = document.createElement('span'); tmp.innerHTML = html;
    node.replaceWith(...tmp.childNodes);
  }
  function walk(root) {
    if (root.nodeType === 3) { if (!root.parentElement?.closest('svg')) convertText(root); return; }
    if (root.nodeType !== 1 || root.closest?.('svg')) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('svg') ? 2 : 1 });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(convertText);
  }
  const mat = document.getElementById('mat');
  walk(mat);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(walk))).observe(mat, { childList: true, subtree: true });
})();
