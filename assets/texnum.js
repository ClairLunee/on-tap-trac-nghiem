// Bài tập điền đáp số: đọc đề LaTeX (.tex), vẽ lại hình TikZ thành SVG,
// đọc file đáp số và file lời giải (markdown).
// Chỉ hỗ trợ phần LaTeX/TikZ mà file Chuong_5_6_7.tex dùng.
{
const { md, blocks, fracs } = window.TNmd;
const escH = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ================= Tiện ích đọc ngoặc ================= */
// đọc nhóm cân bằng bắt đầu tại s[i] (một trong { [ ( ), trả về [nội dung, vị trí sau nhóm]
function group(s, i) {
  const open = s[i], close = { '{': '}', '[': ']', '(': ')' }[open];
  let d = 0, j = i;
  for (; j < s.length; j++) {
    const c = s[j];
    if (c === '\\') { j++; continue; }
    if (c === '{' || c === open) d++;
    else if (c === '}' || c === close) { d--; if (d === 0 && c === close) break; }
  }
  return [s.slice(i + 1, j), j + 1];
}
const skipWs = (s, i) => { while (i < s.length && /\s/.test(s[i])) i++; return i; };
// tách theo dấu phẩy ở cấp ngoài cùng
function splitTop(s, sep = ',') {
  const out = []; let d = 0, cur = '', math = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') { cur += c + (s[i + 1] || ''); i++; continue; }
    if (c === '$') math = !math;
    if (!math && '{(['.includes(c)) d++;
    if (!math && '})]'.includes(c)) d--;
    if (c === sep && d === 0 && !math) { out.push(cur); cur = ''; } else cur += c;
  }
  if (cur.trim() !== '') out.push(cur);
  return out.map(x => x.trim());
}
const unbrace = s => { s = s.trim(); while (s[0] === '{' && group(s, 0)[1] === s.length) s = s.slice(1, -1).trim(); return s; };
const stripComments = s => s.split('\n').map(l => l.replace(/(^|[^\\])%.*$/, '$1')).join('\n');

