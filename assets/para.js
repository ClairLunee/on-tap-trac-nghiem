// Hai dạng bài theo đoạn văn, đọc từ cùng một file đề markdown:
//   type 'gap'  điền khuyết: mục "## A1. ...", ô trống viết là **(1)** ………
//   type 'fix'  tìm và sửa lỗi sai: mục "## B1. ...", từ cần xét viết là **(1) [vạch]**
// Đáp án: bảng | Ô | Đáp án chấp nhận | Hay điền nhầm | Giải thich |  hoặc
//         bảng | Từ | Trong bài | Kết luận | Sửa thành | Lý do |
// File "thêm đáp án" (không bắt buộc): "- A1.8: cách viết khác; cách viết khác nữa".
{
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- Ký hiệu toán viết bằng Unicode -> LaTeX ---------- */
const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁺': '+', '⁻': '-' };
const SUB = { '₀': 0, '₁': 1, '₂': 2 };
const SYM = { 'λ': '\\lambda ', 'ν': '\\nu ', 'ψ': '\\psi ', 'π': '\\pi ', 'θ': '\\theta ', 'φ': '\\varphi ', 'Δ': '\\Delta ', 'Φ': '\\Phi ', 'ℓ': '\\ell ', 'ε': '\\varepsilon ', '½': '\\tfrac12 ', '×': '\\times ', '·': '\\cdot ', '−': '-', '±': '\\pm ', '≥': '\\ge ' };
const supers = s => s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, x => '^{' + [...x].map(c => SUP[c]).join('') + '}').replace(/[₀₁₂]+/g, x => '_{' + [...x].map(c => SUB[c]).join('') + '}');
function tex(s) {
  s = s.replace(/d_z²/g, 'd_{z^2}').replace(/mℓ/g, 'm_ℓ').replace(/Z_eff/g, 'Z_{\\mathrm{eff}}').replace(/R_H/g, 'R_{\\mathrm{H}}')
    .replace(/He⁺/g, '\\mathrm{He^+}').replace(/Ag₂S/g, '\\mathrm{Ag_2S}').replace(/J·s/g, '\\mathrm{J{\\cdot}s}').replace(/(\d),(\d)/g, '$1{,}$2');
  return supers(s).replace(/[λνψπθφΔΦℓε½×·−±≥]/g, c => SYM[c]);
}
const SPECIAL = /[λνψπθφΔΦℓε⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂½_±]|^[+−]\d|^[1-7][spdf]$/;
const isOp = t => /^[=<>≥−×+]$/.test(t);
const isAtom = t => /^[(+−]?[A-Za-z0-9λνψπθφΔΦℓε⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂½_±·\/(),−+]{1,12}$/.test(t);
const span = s => `<span class="m">${esc(tex(s))}</span>`;
function math(text) {
  const w = text.split(/(\s+)/);          // chẵn: từ, lẻ: khoảng trắng
  let out = '';
  for (let i = 0; i < w.length; i++) {
    if (i % 2 || !w[i]) { out += w[i]; continue; }
    const m = /^([“"]*)(.*?)([.,;:!?”"]*)$/.exec(w[i]);
    let core = m[2], tail = m[3], j = i;
    if (isAtom(core) && !tail) {
      while (j + 2 < w.length && isOp(w[j + 2])) {
        const n = j + 4 < w.length ? /^(.*?)([.,;:!?”"]*)$/.exec(w[j + 4]) : null;
        if (n && n[1] && isAtom(n[1])) { core += ' ' + w[j + 2] + ' ' + n[1]; j += 4; tail = n[2]; if (tail) break; }
        else { core += ' ' + w[j + 2]; j += 2; break; }
      }
    }
    if (j === i && !SPECIAL.test(core.replace(/^\(|\)$/g, '')) && !/^\(?[nhZr]\)?$/.test(core) && !/^[+−]$/.test(core)) { out += esc(w[i]); continue; }
    // ngoặc không cân thì để ở ngoài công thức
    let pre = '', suf = '';
    const cnt = c => core.split(c).length - 1;
    while (cnt('(') > cnt(')') && core[0] === '(') { pre += '('; core = core.slice(1); }
    while (cnt(')') > cnt('(') && core.endsWith(')')) { suf = ')' + suf; core = core.slice(0, -1); }
    out += esc(m[1]) + pre + span(core) + suf + esc(tail);
    i = j;
  }
  return out;
}
function rich(t) {
  return t.split(/(\*\*.+?\*\*|\*[^*]+\*|https?:\/\/[^\s)]+)/g).map(p =>
    /^\*\*.+\*\*$/.test(p) ? `<strong>${rich(p.slice(2, -2))}</strong>`
      : /^\*.+\*$/.test(p) ? `<em>${rich(p.slice(1, -1))}</em>`
        : /^https?:/.test(p) ? `<a href="${esc(p)}" target="_blank" rel="noopener">${esc(p.replace(/^https?:\/\/(www\.)?/, '').split('/')[0])}</a>` : math(p)).join('');
}

/* ---------- So đáp án ----------
   Không phân biệt hoa thường; coi như nhau: hóa/hoá, lý/lí, các dấu trừ, chỉ số trên dưới. Dấu thanh, chính tả và dấu cách giữa các chữ phải đúng. */
const TONE = { 'à': 'ò', 'á': 'ó', 'ả': 'ỏ', 'ã': 'õ', 'ạ': 'ọ', 'è': 'ò', 'é': 'ó', 'ẻ': 'ỏ', 'ẽ': 'õ', 'ẹ': 'ọ', 'ỳ': 'ù', 'ý': 'ú', 'ỷ': 'ủ', 'ỹ': 'ũ', 'ỵ': 'ụ' };
const BASE = { 'à': 'a', 'á': 'a', 'ả': 'a', 'ã': 'a', 'ạ': 'a', 'è': 'e', 'é': 'e', 'ẻ': 'e', 'ẽ': 'e', 'ẹ': 'e', 'ỳ': 'y', 'ý': 'y', 'ỷ': 'y', 'ỹ': 'y', 'ỵ': 'y' };
const Y2I = { 'y': 'i', 'ý': 'í', 'ỳ': 'ì', 'ỷ': 'ỉ', 'ỹ': 'ĩ', 'ỵ': 'ị' };
function norm(s) {
  return s.normalize('NFC').trim().toLowerCase()
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, c => SUP[c]).replace(/[₀₁₂]/g, c => SUB[c])
    .replace(/½/g, '1/2').replace(/[−–—‑]/g, '-').replace(/[‘’]/g, "'").replace(/ℓ/g, 'l').replace(/[\^_]/g, '')
    .replace(/ ?([-+\/=]) ?/g, '$1')
    .split(/([^\p{L}]+)/u).map(w => w
      .replace(/^(.*)o([àáảãạèéẻẽẹ])$/, (_, a, v) => a + TONE[v] + BASE[v])
      .replace(/^(.*[^q]|)u([ỳýỷỹỵ])$/, (_, a, v) => a + TONE[v] + 'y')
      .replace(/^([hklmst]|qu)([yýỳỷỹỵ])$/, (_, a, v) => a + Y2I[v])).join('');
}
const accepts = (it, v) => it.accept.some(a => norm(a) === norm(v));
const spaceOnly = (it, v) => !accepts(it, v) && it.accept.some(a => norm(a).replace(/\s/g, '') === norm(v).replace(/\s/g, ''));
const SPACE = 'Đúng chữ nhưng sai dấu cách.';

/* ---------- Đọc file ---------- */
const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
const plain = s => s.replace(/\*/g, '').trim();
function sections(text, letter) {
  const out = {}, re = new RegExp('^## (' + letter + '\\d+)\\. (.+?)(?: \\((mục .+?)\\))?\\s*$', 'gm');
  let m; const marks = [];
  while ((m = re.exec(text))) marks.push([m, re.lastIndex]);
  marks.forEach(([h, end]) => {
    const rest = text.slice(end), stop = /^(#{1,2} |---\s*$)/m.exec(rest);
    out[h[1]] = { id: h[1], title: h[2], muc: h[3] || '', lines: (stop ? rest.slice(0, stop.index) : rest).split('\n').map(l => l.trim()) };
  });
  return out;
}
const tableRows = lines => lines.filter(l => /^\|\s*\d+\s*\|/.test(l)).map(cells);
const list = c => c.replace(/;\s*(.+?)\s+cũng được chấp nhận/, ', $1').split(/,\s+/).map(plain).filter(Boolean);

window.TNParsePara = function (src, deText, daText, themText) {
  const gap = src.type === 'gap', L = gap ? 'A' : 'B';
  const de = sections(deText.replace(/\r/g, ''), L), da = sections(daText.replace(/\r/g, ''), L), more = {};
  (themText || '').split('\n').forEach(l => { const m = /^- ([AB]\d+\.\d+):\s*(.+)$/.exec(l.trim()); if (m) more[m[1]] = m[2].split(/;\s*/).map(x => x.trim()).filter(Boolean); });
  const questions = Object.values(de).map((s, i) => {
    const q = { n: i + 1, id: s.id, type: src.type, section: s.muc.replace(/^m/, 'M'), title: s.title, paras: [], items: [], theme: '' };
    const by = {};
    for (const l of s.lines) {
      if (!l || l[0] === '|') continue;
      const th = /^\*(Chủ đề cần soi:)\*\s*(.+)$/.exec(l);
      if (th) { q.theme = th[2]; continue; }
      const re = gap ? /\*\*\((\d+)\)\*\*\s*…+(\.?)/g : /\*\*\((\d+)\) \[(.+?)\]\*\*/g, bits = [];
      let k = 0, m;
      while ((m = re.exec(l))) {
        if (m.index > k) bits.push(l.slice(k, m.index));
        const it = { k: +m[1], word: gap ? '' : m[2], dot: gap ? m[2] : '' };
        q.items.push(it); by[it.k] = it; bits.push(it); k = re.lastIndex;
      }
      if (k < l.length) bits.push(l.slice(k));
      q.paras.push(bits);
    }
    if (gap) tableRows(s.lines).forEach(c => { if (by[+c[0]]) by[+c[0]].hint = c[1]; });
    const a = da[s.id], full = [];
    if (a) {
      let sec = '';
      for (const l of a.lines) {
        if (/^\*\*Đoạn (hoàn chỉnh|đã sửa)\*\*/.test(l)) { sec = 'full'; continue; }
        let m;
        if ((m = /^\*\*Nắm lại\.\*\*\s*(.+)$/.exec(l))) { q.keep = m[1]; sec = ''; continue; }
        if ((m = /^\*Đối chiếu:\*\s*(.+)$/.exec(l))) { q.ref = m[1]; sec = ''; continue; }
        if (sec === 'full' && l) full.push(l);
      }
      q.full = full;
      tableRows(a.lines).forEach(c => {
        const it = by[+c[0]];
        if (!it) return;
        const fixCell = gap ? c[1] : c[3];
        it.bad = gap ? false : plain(c[2]) === 'S';
        it.why = gap ? c[3] : c[4];
        if (gap) it.mix = c[2];
        if (fixCell) { it.listed = list(fixCell); it.answer = it.listed[0]; it.accept = it.listed.concat(more[s.id + '.' + it.k] || []); }
        it.graded = true;
      });
    }
    q.points = gap ? q.items.length : 2 * q.items.filter(x => x.bad).length;
    return q;
  });
  const miss = questions.flatMap(q => q.items.filter(x => !x.graded || ((gap || x.bad) && !x.accept)).map(x => q.id + '.' + x.k));
  if (miss.length) console.warn(src.de + ': thiếu đáp án cho ' + miss.join(', '));
  return { id: src.id, type: src.type, course: src.course, title: src.title, meta: src.meta || '', questions,
    convention: gap
      ? 'Bấm vào ô đánh số để mở hộp trả lời, bấm lại chính ô đó để đóng hộp. Viết hoa hay viết thường đều được, nhưng phải đúng chính tả và dấu cách. Có thể trả lời bằng tiếng Việt, tiếng Anh hoặc ký hiệu.'
      : 'Từ nào sai thì bấm vào để chuyển sang màu đỏ, rồi viết từ thay thế ở ô bên dưới. Bấm lại để bỏ chọn. Số lỗi không được báo trước. Tìm ra một lỗi được 1 điểm, sửa đúng được thêm 1 điểm, đánh dấu nhầm một từ đúng bị trừ 1 điểm (thấp nhất là 0).' };
};

/* ---------- Chấm điểm ---------- */
const filled = v => !!(v && v.trim());
function ready(q, d) {
  return q.type === 'gap' ? q.items.every(it => filled((d.v || {})[it.k]))
    : q.items.some(it => (d.m || {})[it.k] && filled((d.v || {})[it.k]));
}
function grade(q, d) {
  const a = { v: {}, ok: {} };
  if (q.type === 'gap') {
    q.items.forEach(it => { a.v[it.k] = d.v[it.k].trim(); a.ok[it.k] = accepts(it, d.v[it.k]); });
    a.pts = q.items.filter(it => a.ok[it.k]).length;
    return a;
  }
  a.m = {}; let p = 0;
  q.items.forEach(it => {
    if (!(d.m || {})[it.k]) return;
    a.m[it.k] = true; a.v[it.k] = ((d.v || {})[it.k] || '').trim();
    if (!it.bad) { p--; return; }
    p++;
    if (filled(a.v[it.k]) && accepts(it, a.v[it.k])) { a.ok[it.k] = true; p++; }
  });
  a.pts = Math.max(0, p);
  return a;
}

/* ---------- Hiển thị ---------- */
function chunk(q, it, d, a) {
  const no = `<span class="gn">(${it.k})</span>`;
  if (q.type === 'gap') {
    if (a) return a.ok[it.k] ? `<span class="gx ok">${no}<b>${esc(a.v[it.k])}</b></span>${it.dot}`
      : `<span class="gx no">${no}<s>${esc(a.v[it.k])}</s> <b>${rich(it.answer)}</b></span>${it.dot}`;
    const v = (d.v || {})[it.k];
    return `<span class="gk" role="button" tabindex="0" aria-expanded="false" data-k="${it.k}" aria-label="Ô ${it.k}">${no}<span class="gv">${filled(v) ? esc(v.trim()) : '…'}</span></span><span class="gd" ${filled(v) ? '' : 'hidden'}>${it.dot}</span>`;
  }
  if (a) {
    const m = a.m[it.k];
    if (!it.bad) return `<span class="fk ${m ? 'red' : ''}">${no}${rich(it.word)}${m ? ' <i class="mk">(từ này đúng)</i>' : ''}</span>`;
    return `<span class="fk ${a.ok[it.k] ? 'got' : 'red'}">${no}<s>${rich(it.word)}</s> <b>${rich(it.answer)}</b></span>`;
  }
  const on = (d.m || {})[it.k];
  return `<span class="fk ${on ? 'red' : ''}" role="button" tabindex="0" aria-pressed="${!!on}" data-k="${it.k}">${no}${rich(it.word)}</span>`;
}
function body(q, a, d) {
  const gap = q.type === 'gap';
  const paras = q.paras.map(b => '<p>' + b.map((x, i) => {
    if (typeof x !== 'string') {
      // khung chữ (tìm lỗi sai) và dấu câu liền sau luôn nằm cùng một dòng
      const p = gap || typeof b[i + 1] !== 'string' ? '' : /^[.,;:!?”)]*/.exec(b[i + 1])[0];
      return p ? `<span class="nw">${chunk(q, x, d, a)}${p}</span>` : chunk(q, x, d, a);
    }
    return rich(!gap && i && typeof b[i - 1] !== 'string' ? x.replace(/^[.,;:!?”)]+/, '') : x);
  }).join('') + '</p>').join('');
  return `<p class="stem"><b>Bài ${esc(q.id)}.</b>${rich(q.title)}</p>
    ${q.theme ? `<p class="theme">Chủ đề cần soi: ${rich(q.theme)}</p>` : ''}
    <div class="para ${q.type}">${paras}</div>
    ${a || !gap ? '' : `<details class="rules hints"><summary>Gợi ý cho từng ô</summary><ol>${q.items.map(it => `<li value="${it.k}">${rich(it.hint || '')}</li>`).join('')}</ol></details>`}
    ${a || gap ? '' : '<div class="fxs"></div>'}
    ${a ? '' : `<div class="chk"><button class="btn primary" data-nav="check" hidden>Kiểm tra</button><span class="hint"></span></div>`}`;
}
function feedback(q, a) {
  const gap = q.type === 'gap', all = a.pts === q.points;
  let v;
  if (gap) v = all ? 'Chính xác cả 10 ô.'.replace('10', q.items.length) : `Đúng ${a.pts}/${q.items.length} ô.`;
  else {
    const er = q.items.filter(x => x.bad), f = er.filter(x => a.m[x.k]).length, g = er.filter(x => a.ok[x.k]).length, w = q.items.filter(x => !x.bad && a.m[x.k]).length;
    v = `Đạt ${a.pts}/${q.points} điểm. Tìm ra ${f}/${er.length} lỗi, sửa đúng ${g} lỗi${w ? `, đánh dấu nhầm ${w} từ đúng` : ''}.`;
  }
  const li = q.items.map(it => {
    if (gap) {
      const ok = a.ok[it.k];
      return `<li class="${ok ? 'yes' : 'no'}"><span class="k">${it.k}</span><div><span class="tag">${ok ? 'Đúng.' : 'Chưa đúng.'}</span>${ok ? '' : `Bạn điền: <s>${esc(a.v[it.k])}</s>. ${spaceOnly(it, a.v[it.k]) ? SPACE + ' ' : ''}Đáp án: `}<strong>${rich(it.answer)}</strong>${it.listed.length > 1 ? ` <span class="alt">(cũng nhận: ${it.listed.slice(1).map(rich).join(', ')})</span>` : ''}<br>${rich(it.why)}${it.mix ? `<br><span class="alt">Hay điền nhầm: ${rich(it.mix)}.</span>` : ''}</div></li>`;
    }
    const m = a.m[it.k], ok = it.bad ? a.ok[it.k] : !m;
    const head = it.bad
      ? `<s>${rich(it.word)}</s> → <strong>${rich(it.answer)}</strong>${it.listed.length > 1 ? ` <span class="alt">(cũng nhận: ${it.listed.slice(1).map(rich).join(', ')})</span>` : ''}`
        + (ok ? '' : m ? `<br><span class="alt">Bạn đã tìm ra lỗi này, ${a.v[it.k] ? `nhưng sửa thành “${esc(a.v[it.k])}” là chưa đúng${spaceOnly(it, a.v[it.k]) ? ' (đúng chữ nhưng sai dấu cách)' : ''}` : 'nhưng chưa viết từ thay thế'}.</span>` : '<br><span class="alt">Bạn chưa tìm ra lỗi này.</span>')
      : `<strong>${rich(it.word)}</strong> là từ đúng.${m ? ' <span class="alt">Bạn đã đánh dấu nhầm.</span>' : ''}`;
    return `<li class="${ok ? 'yes' : 'no'}"><span class="k">${it.k}</span><div><span class="tag">${it.bad ? 'Từ sai.' : 'Từ đúng.'}</span>${head}<br>${rich(it.why)}</div></li>`;
  }).join('');
  return `<p class="verdict ${all ? 'ok' : 'bad'}">${v}</p>
    <details class="exp" open><summary><span>Giải thích</span></summary><div class="body"><ol class="why">${li}</ol>
    ${q.keep ? `<p><b>Nắm lại.</b> ${rich(q.keep)}</p>` : ''}
    ${q.ref ? `<p class="alt">Đối chiếu: ${rich(q.ref)}</p>` : ''}</div></details>
    ${q.full && q.full.length ? `<details class="exp"><summary><span>${gap ? 'Đoạn hoàn chỉnh' : 'Đoạn đã sửa'}</span></summary><div class="body">${q.full.map(p => `<p>${rich(p)}</p>`).join('')}</div></details>` : ''}`;
}

