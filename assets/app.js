{
/* ========== Cấu hình ========== */
const COURSES = [
  { id: 'vldc1', title: 'Vật lý đại cương 1' },
  { id: 'vldc2', title: 'Vật lý đại cương 2' },
  { id: 'hdc1', title: 'Hóa Đại Cương 1' },
];
let QUIZZES = [], READY = false, LOAD_ERR = [];
const quizById = id => QUIZZES.find(q => q.id === id);

const app = document.getElementById('app');
const modalRoot = document.getElementById('modal-root');

/* ========== Lưu trữ (localStorage, có dự phòng trong bộ nhớ) ========== */
const mem = {};
const store = {
  get(k) {
    try { const v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {}
    return k in mem ? mem[k] : null;
  },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} },
};
const kProg = id => 'tn:progress:' + id;
const kHist = id => 'tn:history:' + id;
const history = id => store.get(kHist(id)) || [];
// Cột mốc chỉ được thêm vào, không có thao tác sửa hay xoá.
function addMilestone(id, m) {
  const h = history(id);
  h.push(Object.freeze(m));
  store.set(kHist(id), h);
}

/* ========== Tiện ích ========== */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function typeset(root) {
  if (!window.katex) return;
  root.querySelectorAll('.m:not([data-k])').forEach(el => {
    // công thức ngắn: giữ dấu câu liền sau trên cùng một dòng
    const nx = el.nextSibling, p = nx && nx.nodeType === 3 && /^[.,;:!?)”]+/.exec(nx.data);
    if (p && el.textContent.length <= 24 && !el.classList.contains('d')) {
      const w = document.createElement('span');
      w.className = 'nw';
      el.before(w); w.append(el, p[0]); nx.data = nx.data.slice(p[0].length);
    }
    try { katex.render(el.textContent, el, { throwOnError: false, strict: 'ignore', displayMode: el.classList.contains('d') }); } catch (e) {}
    el.dataset.k = '1';
  });
}
// hình rất rộng trong lời giải: trên màn hình hẹp giữ cỡ đọc được và cho cuộn ngang
function markWide(root) {
  root.querySelectorAll('.exp .nfig img').forEach(im => {
    const f = () => { if (im.naturalWidth > 600) im.parentNode.classList.add('wide'); };
    if (im.complete) f(); else im.addEventListener('load', f, { once: true });
  });
}
const pct = (c, n) => (n ? Math.round((c / n) * 1000) / 10 : 0);
const fmtPct = p => (Number.isInteger(p) ? p : p.toFixed(1).replace('.', ',')) + '%';
const fmtDate = t => new Date(t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
function fmtDur(ms) {
  const m = Math.round(ms / 60000);
  if (m < 1) return 'dưới 1 phút';
  if (m < 60) return m + ' phút';
  return Math.floor(m / 60) + ' giờ ' + (m % 60) + ' phút';
}
const TF_CHOICES = [['D', 'Đúng'], ['S', 'Sai']];
const ICON_OK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--ok)"/><path d="M6.5 12.5l3.6 3.6 7.4-8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_BAD = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13" stroke="var(--bad)" stroke-width="3" stroke-linecap="round"/></svg>';
const ICON_LOCK = '<svg class="lock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="1.3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5.3 7V5a2.7 2.7 0 015.4 0v2" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
function ringSVG(p, r, w) {
  const c = 2 * Math.PI * r, s = r + w;
  return `<svg viewBox="0 0 ${2 * s} ${2 * s}" aria-hidden="true"><circle class="bg" cx="${s}" cy="${s}" r="${r}" fill="none" stroke="var(--rule)" stroke-width="${w}"/><circle class="fg" cx="${s}" cy="${s}" r="${r}" fill="none" stroke="var(--ok)" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" data-c="${c}" data-p="${p}"/></svg>`;
}

