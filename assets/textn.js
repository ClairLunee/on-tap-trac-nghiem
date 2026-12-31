// Trắc nghiệm soạn bằng LaTeX (type: 'tex'): đọc file đề .tex và file đáp án .tex.
//   Phần I:  \cau{số}{câu dẫn} + \mot | \hai | \bon {A}{B}{C}{D}
//   Phần II: \md{số}{tình huống}{mệnh đề}, chọn Đúng / Sai / Không xác định
//   Đáp án:  \dan{số}{A..D}, hoặc \textbf{Câu 61. Đúng | Sai | Không xác định}
//   Hình:    \captionof{figure}{chú thích}\label{h:9} -> file h9.svg trong thư mục src.hinh
//            (biên dịch sẵn từ chính mã TikZ trong đề)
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

window.TNParseTex = function (src, deText, daText) {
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
