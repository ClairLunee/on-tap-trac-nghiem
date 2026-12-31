// Trắc nghiệm soạn bằng LaTeX (type: 'tex'): đọc file đề .tex và file đáp án .tex.
//   Phần I:  \cau{số}{câu dẫn} + \mot | \hai | \bon {A}{B}{C}{D}
//   Phần II: \md{số}{tình huống}{mệnh đề}, chọn Đúng / Sai / Không xác định
//   Đáp án:  \dan{số}{A..D}, hoặc \textbf{Câu 61. Đúng | Sai | Không xác định}
//   Hình:    \captionof{figure}{chú thích}\label{h:9} -> file h9.svg trong thư mục src.hinh
//            (biên dịch sẵn từ chính mã TikZ trong đề)
// Dạng thứ hai (bộ Hóa đại cương), nhận ra nhờ lệnh \dapan trong file đáp án: xem parseHoa bên dưới.
{
const { inline, group, skipWs, stripComments } = window.TNTex;
const TF3 = [['D', 'Đúng'], ['S', 'Sai'], ['K', 'Không xác định']];
const TF_ANS = { 'Đúng': 'D', 'Sai': 'S', 'Không xác định': 'K' };
const paras = t => t.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
const upper = s => s.charAt(0).toUpperCase() + s.slice(1);
const body = t => { t = stripComments(t.replace(/\r/g, '')); const a = t.indexOf('\\begin{document}'), b = t.indexOf('\\end{document}'); return t.slice(a + 16, b < 0 ? undefined : b); };
// đọc n nhóm {...} liên tiếp từ vị trí i
function args(s, i, n) {
  const out = [];
  for (; n > 0; n--) { i = skipWs(s, i); const [g, j] = group(s, i); out.push(g); i = j; }
  return [out, i];
}

/* ---- Dạng thứ hai ----
   Đề:      \muc{8-1}{tên mục}, \cau{số}{câu dẫn \hinh{...} \phuongan{A}{B}{C}{D}}
            hoặc \cau{số}{dữ kiện \hinh{...} \par\textit{Mệnh đề:} ... \dsk}
   Đáp án:  \dapan{số}{A..D | Đúng | Sai | Không xác định}{ý kiểm tra} ... \nguon{...}
   Hình:    \hinh ở câu n -> h<n>.svg, ở lời giải câu n -> h<n>-da.svg; ô orbital \oo \ou \oud \ouu -> <tên>.svg */
const O_BOX = { oo: ['\uE000', 'ô trống'], ou: ['\uE001', '↑'], oud: ['\uE002', '↑↓'], ouu: ['\uE003', '↑↑'] };
function parseHoa(src, deText, daText) {
  // trong công thức, dấu phẩy giữa hai chữ số là dấu liệt kê (số thập phân viết bằng \num)
  const prep = t => t.replace(/\$[^$]*\$/g, f => f.replace(/(\d),(?=\d)/g, '$1, '))
    .replace(/\\num\{([^}]*)\}/g, (_, x) => x.replace('.', ','))
    .replace(/\\gd\{((?:\\o[oud]+)+)\}\{((?:\\o[oud]+)+)\}/g, '$$2s$$ $1 \uE004$$2p$$ $2')
    .replace(/\\(oud|ouu|ou|oo)(?![A-Za-z])/g, (_, k) => O_BOX[k][0]);
  const txt = t => {
    let h = inline(t.replace(/\\par\b/g, ' ')).replace(/\uE004/g, '<span class="osp"></span>');
    for (const k in O_BOX) h = h.replaceAll(O_BOX[k][0], `<img class="obox" src="${src.hinh + k}.svg" alt="${O_BOX[k][1]}">`);
    return h;
  };
  // tách các \hinh{...} ra khỏi đoạn văn; chữ nằm sau tikzpicture là chú thích
  const takeFigs = (t, name, alt) => {
    const figs = [];
    for (let j; (j = t.indexOf('\\hinh{')) >= 0;) {
      const [g, e] = group(t, j + 5), end = g.lastIndexOf('\\end{tikzpicture}');
      figs.push({ src: src.hinh + name + '.svg', alt, caption: txt(g.slice(end + 17)) });
      t = t.slice(0, j) + ' ' + t.slice(e);
    }
    return [t, figs];
  };
  const de = prep(body(deText)), da = prep(body(daText));
  const qs = []; let part = '1', muc = '', ten = '', m;
  const re = /\\(phan|muc|cau)(?=\{)/g;
  while ((m = re.exec(de))) {
    const [a, end] = args(de, re.lastIndex, m[1] === 'phan' ? 1 : 2);
    re.lastIndex = end;
    if (m[1] === 'phan') { part = (/^Phần (\d)/.exec(a[0]) || [, part])[1]; continue; }
    if (m[1] === 'muc') { [muc, ten] = a; continue; }
    let [t, figs] = takeFigs(a[1], 'h' + a[0], 'Hình vẽ của câu ' + a[0]);
    const q = { n: +a[0], part, chapter: +muc.split('-')[0], section: `Mục ${muc}. ${ten}`, figs, options: [] };
    const k = t.indexOf('\\phuongan');
    if (k >= 0) {
      q.type = 'mc'; q.stem = txt(t.slice(0, k));
      q.options = args(t, k + 9, 4)[0].map((x, i) => ({ k: 'ABCD'[i], html: txt(x) }));
    } else {
      const [d, md] = t.replace(/\\dsk\b/, '').split('\\textit{Mệnh đề:}');
      q.type = 'tf'; q.choices = TF3; q.stem = txt(d); q.claim = `<em>Mệnh đề:</em> ${txt(md)}`;
    }
    qs.push(q);
  }
  // ---- đáp án ----
  const byN = Object.fromEntries(qs.map(q => [q.n, q])), marks = [];
  const ra = /\\(dapan|muc|phan)(?=\{)/g;
  while ((m = ra.exec(da))) {
    const [a, end] = args(da, ra.lastIndex, { dapan: 3, muc: 2, phan: 1 }[m[1]]);
    marks.push({ at: m.index, end, a: m[1] === 'dapan' ? a : null }); ra.lastIndex = end;
  }
  const figHtml = f => `<figure class="nfig"><img src="${f.src}" alt="${f.alt}">${f.caption ? `<figcaption>${f.caption}</figcaption>` : ''}</figure>`;
  marks.forEach((k, i) => {
    const q = k.a && byN[+k.a[0]];
    if (!q) return;
    let t = da.slice(k.end, i + 1 < marks.length ? marks[i + 1].at : undefined);
    q.answer = TF_ANS[k.a[1]] || k.a[1];
    q.idea = txt(k.a[2]);
    const j = t.indexOf('\\nguon{');
    if (j >= 0) { q.module = upper(txt(group(t, j + 6)[0])); t = t.slice(0, j); }
    let figs; [t, figs] = takeFigs(t, `h${q.n}-da`, 'Hình vẽ trong lời giải câu ' + q.n);
    q.wrong = {};
    t = t.replace(/\\begin\{itemize\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{itemize\}/, (_, l) => {
      l.split(/\\item(?=\[)/).slice(1).forEach(x => { const w = /^\[\\textbf\{([A-D])\}\]\s*sai:\s*([\s\S]*)$/.exec(x); if (w) q.wrong[w[1]] = upper(txt(w[2])); });
      return '';
    });
    if (q.type === 'tf') t = t.replace(/^\s*\\textit\{Mệnh đề:\}[\s\S]*?\\par\b/, '');   // chỉ nhắc lại mệnh đề
    const why = txt(t), pics = figs.map(figHtml).join('');
    if (q.type === 'tf') q.explain = `<p>${why}</p>${pics}`; else q.why = why + pics;
  });
  return { qs, de };
}
const rulesHtml = s => { const r = /\\begin\{itemize\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{itemize\}/.exec(s); return r ? '<ul>' + r[1].split(/\\item\b/).slice(1).map(x => `<li>${inline(x)}</li>`).join('') + '</ul>' : ''; };

window.TNParseTex = function (src, deText, daText) {
  if (/\\dapan\{\d/.test(daText)) {
    const { qs, de } = parseHoa(src, deText, daText), conv = /\\textbf\{Quy ước chung\.\}([\s\S]*?)\n\s*\n/.exec(de);
    const missing = qs.filter(q => !q.answer).map(q => q.n);
    if (missing.length) console.warn(src.de + ': thiếu đáp án cho câu ' + missing.join(', '));
    return {
      id: src.id, course: src.course, meta: src.meta || '', title: src.de.split('/').pop().replace(/\.tex$/i, ''),
      convention: conv ? inline(conv[1]) : '', tfRules: rulesHtml(de), questions: qs.filter(q => q.answer),
    };
  }
  let de = body(deText);
  // số hình theo thứ tự xuất hiện, như trong bản PDF
  const figNo = {};
  de.replace(/\\label\{(h:[^}]+)\}/g, (_, k) => { figNo[k] = Object.keys(figNo).length + 1; });
  de = de.replace(/\\ref\{(h:[^}]+)\}/g, (_, k) => figNo[k] || '?');

  const qs = [], names = {};
  let part = 'I', muc = '', cur = null, m;
  const conv = /\\textbf\{Quy ước chung\.\}([\s\S]*?)\n\s*\n/.exec(de);
  const rules = /\\begin\{itemize\}([\s\S]*?)\\end\{itemize\}/.exec(de.slice(Math.max(0, de.indexOf('\\section*{Phần II'))));
  const re = /\\(section\*|subsection\*|cau|mot|hai|bon|md|captionof)(?=\s*\{)/g;
  while ((m = re.exec(de))) {
    const n = { 'section*': 1, 'subsection*': 1, cau: 2, md: 3, captionof: 2 }[m[1]] || 4;
    const [a, end] = args(de, re.lastIndex, n);
    re.lastIndex = end;
    if (m[1] === 'section*') { part = /^Phần II\b/.test(a[0]) ? 'II' : 'I'; continue; }
    if (m[1] === 'subsection*') {
      const t = /^Mục\s+(\d+)-(\d+)\.?\s*(.*)$/.exec(a[0].trim());
      if (t) { const k = t[1] + '-' + t[2]; if (t[3]) names[k] = t[3]; muc = k; }
      continue;
    }
    if (m[1] === 'captionof') {
      const l = /^\s*\\label\{(h:([^}]+))\}/.exec(de.slice(end));
      if (cur && l) cur.figs.push({ src: src.hinh + 'h' + l[2] + '.svg', caption: `<b>Hình ${figNo[l[1]]}.</b> ${inline(a[1])}` });
      continue;
    }
    if (m[1] === 'cau' || m[1] === 'md') {
      const tf = m[1] === 'md';
      cur = { n: +a[0], type: tf ? 'tf' : 'mc', part, chapter: +muc.split('-')[0],
        section: `Chương ${muc.split('-')[0]} · Mục ${muc}` + (names[muc] ? '. ' + names[muc] : ''),
        stem: inline(a[1]) + (tf ? `<span class="claim"><em>Mệnh đề:</em> ${inline(a[2])}</span>` : ''), figs: [], options: [] };
      if (tf) cur.choices = TF3;
      qs.push(cur);
      continue;
    }
    if (cur) cur.options = a.map((x, k) => ({ k: 'ABCD'[k], html: inline(x) }));
  }

  // ---- đáp án ----
  const byN = Object.fromEntries(qs.map(q => [q.n, q]));
  const da = body(daText), marks = [];
  const ra = /\\dan\{(\d+)\}\{([A-D])\}|\\textbf\{Câu (\d+)\.\s*(Đúng|Sai|Không xác định)\}|\\(?:sub)?section\*\{/g;
  while ((m = ra.exec(da))) marks.push({ at: m.index, end: ra.lastIndex, n: +(m[1] || m[3] || 0), v: m[2] || TF_ANS[m[4]] });
  marks.forEach((k, i) => {
    const q = byN[k.n];
    if (!q) return;
    let t = da.slice(k.end, i + 1 < marks.length ? marks[i + 1].at : undefined).replace(/\\par\b|\\bigskip\b|\\nopagebreak\b/g, '\n');
    // nguồn (mục, phương trình) đưa lên dòng tiêu đề của phần giải thích
    for (let j; (j = t.indexOf('\\nguon{')) >= 0;) { const [g, e] = group(t, j + 6); q.module = inline(g).replace(/<[^>]+>/g, ''); t = t.slice(0, j).trimEnd() + t.slice(e); }
    q.answer = k.v;
    let ps = paras(t.replace(/^\s*\\textit\{Mệnh đề:\}[^\n]*\n/, ''));
    if (q.type === 'tf') { q.explain = ps.map(p => `<p>${inline(p)}</p>`).join(''); return; }
    q.wrong = {};
    const why = [];
    ps.forEach((p, j) => {
      const w = /^\\textbf\{([A-D])\}\s*sai:\s*([\s\S]*)$/.exec(p);
      if (w) q.wrong[w[1]] = upper(inline(w[2]));
      else if (j > 0) why.push(inline(p));      // đoạn đầu chỉ nhắc lại phương án đúng
    });
    q.why = why.join('<br>');
  });
  const missing = qs.filter(q => !q.answer).map(q => q.n);
  if (missing.length) console.warn(src.de + ': thiếu đáp án cho câu ' + missing.join(', '));
  return {
    id: src.id, course: src.course, meta: src.meta || '',
    title: src.de.split('/').pop().replace(/\.tex$/i, ''),
    convention: conv ? inline(conv[1]) : '',
    tfRules: rules ? '<ul>' + rules[1].split(/\\item\b/).slice(1).map(x => `<li>${inline(x)}</li>`).join('') + '</ul>' : '',
    questions: qs.filter(q => q.answer),
  };
};
}