/* ---------- Tương tác ---------- */
// Vùng nhập trong hộp nâu: rộng 110 đến 300 px, cao tối thiểu 1 dòng; đệm quanh vùng nhập 10 × 16 px (đặt trong CSS)
const MINW = 110, MAXW = 300, PADX = 16;
let relayout = null;
window.addEventListener('resize', () => relayout && relayout());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => relayout && relayout());

function onPress(el, fn) {
  el.addEventListener('click', fn);
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(); } });
}
function bindGap(root, q, d, changed) {
  const host = root.querySelector('.para'), boxes = new Map();
  const ruler = document.createElement('span');
  ruler.className = 'gruler'; host.append(ruler);
  d.v = d.v || {};
  const place = b => {
    const H = host.getBoundingClientRect(), rs = b.key.getClientRects(), r = rs[rs.length - 1], cw = host.clientWidth;
    const maxIn = Math.min(MAXW, cw - 2 * PADX), minIn = Math.min(MINW, maxIn);
    // giai đoạn 1 và 2: rộng theo chữ; giai đoạn 3: đủ rộng thì tự xuống dòng và cao dần
    ruler.textContent = b.ta.value;
    b.ta.style.width = Math.min(maxIn, Math.max(minIn, Math.ceil(ruler.getBoundingClientRect().width) + 3)) + 'px';
    b.ta.style.height = '0px'; b.ta.style.height = b.ta.scrollHeight + 'px';
    const W = b.box.offsetWidth, ax = (r.left + r.right) / 2 - H.left;
    // cạnh trái đứng yên; chỉ lùi sang trái khi cạnh phải sắp vượt bề rộng đoạn văn
    const left = Math.max(0, Math.min(ax - (minIn + 2 * PADX) / 2, cw - W));
    b.box.style.left = left + 'px';
    b.box.style.top = r.bottom - H.top + 11 + 'px';
    b.box.style.setProperty('--tri', Math.min(W - 19, Math.max(19, ax - left)) + 'px');
  };
  const placeAll = () => boxes.forEach(place);
  relayout = () => { if (host.isConnected) placeAll(); else relayout = null; };
  const show = (key, k) => {
    const v = d.v[k], f = filled(v);
    key.querySelector('.gv').textContent = f ? v.trim() : '…';
    key.nextElementSibling.hidden = !f;
  };
  host.querySelectorAll('.gk').forEach(key => {
    const k = key.dataset.k;
    onPress(key, () => {
      const old = boxes.get(k);
      if (old) { old.box.remove(); boxes.delete(k); key.setAttribute('aria-expanded', 'false'); show(key, k); placeAll(); return; }
      const box = document.createElement('div');
      box.className = 'gbox';
      box.innerHTML = `<textarea rows="1" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Trả lời ô ${k}"></textarea>`;
      const ta = box.firstChild, b = { box, ta, key };
      ta.value = d.v[k] || '';
      host.append(box); boxes.set(k, b); key.setAttribute('aria-expanded', 'true');
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) e.preventDefault(); });
      ta.addEventListener('input', () => {
        if (/[\r\n]/.test(ta.value)) ta.value = ta.value.replace(/\s*[\r\n]+\s*/g, ' ');
        d.v[k] = ta.value; place(b); changed();
      });
      // hộp đang nhập nằm trên các hộp khác còn mở
      ta.addEventListener('focus', () => boxes.forEach(x => x.box.classList.toggle('front', x === b)));
      place(b); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
    });
  });
}
function bindFix(root, q, d, changed) {
  const host = root.querySelector('.fxs');
  d.m = d.m || {}; d.v = d.v || {};
  const row = it => {
    const el = document.createElement('label');
    el.className = 'fxr'; el.dataset.k = it.k;
    el.innerHTML = `<span class="fxk">(${it.k}) ${rich(it.word)}</span><input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Sửa thành…" aria-label="Sửa từ số ${it.k}">`;
    const inp = el.lastElementChild;
    inp.value = d.v[it.k] || '';
    inp.addEventListener('input', () => { d.v[it.k] = inp.value; changed(); });
    // chèn đúng thứ tự số
    host.insertBefore(el, [...host.children].find(x => +x.dataset.k > it.k) || null);
    return inp;
  };
  q.items.forEach(it => {
    if (d.m[it.k]) row(it);
    const key = root.querySelector(`.para .fk[data-k="${it.k}"]`);
    onPress(key, () => {
      const on = !d.m[it.k];
      if (on) d.m[it.k] = true; else delete d.m[it.k];
      key.classList.toggle('red', on); key.setAttribute('aria-pressed', on);
      if (on) {
        const inp = row(it); window.TNPara.typeset(host);
        if (matchMedia('(hover:hover)').matches) inp.focus({ preventScroll: true });
      } else host.querySelector(`[data-k="${it.k}"]`).remove();
      changed();
    });
  });
}
function bind(root, q, d, onChange) {
  const btn = root.querySelector('[data-nav="check"]'), hint = root.querySelector('.chk .hint');
  const upd = () => {
    const ok = ready(q, d), left = q.items.filter(it => !filled((d.v || {})[it.k])).length;
    btn.hidden = !ok; hint.hidden = ok;
    hint.textContent = q.type === 'gap' ? `Còn ${left} ô chưa điền.` : 'Chọn ít nhất một từ sai và viết từ thay thế để hiện nút Kiểm tra.';
  };
  const changed = () => { onChange(); upd(); };
  (q.type === 'gap' ? bindGap : bindFix)(root, q, d, changed);
  upd();
}
window.TNPara = { body, feedback, bind, ready, grade, norm, rich, typeset: () => {} };
}
