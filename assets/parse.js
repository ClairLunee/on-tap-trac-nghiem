// Đọc file đề + file đáp án (markdown) thành dữ liệu bộ đề.
// Nhận hai định dạng:
//   - mẫu Ch9-10: "- **A.** ...", "### Câu 1. Đáp án **B**", "**Vì sao đúng.**", Phần II Đúng/Sai
//   - mẫu Ch19-20: "- A. ...", "### Câu 1 — Đáp án **C**", "**Lời giải.**", Phần II Đ/S/KXĐ
{
/* \frac -> \dfrac ở cấp ngoài cùng; phân số lồng bên trong tử/mẫu -> a/b */
function readArg(s, i) {
  while (s[i] === ' ') i++;
  if (s[i] === '{') {
    let d = 0, j = i;
    for (; j < s.length; j++) {
      if (s[j] === '{') d++;
      else if (s[j] === '}') { d--; if (d === 0) break; }
    }
    return [s.slice(i + 1, j), j + 1];
  }
  if (s[i] === '\\') {
    const m = /^\\[a-zA-Z]+/.exec(s.slice(i));
    if (m) return [m[0], i + m[0].length];
  }
  return [s[i] || '', i + 1];
}
const isAtom = a => /^([A-Za-z0-9.]|\\[a-zA-Z]+|[0-9]+|[A-Za-z](_\{?[A-Za-z0-9,]+\}?)?)$/.test(a.trim());
function fracs(s, depth = 0) {
  let out = '', i = 0, m;
  const re = /\\[dt]?frac(?![a-zA-Z])/g;
  while ((m = re.exec(s))) {
    out += s.slice(i, m.index);
    let [a, j] = readArg(s, m.index + m[0].length);
    let [b, k] = readArg(s, j);
    a = fracs(a, depth + 1); b = fracs(b, depth + 1);
    out += depth === 0 ? `\\dfrac{${a}}{${b}}`
      : `${isAtom(a) ? a : '(' + a + ')'}/${isAtom(b) ? b : '(' + b + ')'}`;
    i = k; re.lastIndex = k;
  }
  return out + s.slice(i);
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function md(text) {
  return text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g).map(p => {
    if (p.length > 4 && p.startsWith('$$') && p.endsWith('$$'))
      return `<span class="m d">${esc(fracs(p.slice(2, -2)))}</span>`;
    if (p.length > 1 && p[0] === '$' && p[p.length - 1] === '$')
      return `<span class="m">${esc(fracs(p.slice(1, -1)))}</span>`;
    return esc(p)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  }).join('').trim();
}
// Nhiều dòng markdown -> các đoạn <p>, danh sách <ul> và bảng
function blocks(lines) {
  let html = '', list = false, table = null;
  const flushTable = () => {
    if (!table) return;
    const rows = table.filter(r => !/^\|?\s*:?-{3,}/.test(r)).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => md(c.trim())));
    html += '<div class="tbl"><table>' + rows.map((r, k) => '<tr>' + r.map(c => k ? `<td>${c}</td>` : `<th>${c}</th>`).join('') + '</tr>').join('') + '</table></div>';
    table = null;
  };
  for (const raw of lines) {
    const l = raw.trim();
    if (l.startsWith('|')) { if (list) { html += '</ul>'; list = false; } (table = table || []).push(l); continue; }
    flushTable();
    if (!l) continue;
    const li = /^[-*]\s+(.*)$/.exec(l);
    if (li) { if (!list) { html += '<ul>'; list = true; } html += `<li>${md(li[1])}</li>`; continue; }
    if (list) { html += '</ul>'; list = false; }
    html += `<p>${md(l)}</p>`;
  }
  flushTable();
  return html + (list ? '</ul>' : '');
}
window.TNmd = { md, blocks, fracs };
const TF_KEY = { 'ĐÚNG': 'D', 'Đ': 'D', 'SAI': 'S', 'S': 'S', 'KXĐ': 'K' };
const TF2 = [['D', 'Đúng'], ['S', 'Sai']];
const TF3 = [['D', 'Đúng'], ['S', 'Sai'], ['K', 'Không xác định']];