/* ========== Phiên làm bài ========== */
let S = null; // { quiz, answers, cur, startedAt, elapsed, tick, finished, milestone }
function newSession(quiz) {
  S = { quiz, answers: {}, skipped: {}, drafts: {}, cur: 0, startedAt: Date.now(), elapsed: 0, tick: Date.now(), finished: false };
  save();
}
function loadSession(quiz) {
  const p = store.get(kProg(quiz.id));
  if (!p) return false;
  S = { quiz, answers: p.answers || {}, skipped: p.skipped || {}, drafts: p.drafts || {}, cur: p.cur || 0, startedAt: p.startedAt, elapsed: p.elapsed || 0, tick: Date.now(), finished: false };
  return true;
}
function save() {
  if (!S || S.finished) return;
  const now = Date.now();
  S.elapsed += now - S.tick; S.tick = now;
  store.set(kProg(S.quiz.id), { answers: S.answers, skipped: S.skipped, drafts: S.drafts, cur: S.cur, startedAt: S.startedAt, elapsed: S.elapsed });
}
// Mỗi câu trắc nghiệm là 1 ý; bài điền số có nhiều ý (mỗi ô đáp số là 1 ý)
// Bài đoạn văn (gap: điền khuyết, fix: tìm lỗi sai) tính theo điểm của từng bài
const isPara = q => q.type === 'gap' || q.type === 'fix';
const isBai = q => q.type === 'num' || isPara(q);          // gọi là "bài" thay cho "câu"
const qItems = q => q.type === 'num' ? q.items.length : isPara(q) ? q.points : 1;
const qOk = (q, a) => !a ? 0 : isPara(q) ? a.pts : q.type === 'num' ? q.items.filter(it => a.ok && a.ok[it.key]).length : (a === q.answer ? 1 : 0);
function counts(quiz, answers, skipped = {}) {
  let done = 0, ok = 0, skip = 0, items = 0, doneItems = 0;
  for (const q of quiz.questions) {
    const n = qItems(q); items += n;
    if (answers[q.n]) { done++; doneItems += n; ok += qOk(q, answers[q.n]); }
    else if (skipped[q.n]) skip++;
  }
  return { total: quiz.questions.length, done, left: quiz.questions.length - done, ok, bad: doneItems - ok, skip, items, leftItems: items - doneItems };
}
// Các câu chưa trả lời, theo thứ tự số câu tăng dần
const unanswered = () => S.quiz.questions.filter(q => !S.answers[q.n]).map(q => q.n).sort((a, b) => a - b);
function finalize() {
  save();
  const qz = S.quiz, c = counts(qz, S.answers);
  const grp = f => { let ok = 0, n = 0; for (const q of qz.questions) if (f(q)) { n += qItems(q); ok += qOk(q, S.answers[q.n]); } return [ok, n]; };
  const m = {
    id: Date.now(), at: new Date().toISOString(), total: c.items, correct: c.ok, wrong: c.bad, skipped: c.leftItems,
    pct: pct(c.ok, c.items), elapsed: S.elapsed, unit: { num: 'ý', gap: 'ô', fix: 'điểm' }[qz.type] || 'câu',
    ...(isPara(qz) ? { rows: qz.questions.map(q => [q.id, qOk(q, S.answers[q.n]), qItems(q)]) } : {}),
    parts: Object.fromEntries([...new Set(qz.questions.map(q => q.part))].filter(Boolean).map(p => [p, grp(q => q.part === p)])),
    chapters: Object.fromEntries([...new Set(qz.questions.map(q => q.chapter))].filter(Boolean).map(ch => [ch, grp(q => q.chapter === ch)])),
  };
  addMilestone(qz.id, m);
  store.del(kProg(qz.id));
  S.finished = true; S.milestone = m.id;
}

/* ========== Điều hướng ========== */
function go(hash) {
  if (location.hash === '#' + hash) route(); else location.hash = hash;
}
function route() {
  if (!READY) return;
  closeModal();
  const h = location.hash.slice(1);
  let m;
  if ((m = /^quiz-(.+)$/.exec(h)) && quizById(m[1])) {
    const qz = quizById(m[1]);
    if (!S || S.quiz.id !== qz.id || S.finished) { S = null; if (!loadSession(qz)) newSession(qz); }
    renderQuiz(true);
  } else if ((m = /^result-(.+)$/.exec(h)) && quizById(m[1])) {
    if (S && S.quiz.id === m[1] && !S.finished) save();
    renderResult(quizById(m[1]));
  } else {
    if (S && !S.finished) save();
    S = null;
    renderPreface();
  }
}
window.addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else if (S) S.tick = Date.now(); });
window.addEventListener('pagehide', save);