/* ================= Văn bản LaTeX -> HTML ================= */
function mathSpan(tex, display) {
  tex = tex.replace(/(\d),(?=\d)/g, '$1{,}');          // dấu phẩy thập phân (gói icomma)
  return `<span class="m${display ? ' d' : ''}">${escH(fracs(tex.trim()))}</span>`;
}
function inline(s) {
  return s.split(/(\\\[[\s\S]*?\\\]|\$[^$]*\$)/g).map(p => {
    if (p.startsWith('\\[')) return mathSpan(p.slice(2, -2), true);
    if (p.length > 1 && p[0] === '$' && p.endsWith('$')) return mathSpan(p.slice(1, -1), false);
    let t = escH(p);
    t = t.replace(/\\oC(\{\})?/g, '\u202F°C')
      .replace(/\\%/g, '%')
      .replace(/``/g, '“').replace(/''/g, '”').replace(/`/g, '‘').replace(/'/g, '’')
      .replace(/---/g, '—').replace(/--/g, '–')
      .replace(/\\\\(\[[^\]]*\])?/g, '<br>')
      .replace(/\\textbf\{([^{}]*)\}/g, '<strong>$1</strong>')
      .replace(/\\(?:emph|textit)\{([^{}]*)\}/g, '<em>$1</em>')
      .replace(/~/g, '\u00A0')
      .replace(/\\[;,: ]/g, ' ')
      .replace(/\{\}/g, '')
      .replace(/\\[A-Za-z]+\*?/g, '')
      .replace(/[{}]/g, '');
    return t;
  }).join('').replace(/\s+/g, ' ').trim();
}
// đoạn văn (có thể có itemize) -> HTML
function blockHtml(s) {
  let html = '', i = 0;
  const re = /\\begin\{itemize\}(\[[^\]]*\])?([\s\S]*?)\\end\{itemize\}/g; let m;
  const paras = t => t.split(/\n\s*\n/).map(x => inline(x)).filter(Boolean).map(x => `<p>${x}</p>`).join('');
  while ((m = re.exec(s))) {
    html += paras(s.slice(i, m.index));
    const items = m[2].split(/\\item(?:\[[^\]]*\])?/).slice(1).map(x => `<li>${inline(x)}</li>`).join('');
    html += `<ul class="dash">${items}</ul>`;
    i = m.index + m[0].length;
  }
  return html + paras(s.slice(i));
}

/* ================= Tách các bài từ file .tex ================= */
function parseProblems(tex) {
  let body = stripComments(tex);
  const b = body.indexOf('\\begin{document}'), e = body.indexOf('\\end{document}');
  if (b >= 0) body = body.slice(b + 16, e >= 0 ? e : undefined);
  const figs = [];
  // \canhhinh{đề}{hình} và \canhhinhmh{đề}{hình}
  let out = '', i = 0; const re = /\\canhhinh(mh)?\s*(\[[^\]]*\])?\s*\{/g; let m;
  while ((m = re.exec(body))) {
    if (m.index < i) continue;
    out += body.slice(i, m.index);
    const [a, j] = group(body, m.index + m[0].length - 1);
    const k = skipWs(body, j);
    const [f, j2] = group(body, k);
    figs.push({ tikz: f, mh: !!m[1] });
    out += a + `\\FIGMARK{${figs.length - 1}}`;
    i = j2; re.lastIndex = j2;
  }
  body = out + body.slice(i);
  body = body.replace(/\\begin\{center\}([\s\S]*?)\\end\{center\}/g, (all, t) => {
    t = t.trim();
    if (!/^\\begin\{tikzpicture\}/.test(t) || !/\\end\{tikzpicture\}$/.test(t)) return all;
    figs.push({ tikz: t, mh: false }); return `\\FIGMARK{${figs.length - 1}}`;
  });
  const probs = [];
  let chapter = 0;
  const parts = body.split(/(\\section\*\{[^}]*\}|\\cau\{[^}]*\})/);
  let cur = null;
  for (const p of parts) {
    let mm;
    if ((mm = /^\\section\*\{[^}]*?(\d+)\s*\}$/.exec(p))) { chapter = +mm[1]; cur = null; continue; }
    if ((mm = /^\\cau\{([^}]*)\}$/.exec(p))) { cur = { id: mm[1].trim(), chapter, raw: '' }; probs.push(cur); continue; }
    if (cur) cur.raw += p;
  }
  return probs.map(p => {
    let raw = p.raw.replace(/\\(newpage|par|medskip|bigskip|noindent)\b/g, '');
    const f = [];
    raw = raw.replace(/\\FIGMARK\{(\d+)\}/g, (_, k) => { f.push(figs[+k]); return '\n\n'; });
    let intro = raw, partsHtml = [];
    const y = /\\begin\{ycau\}([\s\S]*?)\\end\{ycau\}/.exec(raw);
    if (y) {
      intro = raw.slice(0, y.index) + '\n\n' + raw.slice(y.index + y[0].length);
      partsHtml = y[1].split(/\\item\b/).slice(1).map((x, k) => ({ label: 'abcdefgh'[k], html: blockHtml(x) }));
    }
    return { id: p.id, chapter: p.chapter, intro: blockHtml(intro), parts: partsHtml, figs: f };
  });
}

/* ================= TikZ -> SVG ================= */
const PT = 28.45274;                 // pt trong 1 cm
const FONT = { '\\small': 10.95, '\\footnotesize': 10, '\\scriptsize': 8, '\\normalsize': 12 };
const BASE = { black: [0, 0, 0], white: [1, 1, 1], red: [1, 0, 0], green: [0, 1, 0], blue: [0, 0, 1], orange: [1, 0.5, 0], gray: [0.5, 0.5, 0.5] };
function color(spec) {
  const p = spec.split('!').map(x => x.trim());
  let c = BASE[p[0]]; if (!c) return null;
  for (let k = 1; k < p.length; k += 2) {
    const t = +p[k] / 100, o = BASE[p[k + 1]] || BASE.white;
    c = c.map((v, n) => v * t + o[n] * (1 - t));
  }
  return '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
}
const STY = { dap: '#0000bf', dtich: '#bf0000', dnhiet: '#008000', doan: '#d96c00', thuong: '#000000' };
function drawStyle(opts) {
  const st = { stroke: '#000', w: 0.4, dash: null, end: false, mid: null, fill: null };
  for (const o of opts) {
    const [k, v] = o.split('=').map(x => x && x.trim());
    if (STY[k]) { st.stroke = STY[k]; st.w = 1.2; st.mid = v ? +v : 0.55; }
    else if (k === 'truc') { st.end = true; st.w = 0.8; }
    else if (k === 'phu') { st.dash = '3 3'; st.stroke = color('gray!70!black'); st.w = 0.4; }
    else if (k === '->') st.end = true;
    else if (k === 'thin') st.w = 0.4;
    else if (k === 'thick') st.w = 0.8;
    else if (k === 'very thick') st.w = 1.2;
    else if (k === 'dashed') st.dash = '3 3';
    else if (k === 'dotted') st.dash = '0.4 2';
    else if (color(k)) { st.stroke = color(k); st.fill = color(k); }
  }
  return st;
}
const ANCHOR = { above: 'S', below: 'N', left: 'E', right: 'W', 'above left': 'SE', 'above right': 'SW', 'below left': 'NE', 'below right': 'NW' };
const DIR = { above: [0, -1], below: [0, 1], left: [-1, 0], right: [1, 0], 'above left': [-0.71, -0.71], 'above right': [0.71, -0.71], 'below left': [-0.71, 0.71], 'below right': [0.71, 0.71] };

function tikz(code) {
  const mo = /\\begin\{tikzpicture\}\s*(\[[^\]]*\])?([\s\S]*?)\\end\{tikzpicture\}/.exec(code);
  if (!mo) return '';
  let xs = PT, ys = PT;
  if (mo[1]) for (const o of splitTop(mo[1].slice(1, -1))) {
    const [k, v] = o.split('=').map(x => x.trim());
    if (k === 'x') xs = parseFloat(v) * PT; if (k === 'y') ys = parseFloat(v) * PT;
  }
  let src = mo[2].replace(/\\hetruc\s*\{([^{}]*)\}\s*\{([^{}]*)\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g,
    (_, a, b, c, d) => `\\draw[truc] (0,0)--(${a},0) node[right] {${c}}; \\draw[truc] (0,0)--(0,${b}) node[above] {${d}}; \\node[below left] at (0,0) {$O$};`);
  const macros = {};
  const ev = (e, x) => {
    let js = e.replace(/\\([A-Za-z]+)/g, (_, n) => n === 'x' ? '(X)' : (n in macros ? `(${macros[n]})` : 'NaN'));
    js = js.replace(/\bpow\s*\(/g, 'Math.pow(').replace(/\bsqrt\s*\(/g, 'Math.sqrt(').replace(/\bexp\s*\(/g, 'Math.exp(').replace(/\bln\s*\(/g, 'Math.log(');
    return Function('X', `return (${js});`)(x);
  };
  const pt = (c, x) => { const [a, b] = splitTop(c); return [ev(unbrace(a), x) * xs, -ev(unbrace(b), x) * ys]; };
  const shapes = [], labels = [], ext = [];
  const addLabel = (x, y, pos, html, opts = {}) => {
    if (!html) return;
    labels.push({ x, y, pos, html, size: opts.size || 10.95, align: opts.align, rot: opts.rot || 0, off: opts.off || 0 });
  };
  let i = 0;
  while (i < src.length) {
    i = skipWs(src, i); if (i >= src.length) break;
    let m;
    if ((m = /^\\pgfmathsetmacro\s*\{\\([A-Za-z]+)\}\s*/.exec(src.slice(i)))) {
      const [e, j] = group(src, i + m[0].length); macros[m[1]] = ev(e); i = j; continue;
    }
    if (!(m = /^\\(draw|fill|node)\b/.exec(src.slice(i)))) { i++; continue; }
    // đọc tới dấu ; ở cấp ngoài cùng
    let j = i + m[0].length, d = 0, math = false;
    for (; j < src.length; j++) {
      const c = src[j];
      if (c === '\\') { j++; continue; }
      if (c === '$') math = !math;
      if (!math && '{(['.includes(c)) d++; else if (!math && '})]'.includes(c)) d--;
      else if (c === ';' && d === 0 && !math) break;
    }
    const stmt = src.slice(i + m[0].length, j).trim(); i = j + 1;
    let k = 0, opts = [];
    if (stmt[0] === '[') { const [o, kk] = group(stmt, 0); opts = splitTop(o); k = kk; }
    const rest = stmt.slice(k);
    if (m[1] === 'node') {
      const at = /^\s*at\s*/.exec(rest); if (!at) continue;
      let p = skipWs(rest, at[0].length); const [c, p2] = group(rest, p);
      const q = skipWs(rest, p2); const [txt] = group(rest, q);
      const [x, y] = pt(c);
      let pos = null, size = 10.95, align = null, rot = 0, dot = false, lab = null;
      for (const o of opts) {
        const eq = o.indexOf('='); const key = (eq < 0 ? o : o.slice(0, eq)).trim(), val = eq < 0 ? '' : o.slice(eq + 1).trim();
        if (ANCHOR[key]) pos = key;
        else if (key === 'font') size = FONT[val.replace(/\\(itshape|bfseries)/g, '').trim()] || size;
        else if (key === 'align') align = val;
        else if (key === 'rotate') rot = +val;
        else if (key === 'diem') dot = true;
        else if (key === 'label') { const cc = splitTop(val, ':'); lab = [cc[0].trim(), unbrace(cc.slice(1).join(':'))]; }
      }
      if (dot) { shapes.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="1.4" fill="#000"/>`); ext.push([x, y]); }
      if (lab) addLabel(x, y, lab[0], inline(lab[1]), { off: 1.4 });
      if (txt.trim()) addLabel(x, y, pos, inline(unbrace(txt)), { size, align, rot });
      continue;
    }
    // \draw hoặc \fill: dựng đường gấp khúc
    const st = drawStyle(opts);
    const subs = []; let cur = null, last = null, pending = '--';
    let p = 0;
    const push = (q, how) => {
      if (!cur || how === 'move') { cur = [q]; subs.push(cur); } else cur.push(q);
      last = q;
    };
    while (p < rest.length) {
      p = skipWs(rest, p); if (p >= rest.length) break;
      const r = rest.slice(p);
      if (r.startsWith('--')) { pending = '--'; p += 2; continue; }
      if (r.startsWith('cycle')) { if (cur) cur.closed = true; p += 5; continue; }
      if (r.startsWith('plot')) {
        p += 4; p = skipWs(rest, p); let po = [];
        if (rest[p] === '[') { const [o, pp] = group(rest, p); po = splitTop(o); p = pp; }
        p = skipWs(rest, p); const [c, pp2] = group(rest, p); p = pp2;
        let dom = [-5, 5], n = 25;
        for (const o of po) { const [kk, v] = o.split('=').map(z => z.trim()); if (kk === 'domain') dom = v.split(':').map(z => ev(z)); if (kk === 'samples') n = +v; }
        for (let s = 0; s < n; s++) {
          const xv = dom[0] + (dom[1] - dom[0]) * s / (n - 1);
          push(pt(c, xv), s === 0 && (!last || pending !== '--') ? 'move' : 'line');
        }
        pending = null; continue;
      }
      if (r.startsWith('to')) {
        p += 2; p = skipWs(rest, p); let to = [];
        if (rest[p] === '[') { const [o, pp] = group(rest, p); to = splitTop(o); p = pp; }
        p = skipWs(rest, p); const [c, pp2] = group(rest, p); p = pp2;
        const q = pt(c); let a1 = 0, a2 = 180;
        for (const o of to) { const [kk, v] = o.split('=').map(z => z.trim()); if (kk === 'out') a1 = +v; if (kk === 'in') a2 = +v; }
        const dd = Math.hypot(q[0] - last[0], q[1] - last[1]) * 0.3915;
        const c1 = [last[0] + dd * Math.cos(a1 * Math.PI / 180), last[1] - dd * Math.sin(a1 * Math.PI / 180)];
        const c2 = [q[0] + dd * Math.cos(a2 * Math.PI / 180), q[1] - dd * Math.sin(a2 * Math.PI / 180)];
        const s0 = last;
        for (let s = 1; s <= 30; s++) {
          const t = s / 30, u = 1 - t;
          push([u * u * u * s0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * q[0],
                u * u * u * s0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * q[1]], 'line');
        }
        pending = null; continue;
      }
      if (r.startsWith('node')) {
        p += 4; p = skipWs(rest, p); let no = [];
        if (rest[p] === '[') { const [o, pp] = group(rest, p); no = splitTop(o); p = pp; }
        p = skipWs(rest, p); const [txt, pp2] = group(rest, p); p = pp2;
        const pos = no.map(z => z.trim()).find(z => ANCHOR[z]) || null;
        if (last) addLabel(last[0], last[1], pos, inline(unbrace(txt)));
        continue;
      }
      if (rest[p] === '(') {
        const [c, pp] = group(rest, p); p = pp;
        push(pt(c), pending === '--' && cur ? 'line' : 'move'); pending = null; continue;
      }
      p++;
    }
    for (const sp of subs) {
      if (!sp.length) continue;
      sp.forEach(q => ext.push(q));
      let pts = sp.slice();
      const dpath = 'M' + pts.map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L') + (sp.closed ? 'Z' : '');
      if (m[1] === 'fill') { shapes.unshift(`<path d="${dpath}" fill="${st.fill || '#000'}" stroke="none"/>`); continue; }
      let dshort = dpath;
      if (st.end && pts.length > 1) {        // mũi tên ở cuối trục: rút ngắn nét rồi vẽ đầu mũi tên
        const a = pts[pts.length - 2], z = pts[pts.length - 1], L = 5.69;
        const len = Math.hypot(z[0] - a[0], z[1] - a[1]), ux = (z[0] - a[0]) / len, uy = (z[1] - a[1]) / len;
        const zz = [z[0] - ux * L * 0.6, z[1] - uy * L * 0.6];
        dshort = 'M' + pts.slice(0, -1).concat([zz]).map(q => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L');
        shapes.push(arrow(z[0], z[1], ux, uy, L, 4.3, st.stroke));
      }
      shapes.push(`<path d="${dshort}" fill="none" stroke="${st.stroke}" stroke-width="${st.w}" stroke-linejoin="round"${st.dash ? ` stroke-dasharray="${st.dash}"` : ''}/>`);
      if (st.mid != null && pts.length > 1) {   // mũi tên giữa đường (decorations.markings)
        const segs = []; let tot = 0;
        for (let t = 1; t < pts.length; t++) { const l = Math.hypot(pts[t][0] - pts[t - 1][0], pts[t][1] - pts[t - 1][1]); segs.push(l); tot += l; }
        let target = tot * st.mid, acc = 0;
        for (let t = 0; t < segs.length; t++) {
          if (acc + segs[t] >= target && segs[t] > 0) {
            const f = (target - acc) / segs[t], a = pts[t], z = pts[t + 1];
            const ux = (z[0] - a[0]) / segs[t], uy = (z[1] - a[1]) / segs[t];
            shapes.push(arrow(a[0] + (z[0] - a[0]) * f + ux * 3.7, a[1] + (z[1] - a[1]) * f + uy * 3.7, ux, uy, 7.4, 5.7, st.stroke));
            break;
          }
          acc += segs[t];
        }
      }
    }
  }
  // khung bao: hình vẽ + ước lượng chỗ cho chữ
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const grow = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
  ext.forEach(([x, y]) => grow(x, y));
  const W = 320, H = 90, fo = [];
  for (const L of labels) {
    const plain = L.html.replace(/<span class="m[^"]*">([\s\S]*?)<\/span>/g, (_, t) => t.replace(/\\[A-Za-z]+|[{}_^]/g, '').replace(/&[a-z]+;/g, 'x'))
      .replace(/<[^>]+>/g, '\n');
    const lines = plain.split('\n'), tw = Math.max(...lines.map(l => l.length)) * L.size * 0.5 + 4, th = lines.length * L.size * 1.2;
    const sep = L.size * 0.333 + L.off;
    const an = L.pos ? ANCHOR[L.pos] : 'C';
    const dir = L.pos ? DIR[L.pos] : [0, 0];
    const h = an.includes('W') ? 'W' : an.includes('E') ? 'E' : 'C';
    const v = an.includes('S') ? 'S' : an.includes('N') ? 'N' : 'C';
    // vị trí hộp chữ (khi chưa xoay)
    const ox = dir[0] * sep, oy = dir[1] * sep;
    const fx = h === 'W' ? ox : h === 'E' ? ox - W : -W / 2;
    const fy = v === 'S' ? oy - H : v === 'N' ? oy : -H / 2;
    const jc = h === 'W' ? 'flex-start' : h === 'E' ? 'flex-end' : 'center';
    const ai = v === 'S' ? 'flex-end' : v === 'N' ? 'flex-start' : 'center';
    const ta = L.align === 'center' ? 'center' : h === 'W' ? 'left' : h === 'E' ? 'right' : 'center';
    const div = `<div class="tk" style="justify-content:${jc};align-items:${ai};text-align:${ta};font-size:${L.size}px">${`<span>${L.html}</span>`}</div>`;
    fo.push(`<g transform="translate(${L.x.toFixed(2)} ${L.y.toFixed(2)})${L.rot ? ` rotate(${-L.rot})` : ''}"><foreignObject x="${fx}" y="${fy}" width="${W}" height="${H}">${div}</foreignObject></g>`);
    // khung chữ ước lượng
    const bx = h === 'W' ? ox : h === 'E' ? ox - tw : -tw / 2, by = v === 'S' ? oy - th : v === 'N' ? oy : -th / 2;
    const corners = [[bx, by], [bx + tw, by + th]].map(([a, b]) => L.rot ? [b, -a] : [a, b]);
    corners.forEach(([a, b]) => grow(L.x + a, L.y + b));
  }
  const pad = 4; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
  const w = x1 - x0, hgt = y1 - y0, scale = 1.6;
  return `<svg class="tikz" xmlns="http://www.w3.org/2000/svg" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${hgt.toFixed(1)}" width="${(w * scale).toFixed(0)}" style="aspect-ratio:${(w / hgt).toFixed(4)}">${shapes.join('')}${fo.join('')}</svg>`;
}
function arrow(x, y, ux, uy, L, Wd, col) {
  // đầu mũi tên kiểu Stealth, đỉnh tại (x, y), hướng (ux, uy)
  const nx = -uy, ny = ux, q = (a, b) => `${(x + ux * a + nx * b).toFixed(2)},${(y + uy * a + ny * b).toFixed(2)}`;
  return `<polygon points="${q(0, 0)} ${q(-L, Wd / 2)} ${q(-L * 0.62, 0)} ${q(-L, -Wd / 2)}" fill="${col}"/>`;
}

