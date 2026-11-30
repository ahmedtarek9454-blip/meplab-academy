/**
 * General Notes → PDF and DXF, with no library (works in the browser and offline).
 * PDF: A4, Helvetica (built into every PDF reader), real text, numbered with hanging indent.
 * DXF: AutoCAD R12 ASCII (opens in any AutoCAD / BricsCAD / DraftSight version), TEXT on layer "G-NOTES",
 *      text height 2.5 at 1:1, ready to paste on the drawing.
 */

export type Notes = { title: string; sections: { title: string; items: string[] }[] };
export type Line = { kind: 'title' | 'project' | 'head' | 'item' | 'ref'; num?: string; text: string };

/** notes → flat lines; a reference line ("— ...") and the lead-in sentence keep no number */
export function toLines(notes: Notes, project = ''): Line[] {
  const out: Line[] = [{ kind: 'title', text: notes.title }];
  if (project) out.push({ kind: 'project', text: `PROJECT: ${project}` });
  notes.sections.forEach((s, si) => {
    out.push({ kind: 'head', text: `${si + 1}. ${s.title}` });
    let n = 0;
    s.items.forEach((t) => {
      if (t.startsWith('— ') || t.endsWith(':')) out.push({ kind: 'ref', text: t });
      else out.push({ kind: 'item', num: `${si + 1}.${++n}`, text: t });
    });
  });
  return out;
}

/* ---------- PDF ---------- */

// Helvetica advance widths (1/1000 em), ASCII 32..126
const HW = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
function charW(c: string) {
  const k = c.charCodeAt(0);
  if (k >= 32 && k <= 126) return HW[k - 32];
  if (c === '—') return 1000;
  if (c === '°') return 400;
  return 556;
}
const textW = (s: string, size: number, bold = false) => [...s].reduce((w, c) => w + charW(c), 0) * size / 1000 * (bold ? 1.06 : 1);

function wrap(s: string, size: number, max: number) {
  const words = s.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (textW(t, size) <= max || !cur) cur = t; else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** PDF string literal in WinAnsi: escape, map — and °, drop anything Helvetica can't show */
function pstr(s: string) {
  let o = '';
  for (const c of s) {
    if (c === '\\' || c === '(' || c === ')') o += '\\' + c;
    else if (c === '—') o += '\\227';
    else if (c === '°') o += '\\260';
    else if (c.charCodeAt(0) >= 32 && c.charCodeAt(0) <= 126) o += c;
    else o += '?';
  }
  return `(${o})`;
}

export function notesPdf(notes: Notes, project = ''): Uint8Array {
  const W = 595.28, H = 841.89, M = 50, BODY = 9.5, LEAD = 13.2, NUMX = M, TEXTX = M + 30, REFX = M + 40;
  const pages: string[][] = [[]];
  let y = H - M;
  const put = (s: string) => pages[pages.length - 1].push(s);
  const need = (h: number) => { if (y - h < M) { pages.push([]); y = H - M; } };
  const text = (x: number, yy: number, s: string, size: number, bold = false) =>
    put(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${x.toFixed(2)} ${yy.toFixed(2)} Td ${pstr(s)} Tj ET`);

  for (const l of toLines(notes, project)) {
    if (l.kind === 'title') { need(24); y -= 14; text((W - textW(l.text, 13, true)) / 2, y, l.text, 13, true); y -= 10; }
    else if (l.kind === 'project') { need(16); y -= 12; text((W - textW(l.text, 9.5)) / 2, y, l.text, 9.5); y -= 6; }
    else if (l.kind === 'head') {
      need(34); y -= 22; text(M, y, l.text, 10.5, true);
      put(`0.6 w ${M} ${(y - 2).toFixed(2)} m ${(M + textW(l.text, 10.5, true)).toFixed(2)} ${(y - 2).toFixed(2)} l S`); y -= 6;
    } else {
      const x = l.kind === 'item' ? TEXTX : REFX;
      const rows = wrap(l.text, BODY, W - M - x);
      need(rows.length * LEAD + 2);
      rows.forEach((r, i) => {
        y -= LEAD;
        if (i === 0 && l.num) text(NUMX, y, l.num, BODY, true);
        text(x, y, r, BODY);
      });
      y -= 2.5;
    }
  }
  // page numbers
  pages.forEach((p, i) => { const s = `${i + 1} / ${pages.length}`; p.push(`BT /F1 8 Tf ${(W - M - textW(s, 8)).toFixed(2)} 28 Td ${pstr(s)} Tj ET`); });

  const objs: string[] = [];
  const add = (s: string) => { objs.push(s); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add(''); // pages, filled below
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids: number[] = [];
  for (const p of pages) {
    const body = p.join('\n');
    const c = add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${c} 0 R >>`));
  }
  objs[1] = `<< /Type /Pages /Kids [${kids.map((k) => `${k} 0 R`).join(' ')}] /Count ${kids.length} >>`;
  const info = add(`<< /Title ${pstr(notes.title)} /Producer (MEP LAB - meplab.net) >>`);

  let out = '%PDF-1.4\n';
  const offs: number[] = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xff;
  return bytes;
}