/* ========== Trang Preface ========== */
function renderPreface() {
  document.title = 'Preface · Ôn tập trắc nghiệm';
  const secs = COURSES.map((c, i) => {
    const list = QUIZZES.filter(q => q.course === c.id);
    const cards = list.map(q => {
      const prog = store.get(kProg(q.id));
      const h = history(q.id);
      let st;
      if (prog) {
        const done = Object.keys(prog.answers || {}).length;
        st = `<span class="live">Đang làm dở · ${done}/${q.questions.length}</span>`;
      } else if (h.length) st = `<span>Lần gần nhất: <b>${fmtPct(h[h.length - 1].pct)}</b></span>`;
      else st = `<span class="muted">Chưa làm</span>`;
      const tries = h.length ? `<span class="muted">${h.length} lần</span>` : '';
      return `<div>
        <button class="card" data-open="${esc(q.id)}">
          <div class="t">${esc(q.title)}</div>
          <div class="s">${q.questions.length} ${isBai(q) ? 'bài' : 'câu'} · ${esc(q.meta || '')}</div>
          <div class="st">${st}${tries}</div>
        </button>
        ${h.length ? `<button class="hist-link" data-hist="${esc(q.id)}">Xem các cột mốc</button>` : ''}
      </div>`;
    }).join('');
    return `<section class="sec" aria-labelledby="c-${c.id}">
      <h2 id="c-${c.id}"><span class="no">${i + 1}</span><span>${esc(c.title)}</span></h2>
      ${list.length ? `<div class="cards">${cards}</div>` : `<p class="empty">Chưa có bộ đề nào.</p>`}
    </section>`;
  }).join('');
  const err = LOAD_ERR.length ? `<p class="empty" style="color:var(--bad)">Không tải được: ${LOAD_ERR.map(esc).join(', ')}</p>` : '';
  app.innerHTML = `<div class="wrap">${err}
    <header class="front">
      <h1>Preface</h1>
      <p>Chọn một bộ đề để bắt đầu. Tiến trình và các cột mốc được lưu trên trình duyệt này.</p>
      <div class="rule"></div>
    </header>
    ${secs}
    <footer class="foot">Căn cứ: Halliday, Resnick &amp; Walker, <em>Fundamentals of Physics</em>, Extended 11th ed.<br>Petrucci, Herring, Madura &amp; Bissonnette, <em>General Chemistry: Principles and Modern Applications</em>, 11th ed.</footer>
  </div>`;
  app.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openQuiz(b.dataset.open)));
  app.querySelectorAll('[data-hist]').forEach(b => b.addEventListener('click', () => go('result-' + b.dataset.hist)));
  window.scrollTo(0, 0);
}
function openQuiz(id) {
  const qz = quizById(id);
  const prog = store.get(kProg(id));
  if (!prog) { newSession(qz); go('quiz-' + id); return; }
  const done = Object.keys(prog.answers || {}).length;
  showModal(`
    <button class="x" data-act="close" aria-label="Đóng">×</button>
    <h3 id="dlg-t">Bạn đang làm dở bài trắc nghiệm</h3>
    <p>Bộ đề <b>${esc(qz.title)}</b> đã làm ${done}/${qz.questions.length} ${isBai(qz) ? 'bài' : 'câu'}. Bạn có muốn tiếp tục không?</p>
    <div class="acts">
      <button class="btn" data-act="drop">Bỏ</button>
      <button class="btn primary" data-act="go">Tiếp tục</button>
    </div>`, act => {
    if (act === 'close') return closeModal();
    if (act === 'drop') { store.del(kProg(id)); newSession(qz); }
    else loadSession(qz);
    closeModal();
    go('quiz-' + id);
  }, '[data-act="go"]');
}

/* ========== Hộp thoại ========== */
let lastFocus = null;
function showModal(html, onAct, focusSel) {
  lastFocus = document.activeElement;
  modalRoot.innerHTML = `<div class="ov"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-t">${html}</div></div>`;
  const ov = modalRoot.firstElementChild;
  ov.addEventListener('click', e => {
    if (e.target === ov) return onAct('close');
    const b = e.target.closest('[data-act]');
    if (b) onAct(b.dataset.act);
  });
  (ov.querySelector(focusSel) || ov.querySelector('button')).focus();
  modalKey = onAct;
}
let modalKey = null;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalRoot.firstElementChild && modalKey) { e.preventDefault(); modalKey('close'); }
});
function closeModal() {
  if (!modalRoot.firstElementChild) return;
  modalRoot.innerHTML = ''; modalKey = null;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}


/* ========== Bài điền đáp số ========== */
const LEGEND = '<div class="lg">' + [['#0000bf', 'Đẳng áp'], ['#bf0000', 'Đẳng tích'], ['#008000', 'Đẳng nhiệt'], ['#d96c00', 'Đoạn nhiệt'], ['#000', 'Quá trình khác']]
  .map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join('') + '</div>';