/* ================= Đáp số và lời giải ================= */
function parseSpec(text) {
  const by = {}; let cur = null, convention = '';
  for (const raw of text.replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '').split('\n')) {
    const l = raw.trim(); let m;
    if ((m = /^Quy ước:\s*(.*)$/.exec(l))) { convention = md(m[1]); continue; }
    if ((m = /^##\s+(\S+)/.exec(l))) { cur = by[m[1]] = { notes: [], items: [] }; continue; }
    if (!cur) continue;
    if (l.startsWith('>')) { cur.notes.push(md(l.replace(/^>\s?/, ''))); continue; }
    if (!l.startsWith('- ')) continue;
    const f = l.slice(2).split(' | ').map(x => x.trim());
    const value = parseFloat(f[3]), opts = (f[4] || '').split(/\s+/).filter(Boolean);
    const it = { part: f[0] === '-' ? '' : f[0], label: md(f[1]), unit: md(f[2] || ''), value, mode: 'plain', exp: 0 };
    let tol = 0.02, lo = null, hi = null;
    for (const o of opts) {
      let q;
      if ((q = /^sci=(-?\d+)$/.exec(o))) { it.mode = 'sci'; it.exp = +q[1]; }
      else if (o === 'sci') it.mode = 'sciboth';
      else if (o === 'int') it.mode = 'int';
      else if ((q = /^tol=([\d.]+)%$/.exec(o))) tol = +q[1] / 100;
      else if ((q = /^abs=([\d.]+)$/.exec(o))) { lo = value - +q[1]; hi = value + +q[1]; }
      else if ((q = /^range=(-?[\d.e+-]+)\.\.(-?[\d.e+-]+)$/.exec(o))) { lo = +q[1]; hi = +q[2]; }
    }
    if (it.mode === 'int') { lo = hi = value; }
    else if (lo == null) { lo = value * (1 - tol); hi = value * (1 + tol); if (lo > hi) [lo, hi] = [hi, lo]; }
    if (it.mode === 'sciboth') it.exp = value === 0 ? 0 : Math.floor(Math.log10(Math.abs(value)));
    it.lo = lo; it.hi = hi; it.key = 'k' + cur.items.length;
    cur.items.push(it);
  }
  return { convention, by };
}
function parseSolutions(text) {
  const sec = {}, chap = {}; let cur = null;
  for (const raw of text.replace(/\r/g, '').split('\n')) {
    let m;
    if ((m = /^##\s+CHƯƠNG\s+(\d+)\s*[—–-]\s*(.+)$/.exec(raw))) { chap[+m[1]] = m[2].trim(); cur = null; continue; }
    if ((m = /^###\s+(\S+)/.exec(raw))) { cur = sec[m[1]] = []; continue; }
    if (/^#{1,2}\s/.test(raw) || /^-{3,}\s*$/.test(raw)) { cur = null; continue; }
    if (cur) cur.push(raw);
  }
  const html = {};
  for (const k in sec) html[k] = blocks(sec[k]);
  return { html, chap };
}

window.TNParseNum = function (src, tex, specText, solText) {
  const probs = parseProblems(tex), spec = parseSpec(specText), sol = parseSolutions(solText);
  const qs = probs.filter(p => spec.by[p.id]).map((p, k) => ({
    n: k + 1, id: p.id, label: 'Bài ' + p.id, type: 'num', part: '', chapter: p.chapter,
    section: `Chương ${p.chapter}` + (sol.chap[p.chapter] ? ' · ' + sol.chap[p.chapter] : ''),
    intro: p.intro, parts: p.parts, figs: p.figs, notes: spec.by[p.id].notes,
    items: spec.by[p.id].items, explain: sol.html[p.id] || '', answer: null,
  }));
  return {
    id: src.id, course: src.course, meta: src.meta || '', type: 'num',
    title: src.de.split('/').pop().replace(/\.(md|tex)$/i, ''),
    convention: spec.convention, questions: qs,
  };
};
window.TNTex = { tikz, inline, parseProblems, group, skipWs, stripComments };
}