window.TNParse = function (src, deText, daText) {
  const qs = [];
  const hasKXD = /KXĐ/.test(deText);
  let part = 'I', sawPart = false, section = '', heading = '', source = '', convention = '', m, cur = null;
  const rules = [];
  for (const raw of deText.replace(/\r/g, '').split('\n')) {
    const l = raw.replace(/^>\s?/, '');           // phần đầu đề có thể nằm trong khối trích dẫn
    if ((m = /^#\s+(?!PH[ẦA]N)(.+)/.exec(l)) && !heading) { heading = m[1]; continue; }
    if ((m = /^\*\*Căn cứ:\*\*\s*(.*)$/.exec(l))) { source = md(m[1]); continue; }
    if ((m = /^\*\*Quy ước[^*]*:\*\*\s*(.*)$/.exec(l))) { convention = md(m[1]); continue; }
    if ((m = /^\s*-\s+(\*\*(?:Đ|S|KXĐ)[\s(][^*]*\*\*.*)$/.exec(l)) && hasKXD) { rules.push(m[1]); continue; }
    if (/^#{1,3}\s*PH[ẦA]N\s+II\b/.test(l)) { part = 'II'; sawPart = true; section = ''; cur = null; continue; }
    if (/^#{1,3}\s*PH[ẦA]N\s+I\b/.test(l)) { part = 'I'; sawPart = true; section = ''; cur = null; continue; }
    if ((m = /^#{2,4}\s+(.+)/.exec(l))) { section = m[1].replace(/\s*\(Câu[^)]*\)\s*$/, '').trim(); cur = null; continue; }
    if ((m = /^\*\*Câu (\d+)\.\*\*\s*(.*)$/.exec(l))) {
      cur = { n: +m[1], type: part === 'I' ? 'mc' : 'tf', part, section,
        chapter: +((/Chương (\d+)/.exec(section) || [])[1] || 0), stemLines: [m[2]], options: [] };
      qs.push(cur);
      continue;
    }
    if (!cur || raw.startsWith('>')) continue;
    if ((m = /^-\s+(?:\*\*)?([A-D])\.(?:\*\*)?\s+(.*)$/.exec(l))) { cur.options.push({ k: m[1], html: md(m[2]) }); continue; }
    if (/^☐/.test(l.trim()) || /^-{3,}$/.test(l.trim()) || /^\*[^*].*\*$/.test(l.trim())) continue;
    if (l.trim() && !cur.options.length) cur.stemLines.push(l.trim());
  }
  for (const q of qs) {
    q.stem = md(q.stemLines.join(' '));
    delete q.stemLines;
    // đề không chia Phần I/II: câu không có phương án A–D là câu Đúng/Sai
    if (!sawPart) { q.part = ''; if (!q.options.length) q.type = 'tf'; }
    if (q.type === 'tf') q.choices = hasKXD ? TF3 : TF2;
  }

  // ---- đáp án ----
  const byN = Object.fromEntries(qs.map(q => [q.n, q]));
  let a = null, mode = '', body = [];
  const close = () => {
    if (!a) return;
    if (a.type === 'tf') a.explain = blocks(body);
    a = null; body = [];
  };
  for (const raw of daText.replace(/\r/g, '').split('\n')) {
    const l = raw.trim();
    if ((m = /^###\s+Câu\s+(\d+)\s*[.—–-]\s*(?:Đáp án\s+)?\*\*([^*]+)\*\*/.exec(l))) {
      close();
      a = byN[+m[1]] || null;
      if (!a) continue;
      let v = m[2].trim();
      const par = /\(([^)]+)\)\s*$/.exec(v);           // "Đúng (Đ)", "Không xác định (KXĐ)"
      if (par && TF_KEY[par[1].trim()]) v = par[1].trim();
      if (a.type === 'mc') { a.answer = v; a.wrong = {}; a.whyLines = []; mode = 'why'; }
      else a.answer = TF_KEY[v.toUpperCase()] || TF_KEY[v];
      continue;
    }
    if (/^#{1,2}\s/.test(l) || /^#{3}\s/.test(l)) { close(); continue; }   // hết phần đáp án của câu
    if (!a || !l || /^-{3,}$/.test(l) || l.startsWith('>')) continue;
    if ((m = /^\*(Module [^*]+)\*$/.exec(l))) { a.module = m[1]; continue; }
    // "*Chương 19 — Tên chương · H Module 19-9 · Loại câu hỏi*"
    if ((m = /^\*Chương\s+(\d+)\s*[—–-]\s*([^*·]+?)\s*·\s*([^*]+)\*$/.exec(l))) {
      a.chapter = +m[1]; a.section = `Chương ${m[1]} · ${m[2]}`; a.module = m[3].replace(/^H\s+/, '');
      continue;
    }
    if (a.type === 'tf') { body.push(l); continue; }
    // câu bốn lựa chọn
    if ((m = /^\*\*(?:Vì sao đúng|Lời giải)\.\*\*\s*(.*)$/.exec(l))) { mode = 'why'; if (m[1]) a.whyLines.push(m[1]); continue; }
    if ((m = /^\*\*(?:Vì sao các phương án khác sai\.|Phương án nhiễu:)\*\*\s*(.*)$/.exec(l))) {
      mode = 'wrong';
      if (m[1]) {   // giải thích chung cho mọi phương án nhiễu, viết ngay trên dòng tiêu đề
        const lead = /^([A-D](?:\s*,\s*[A-D])*)\s+(.*)$/.exec(m[1]);
        const letters = lead ? lead[1].split(/\s*,\s*/) : ['A', 'B', 'C', 'D'].filter(k => k !== a.answer);
        const text = lead ? lead[2].charAt(0).toUpperCase() + lead[2].slice(1) : m[1];
        for (const k of letters) a.wrong[k] = md(text);
      }
      continue;
    }
    if (mode === 'wrong' && (m = /^-\s+\*\*([A-D](?:\s*,\s*[A-D])*)\.?\*\*\s*(?:[—–-]\s*)?(.*)$/.exec(l))) {
      for (const k of m[1].split(/\s*,\s*/)) a.wrong[k] = md(m[2]);
      continue;
    }
    if (mode === 'why') a.whyLines.push(l);
  }
  close();
  for (const q of qs) if (q.type === 'mc') {
    q.why = (q.whyLines || []).map(md).join(' ');
    delete q.whyLines;
  }

  const missing = qs.filter(q => !q.answer).map(q => q.n);
  if (missing.length) console.warn(src.de + ': thiếu đáp án cho câu ' + missing.join(', '));
  return {
    id: src.id, course: src.course, meta: src.meta || '',
    title: src.de.split('/').pop().replace(/\.md$/i, ''),
    heading, source, convention,
    tfRules: rules.length ? `<ul>${rules.map(r => `<li>${md(r)}</li>`).join('')}</ul>` : '',
    questions: qs.filter(q => q.answer),
  };
};
}