const fmtN = x => { if (!isFinite(x)) return '–'; const s = String(+x.toPrecision(4)); return s.includes('e') ? x.toExponential(3) : s; };
const pow10 = e => `× 10<sup>${e}</sup>`;
function fmtAns(it) {
  if (it.mode === 'sci' || it.mode === 'sciboth') return `${fmtN(it.value / 10 ** it.exp)} ${pow10(it.exp)}`;
  return fmtN(it.value);
}
function fmtRange(it) {
  if (it.mode === 'sci' || it.mode === 'sciboth') return `${fmtN(it.lo / 10 ** it.exp)} đến ${fmtN(it.hi / 10 ** it.exp)} (${pow10(it.exp)})`;
  return `${fmtN(it.lo)} đến ${fmtN(it.hi)}`;
}
function numItem(q, it, a) {
  const done = !!a, d = (S.drafts[q.n] || {})[it.key] || {}, v = done ? (a.v[it.key] || {}) : d;
  const ok = done && a.ok[it.key];
  const box = (f, cls) => done ? `<span class="nv ${cls}">${esc(v[f] || '')}</span>` : `<span class="nbw"><input class="nb ${cls}" data-k="${it.key}" data-f="${f}" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" value="${esc(v[f] || '')}" aria-label="${f === 'm' ? 'Số mũ' : 'Giá trị'}"><button type="button" class="sgn" data-k="${it.key}" data-f="${f}" aria-label="Đổi dấu">±</button></span>`;
  let field = box('n', '');
  if (it.mode === 'sci') field += `<span class="x10">${pow10(it.exp)}</span>`;
  if (it.mode === 'sciboth') field += `<span class="x10">× 10<sup>${box('m', 'exp')}</sup></span>`;
  const hint = it.mode === 'int' ? '<span class="nh">số nguyên</span>' : '';
  return `<div class="ni${done ? (ok ? ' right' : ' wrong') : ''}">
    <div class="nl">${it.label} ${hint}</div>
    <div class="nf"><span class="eq">=</span>${field}<span class="unit">${it.unit || '<i class="nu">(không có đơn vị)</i>'}</span>${done ? (ok ? ICON_OK : ICON_BAD) : ''}</div>
    ${done ? `<div class="nans">Đáp số: ${fmtAns(it)} ${it.unit}${it.mode === 'int' ? '' : ` · chấp nhận từ ${fmtRange(it)}`}</div>` : ''}
  </div>`;
}
function numBody(q, a) {
  if (!q._svg) q._svg = q.figs.map(f => ({ svg: window.TNTex.tikz(f.tikz), mh: f.mh }));
  const items = p => q.items.filter(it => it.part === p).map(it => numItem(q, it, a)).join('');
  const figs = q._svg.map(f => `<figure class="nfig">${f.svg}${f.mh ? '<figcaption>Hình minh họa thêm, tượng trưng.</figcaption>' : ''}${LEGEND}</figure>`).join('');
  const parts = q.parts.map(p => {
    const its = items(p.label);
    return `<div class="npart"><div class="pt"><b>${p.label})</b><div>${p.html}${its ? '' : '<p class="nograde">Ý này không chấm điểm.</p>'}</div></div>${its}</div>`;
  }).join('');
  return `<div class="nstem"><div class="pt"><b>Bài ${esc(q.id)}.</b><div>${q.intro}</div></div></div>
    ${figs}
    ${q.notes.map(n => `<p class="nnote">${n}</p>`).join('')}
    ${items('')}${parts}
    ${a ? '' : `<div class="chk"><button class="btn primary" data-nav="check" hidden>Kiểm tra</button><span class="hint">Điền đủ các ô để hiện nút Kiểm tra.</span></div>`}`;
}
const numOk = (s, exp) => s != null && (exp ? /^-?\d+$/.test(s) : /^-?(\d+\.?\d*|\.\d+)$/.test(s));
function numFilled(q) {
  const d = S.drafts[q.n] || {};
  return q.items.every(it => { const v = d[it.key] || {}; return numOk(v.n) && (it.mode !== 'sciboth' || numOk(v.m, true)); });
}
function cleanNum(s, exp) {
  s = s.replace(/,/g, '.').replace(/[^0-9.\-]/g, '');
  const neg = s.startsWith('-'); s = s.replace(/-/g, '');
  if (exp) s = s.replace(/\./g, '');
  const k = s.indexOf('.');
  if (k >= 0) s = s.slice(0, k + 1) + s.slice(k + 1).replace(/\./g, '').slice(0, 5);
  return (neg ? '-' : '') + s;
}
function bindNum(q) {
  const upd = () => {
    const f = numFilled(q), b = app.querySelector('[data-nav="check"]'), h = app.querySelector('.chk .hint');
    if (b) b.hidden = !f; if (h) h.hidden = f;
  };
  const put = el => {
    const d = S.drafts[q.n] = S.drafts[q.n] || {}, k = el.dataset.k;
    (d[k] = d[k] || {})[el.dataset.f] = el.value;
    save(); upd();
  };
  app.querySelectorAll('input.nb').forEach(el => {
    el.addEventListener('input', () => {
      const c = cleanNum(el.value, el.dataset.f === 'm');
      if (c !== el.value) el.value = c;
      put(el);
    });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && numFilled(q)) { e.preventDefault(); checkNum(); } });
  });
  app.querySelectorAll('button.sgn').forEach(b => b.addEventListener('click', () => {
    const el = app.querySelector(`input.nb[data-k="${b.dataset.k}"][data-f="${b.dataset.f}"]`);
    el.value = el.value.startsWith('-') ? el.value.slice(1) : '-' + el.value;
    put(el); el.focus();
  }));
  upd();
}
function checkNum() {
  const q = S.quiz.questions[S.cur];
  if (q.type !== 'num' || S.answers[q.n] || !numFilled(q)) return;
  const d = S.drafts[q.n] || {}, a = { v: {}, ok: {} };
  for (const it of q.items) {
    const v = d[it.key] || {}, n = parseFloat(v.n);
    let ok;
    if (it.mode === 'int') ok = Number.isInteger(n) && n === it.value;
    else {
      const val = it.mode === 'sciboth' ? n * 10 ** parseInt(v.m, 10) : it.mode === 'sci' ? n * 10 ** it.exp : n;
      const eps = 1e-9 * Math.max(1, Math.abs(it.lo), Math.abs(it.hi));
      ok = val >= it.lo - eps && val <= it.hi + eps;
    }
    a.v[it.key] = { n: v.n, m: v.m }; a.ok[it.key] = !!ok;
  }
  S.answers[q.n] = a;
  delete S.skipped[q.n];
  save();
  renderQuiz(false);
  const nb = app.querySelector('.acts-row .btn.primary') || app.querySelector('.side.next:not(:disabled)');
  if (nb) nb.focus({ preventScroll: true });
  const fb = document.getElementById('fb');
  if (fb && fb.getBoundingClientRect().top > innerHeight) fb.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

/* ========== Bài đoạn văn: điền khuyết, tìm lỗi sai (xem assets/para.js) ========== */
window.TNPara.typeset = typeset;
function checkPara() {
  const q = S.quiz.questions[S.cur], d = S.drafts[q.n] || {};
  if (!isPara(q) || S.answers[q.n] || !window.TNPara.ready(q, d)) return;
  S.answers[q.n] = window.TNPara.grade(q, d);
  delete S.skipped[q.n];
  save();
  renderQuiz(false);
  const nb = app.querySelector('.acts-row .btn.primary') || app.querySelector('.side.next:not(:disabled)');
  if (nb) nb.focus({ preventScroll: true });
}

/* ========== Trang làm bài ========== */
function renderQuiz(scrollTop) {
  const qz = S.quiz, q = qz.questions[S.cur], c = counts(qz, S.answers, S.skipped);
  const ans = S.answers[q.n], answered = !!ans, isOk = ans === q.answer;
  const NUM = q.type === 'num', PARA = isPara(q), BAI = isBai(q);
  document.title = `${q.label || (PARA ? 'Bài ' + q.id : 'Câu ' + q.n)} · ${qz.title}`;

  let body;
  if (NUM) body = numBody(q, ans);
  else if (PARA) body = window.TNPara.body(q, ans, S.drafts[q.n] || {});
  else if (q.type === 'mc') {
    body = `<div class="opts" role="group" aria-label="Các phương án">` + q.options.map(o => {
      let cls = '', ic = '<span></span>';
      if (answered) {
        if (o.k === q.answer) { cls = 'right'; ic = ICON_OK; }
        else if (o.k === ans) { cls = 'wrong'; ic = ICON_BAD; }
        else cls = 'dim';
      }
      return `<button class="opt ${cls}" data-pick="${o.k}" ${answered ? 'disabled' : ''}><span class="k">${o.k}</span><span>${o.html}</span>${ic}</button>`;
    }).join('') + `</div>`;
  } else {
    body = `<div class="tf opts" role="group" aria-label="Chọn đáp án cho mệnh đề">` + (q.choices || TF_CHOICES).map(([k, t]) => {
      let cls = '', ic = '<span></span>';
      if (answered) {
        if (k === q.answer) { cls = 'right'; ic = ICON_OK; }
        else if (k === ans) { cls = 'wrong'; ic = ICON_BAD; }
        else cls = 'dim';
      }
      return `<button class="opt ${cls}" data-pick="${k}" ${answered ? 'disabled' : ''}><span>${t}</span>${ic}</button>`;
    }).join('') + `</div>`;
  }

  let fb = '';
  if (answered && NUM) {
    const ok = qOk(q, ans), all = q.items.length;
    fb = `<p class="verdict ${ok === all ? 'ok' : 'bad'}">${ok === all ? 'Chính xác cả ' + all + ' ý.' : `Đúng ${ok}/${all} ý.`}</p>`
      + (q.explain ? `<details class="exp" ${ok === all ? '' : 'open'}><summary><span>Lời giải</span></summary><div class="body">${q.explain}</div></details>` : '');
  } else if (answered && PARA) fb = window.TNPara.feedback(q, ans);
  else if (answered) {
    const label = q.type === 'mc' ? q.answer : ((q.choices || TF_CHOICES).find(c => c[0] === q.answer) || [, q.answer])[1];
    const verdict = isOk
      ? `<p class="verdict ok">Chính xác.</p>`
      : `<p class="verdict bad">Chưa đúng. Đáp án đúng là ${label}.</p>`;
    let inner;
    if (q.type === 'mc') {
      inner = `<ol class="why">` + q.options.map(o => o.k === q.answer
        ? `<li class="yes"><span class="k">${o.k}</span><div><span class="tag">Đúng.</span>${q.why}</div></li>`
        : `<li class="no"><span class="k">${o.k}</span><div><span class="tag">Sai.</span>${q.wrong[o.k] || ''}</div></li>`).join('') + `</ol>`;
    } else {
      inner = q.explain || '';
    }
    fb = verdict + `<details class="exp" ${isOk ? '' : 'open'}><summary><span>Giải thích</span>${q.module ? `<span class="mod">${esc(q.module)}</span>` : ''}</summary><div class="body">${q.idea ? `<p class="idea">Ý được kiểm tra: ${q.idea}.</p>` : ''}${inner}</div></details>`;
  }

  const firstTf = q.type === 'tf' && qz.questions.findIndex(x => x.type === 'tf') === S.cur;
  const last = qz.questions.length - 1, isLast = S.cur === last;
  const lastDone = !!S.answers[qz.questions[last].n];
  const acts = [];
  if (lastDone) acts.push(`<button class="btn primary" data-nav="finish">Hoàn thành</button>`);
  const side = `
    <button class="side prev" data-nav="prev" ${S.cur === 0 ? 'disabled' : ''} aria-label="${BAI ? 'Bài' : 'Câu'} trước"><span class="ar">←</span><span>${BAI ? 'Bài' : 'Câu'} trước</span></button>
    <button class="side next" data-nav="next" ${isLast ? 'disabled' : ''} aria-label="${BAI ? 'Bài' : 'Câu'} sau"><span class="ar">→</span><span>${BAI ? 'Bài' : 'Câu'} sau</span></button>`;

  const UN = { num: ' ý', gap: ' ô', fix: ' điểm' }[q.type] || '';
  const w = n => (n / c.items * 100).toFixed(3) + '%';
  app.innerHTML = `
  <div class="bar"><div class="wrap">
    <div class="row">
      <button class="btn ghost" data-nav="exit" aria-label="Thoát về Preface">× Thoát</button>
      <div class="ttl">${esc(qz.title)}</div>
      <div class="pos">${BAI ? `Bài ${esc(q.id)} · ${S.cur + 1}/${c.total}` : `Câu ${q.n}/${c.total}`}</div>
    </div>
    <div class="stats" aria-label="Thống kê">
      <span>Tổng <b>${c.total}</b>${BAI ? ' bài' : ''}</span><span>Đã làm <b>${c.done}</b></span><span>Chưa làm <b>${c.left}</b></span>
      <span class="sk">Bỏ qua <b>${c.skip}</b></span><span class="ok">${q.type === 'fix' ? 'Đạt' : 'Đúng'} <b>${c.ok}</b>${UN}</span><span class="bad">${q.type === 'fix' ? 'Mất' : 'Sai'} <b>${c.bad}</b>${UN}</span>
    </div>
    <div class="track" aria-hidden="true"><i class="g" style="width:${w(c.ok)}"></i><i class="r" style="width:${w(c.bad)}"></i></div>
  </div></div>
  ${side}
  <div class="wrap quizpage">
    <article class="q">
      ${NUM && qz.convention ? `<details class="rules conv2" ${S.cur === 0 ? 'open' : ''}><summary>Quy ước, hằng số và cách nhập đáp số</summary><p>${qz.convention}</p></details>`
        : S.cur === 0 && qz.convention ? `<p class="conv">${PARA ? 'Cách làm' : 'Quy ước'}: ${qz.convention}</p>` : ''}
      <div class="lab">${q.part ? `Phần ${q.part} · ` : ''}${esc(q.section)}${q.type === 'tf' ? ((q.choices || []).length > 2 ? ' · Xét Đúng, Sai hoặc Không xác định' : ' · Xét Đúng hoặc Sai') : ''}${!answered && S.skipped[q.n] ? ' <span class="sknote">· Đã bỏ qua</span>' : ''}</div>
      ${q.type === 'tf' && qz.tfRules ? `<details class="rules" ${firstTf ? 'open' : ''}><summary>Quy ước chọn Đúng / Sai / Không xác định</summary>${qz.tfRules}</details>` : ''}
      ${BAI ? '' : `<p class="stem"><b>Câu ${q.n}.</b>${q.stem}</p>`}
      ${NUM ? '' : (q.figs || []).map(f => `<figure class="nfig"><img src="${esc(f.src)}" alt="${esc(f.alt || f.caption.replace(/<[^>]+>/g, ''))}">${f.caption ? `<figcaption>${f.caption}</figcaption>` : ''}</figure>`).join('')}
      ${q.claim ? `<p class="stem">${q.claim}</p>` : ''}
      ${body}
      <div id="fb">${fb}</div>
    </article>
    <div class="acts-row">${acts.join('')}</div>
    <p class="keys">${PARA ? '← → để chuyển bài (khi không ở trong ô nhập)' : NUM ? 'Enter để kiểm tra khi đã điền đủ · ← → để chuyển bài (khi không ở trong ô nhập)' : `Phím tắt: ${q.type === 'mc' ? 'A, B, C, D' : 'Đ (phím D), S' + ((q.choices || []).length > 2 ? ', KXĐ (phím K)' : '')} để chọn · ← → để chuyển câu`}</p>
  </div>`;
  typeset(app); markWide(app);
  app.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => pick(b.dataset.pick)));
  app.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => nav(b.dataset.nav)));
  if (NUM && !answered) bindNum(q);
  if (PARA && !answered) window.TNPara.bind(app, q, S.drafts[q.n] = S.drafts[q.n] || {}, save);
  if (scrollTop) window.scrollTo(0, 0);
}
function pick(k) {
  const q = S.quiz.questions[S.cur];
  if (S.answers[q.n] || S.finished) return;
  S.answers[q.n] = k;
  delete S.skipped[q.n];
  save();
  renderQuiz(false);
  const nb = app.querySelector('.acts-row .btn.primary') || app.querySelector('.side.next:not(:disabled)');
  if (nb) nb.focus({ preventScroll: true });
  const fb = document.getElementById('fb');
  if (fb && fb.getBoundingClientRect().bottom > innerHeight) fb.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function nav(a) {
  const qs = S.quiz.questions, q = qs[S.cur], isLast = S.cur === qs.length - 1;
  if (a === 'exit') { save(); return go('preface'); }
  if (a === 'finish') return askFinish();
  if (a === 'check') return isPara(q) ? checkPara() : checkNum();
  if (a === 'prev' && S.cur > 0) S.cur--;
  else if ((a === 'next' || a === 'skip') && !isLast) {
    // rời một câu chưa trả lời để đi tiếp = ghi nhận là đã bỏ qua
    if (!S.answers[q.n]) S.skipped[q.n] = true;
    S.cur++;
  } else return;
  save();
  renderQuiz(true);
}
function finishNow() {
  finalize();
  go('result-' + S.quiz.id);
}
function askFinish() {
  const left = unanswered();
  if (!left.length) return finishNow();
  const W = isBai(S.quiz) ? 'bài' : 'câu';
  const lab = n => { const q = S.quiz.questions.find(x => x.n === n); return q && q.id ? q.id : n; };
  const shown = left.map(lab);
  showModal(`
    <button class="x" data-act="close" aria-label="Đóng">×</button>
    <h3 id="dlg-t">Còn ${left.length} ${W} chưa làm</h3>
    <p>Bạn đã bỏ qua các ${W}: <b>${shown.length > 15 ? shown.slice(0, 15).join(', ') + '…' : shown.join(', ')}</b>${shown.length > 15 ? ` (và ${shown.length - 15} ${W} khác)` : ''}. Bạn có muốn bỏ qua các ${W} này và hoàn thành bài không? Các ${W} bỏ qua được tính là không đúng.</p>
    <div class="acts">
      <button class="btn" data-act="done">Có, hoàn thành bài</button>
      <button class="btn primary" data-act="back">Không, cho tôi làm lại ${W} ${shown[0]}</button>
    </div>`, act => {
    closeModal();
    if (act === 'done') finishNow();
    else if (act === 'back') {
      S.cur = S.quiz.questions.findIndex(q => q.n === left[0]);
      save();
      renderQuiz(true);
    }
  }, '[data-act="back"]');
}
document.addEventListener('keydown', e => {
  if (!S || S.finished || modalRoot.firstElementChild || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!/^#quiz-/.test(location.hash)) return;
  if (e.target.closest && e.target.closest('input,textarea,summary')) return;
  const q = S.quiz.questions[S.cur], k = e.key.toLowerCase();
  if (q.type === 'mc' && 'abcd'.includes(k) && k.length === 1) pick(k.toUpperCase());
  else if (q.type === 'tf' && (k === 'd' || k === 'đ')) pick('D');
  else if (q.type === 'tf' && k === 's') pick('S');
  else if (q.type === 'tf' && k === 'k' && (q.choices || []).length > 2) pick('K');
  else if (e.key === 'ArrowLeft') nav('prev');
  else if (e.key === 'ArrowRight') nav('next');
  else return;
  e.preventDefault();
});

/* ========== Trang kết quả và cột mốc ========== */
function renderResult(qz) {
  document.title = 'Kết quả · ' + qz.title;
  const h = history(qz.id).slice().reverse(); // mới nhất ở trên cùng
  const prog = store.get(kProg(qz.id));
  if (!h.length) {
    app.innerHTML = `<div class="wrap"><section class="res"><h1>Chưa có cột mốc</h1><p class="when">Hoàn thành bộ đề để lưu kết quả đầu tiên.</p>
      <div class="acts"><button class="btn" data-a="home">Về Preface</button><button class="btn primary" data-a="again">Làm bài</button></div></section></div>`;
  } else {
    const L = h[0];
    const row = (name, [ok, n]) => `<div class="row"><span>${name}</span><span class="meter"><i style="width:${pct(ok, n)}%"></i></span><span class="v">${ok}/${n}</span></div>`;
    const U = L.unit || 'câu', score = m => m.unit === 'điểm' ? 'điểm' : `${m.unit || 'câu'} đúng`;
    const list = h.map((m, i) => `
      <div class="ms ${i === 0 ? 'new' : ''}">
        <div class="mini">${ringSVG(m.pct, 26, 6)}<span>${Math.round(m.pct)}%</span></div>
        <div>
          <div class="h">Lần ${h.length - i} · ${m.correct}/${m.total} ${score(m)}</div>
          <div class="d">${fmtDate(m.at)} · ${m.unit === 'điểm' ? `Mất ${m.wrong + (m.skipped || 0)} điểm` : `Sai ${m.wrong} · Bỏ qua ${m.skipped || 0}`} · ${fmtDur(m.elapsed)}</div>
          <div class="d">${[...(m.rows || []).map(([b, ok, n]) => `${b} ${ok}/${n}`), ...Object.entries(m.parts).map(([p, v]) => `Phần ${p} ${v[0]}/${v[1]}`), ...Object.entries(m.chapters).map(([ch, v]) => `Ch. ${ch} ${v[0]}/${v[1]}`)].join(' · ')}</div>
        </div>
        ${i === 0 ? '<span class="badge">Mới nhất</span>' : ICON_LOCK}
      </div>`).join('');
    app.innerHTML = `<div class="wrap">
      <section class="res">
        <h1>Kết quả</h1>
        <p class="when">${esc(qz.title)} · lần ${h.length} · ${fmtDate(L.at)}</p>
        <div class="ring" role="img" aria-label="Đúng ${fmtPct(L.pct)}">
          ${ringSVG(0, 96, 14)}
          <div class="in"><div class="pct">${fmtPct(L.pct)}</div><div class="sub">${L.correct}/${L.total} ${score(L)}</div></div>
        </div>
        <p class="muted" style="margin:0">${U === 'điểm' ? `Mất ${L.wrong + (L.skipped || 0)} điểm` : `Sai ${L.wrong} ${U} · bỏ qua ${L.skipped || 0} ${U}`} · thời gian làm ${fmtDur(L.elapsed)}</p>
        <div class="brk">
          ${(L.rows || []).map(([b, ok, n]) => row('Bài ' + b, [ok, n])).join('')}${Object.entries(L.parts).map(([p, v]) => row('Phần ' + p, v)).join('')}${Object.entries(L.chapters).map(([ch, v]) => row('Chương ' + ch, v)).join('')}
        </div>
        <div class="acts">
          <button class="btn" data-a="home">Về Preface</button>
          <button class="btn primary" data-a="again">${prog ? 'Tiếp tục bài đang làm' : 'Làm lại'}</button>
        </div>
      </section>
      <section class="hist" aria-labelledby="hist-t">
        <h2 id="hist-t">Các cột mốc</h2>
        <p class="note">Mỗi lần hoàn thành được lưu thành một cột mốc cố định, không chỉnh sửa hay xoá được. Mới nhất ở trên cùng.</p>
        ${list}
      </section>
    </div>`;
    // vẽ vòng tròn từ 0 lên kết quả
    const fg = app.querySelector('.ring .fg');
    const target = fg.dataset.c * (1 - L.pct / 100);
    requestAnimationFrame(() => requestAnimationFrame(() => { fg.style.strokeDashoffset = target; }));
  }
  app.querySelector('[data-a="home"]').addEventListener('click', () => go('preface'));
  app.querySelector('[data-a="again"]').addEventListener('click', () => {
    S = null;
    if (store.get(kProg(qz.id))) loadSession(qz); else newSession(qz);
    go('quiz-' + qz.id);
  });
  window.scrollTo(0, 0);
}

/* ========== Tải bộ đề từ file markdown (danh sách ở data/quizzes.js) ========== */
app.innerHTML = '<div class="wrap"><p class="front muted">Đang tải bộ đề…</p></div>';
// một số máy chủ (bản artifact) không phục vụ đuôi .tex: khi đó đọc bản sao .tex.txt
const getText = u => fetch(u).then(r => {
  if (r.ok) return r.text();
  if (/\.tex$/.test(u)) return getText(u + '.txt');
  throw new Error(r.status + ' ' + u);
});
Promise.all((window.TN_SOURCES || []).map(s =>
  (s.type === 'num'
    ? Promise.all([getText(s.de), getText(s.dapso), getText(s.loigiai)]).then(([de, ds, lg]) => window.TNParseNum(s, de, ds, lg))
    : s.type === 'gap' || s.type === 'fix'
    ? Promise.all([getText(s.de), getText(s.da), s.them ? getText(s.them) : '']).then(([de, da, t]) => window.TNParsePara(s, de, da, t))
    : Promise.all([getText(s.de), Promise.all([].concat(s.da).map(getText)).then(p => p.join(''))]).then(([de, da]) => (s.type === 'tex' ? window.TNParseTex : window.TNParse)(s, de, da)))
    .catch(e => { console.error(e); LOAD_ERR.push(s.de.split('/').pop()); return null; })
)).then(list => { QUIZZES = list.filter(Boolean); READY = true; route(); });
}