/* ---------- DXF ---------- */

/** DXF text: ° → %%d, — → -, anything outside ASCII dropped to '?' */
function dstr(s: string) {
  return [...s].map((c) => (c === '°' ? '%%d' : c === '—' ? '-' : c.charCodeAt(0) < 127 ? c : '?')).join('');
}
function wrapChars(s: string, max: number) {
  const out: string[] = [];
  let cur = '';
  for (const w of s.split(' ')) {
    const t = cur ? cur + ' ' + w : w;
    if (t.length <= max || !cur) cur = t; else { out.push(cur); cur = w; }
  }
  if (cur) out.push(cur);
  return out;
}

/** R12 ASCII DXF, insertion at 0,0 going down; drawing units = mm, text 2.5 high, about 180 mm wide */
export function notesDxf(notes: Notes, project = ''): string {
  const H = 2.5, LEAD = 4.2, MAXC = 88, NUMX = 0, TEXTX = 10, REFX = 14;
  const ents: string[] = [];
  let y = 0;
  const txt = (x: number, yy: number, h: number, s: string, center = false) => {
    const e = ['0', 'TEXT', '8', 'G-NOTES', '10', x.toFixed(3), '20', yy.toFixed(3), '30', '0.0', '40', h.toFixed(3), '1', dstr(s), '7', 'STANDARD'];
    if (center) e.push('72', '1', '11', x.toFixed(3), '21', yy.toFixed(3), '31', '0.0');
    ents.push(e.join('\n'));
  };
  const line = (x1: number, y1: number, x2: number, y2: number) =>
    ents.push(['0', 'LINE', '8', 'G-NOTES', '10', x1.toFixed(3), '20', y1.toFixed(3), '30', '0.0', '11', x2.toFixed(3), '21', y2.toFixed(3), '31', '0.0'].join('\n'));

  for (const l of toLines(notes, project)) {
    if (l.kind === 'title') { txt(100, y, 4, l.text, true); y -= 7; }
    else if (l.kind === 'project') { txt(100, y, H, l.text, true); y -= 6; }
    else if (l.kind === 'head') { y -= 3; txt(0, y, 3, l.text); line(0, y - 1, l.text.length * 2.6, y - 1); y -= 6; }
    else {
      const x = l.kind === 'item' ? TEXTX : REFX;
      wrapChars(l.text, l.kind === 'item' ? MAXC : MAXC - 2).forEach((r, i) => {
        if (i === 0 && l.num) txt(NUMX, y, H, l.num);
        txt(x, y, H, r);
        y -= LEAD;
      });
      y -= 1;
    }
  }
  const head = ['0', 'SECTION', '2', 'HEADER', '9', '$ACADVER', '1', 'AC1009', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES'].join('\n');
  return `${head}\n${ents.join('\n')}\n0\nENDSEC\n0\nEOF\n`;
}

export function fileBase(notes: Notes, project = '') {
  return `${notes.title.replace(' — ', ' - ')}${project ? ' - ' + project : ''}`.replace(/[\\/:*?"<>|]+/g, '').slice(0, 90);
}
