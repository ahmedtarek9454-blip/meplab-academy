'use client';
import { useMemo, useState } from 'react';
import { SYSTEMS, SCOPES, TYPES, CODES, buildNotes, type Sys, type PType, type Code, type Scope } from '@/lib/notes/generalNotes';
import { track } from '@/lib/stats/track';
import { notesPdf, notesDxf, fileBase } from '@/lib/notes/export';

type Loc = 'ar' | 'en';

/** numbered lines: a reference line ("— ...") and the lead-in sentence keep no number */
function numbered(items: string[]) {
  let n = 0;
  return items.map((t) => (t.startsWith('— ') || t.endsWith(':') ? { n: 0, t } : { n: ++n, t }));
}

export default function GeneralNotes({ locale }: { locale: Loc }) {
  const ar = locale === 'ar';
  const [sys, setSys] = useState<Sys>('hvac');
  const [scope, setScope] = useState<Scope>('internal');
  const [type, setType] = useState<PType>('office');
  const [code, setCode] = useState<Code>('sbc');
  const [project, setProject] = useState('');
  const [copied, setCopied] = useState(false);
  const notes = useMemo(() => buildNotes(sys, type, code, scope), [sys, type, code, scope]);

  function asText() {
    const out = [notes.title, project ? `PROJECT: ${project}` : '', ''];
    notes.sections.forEach((s, si) => {
      out.push(`${si + 1}. ${s.title}`);
      numbered(s.items).forEach((l) => out.push(l.n ? `   ${si + 1}.${l.n}  ${l.t}` : `        ${l.t}`));
      out.push('');
    });
    return out.filter((l, i) => l || i > 1).join('\n');
  }

  async function copy() {
    try { await navigator.clipboard.writeText(asText()); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
    track('notes_copy', { sys, type, code, scope });
  }

  async function word() {
    track('notes_word', { sys, type, code, scope });
    const D: any = await import('docx');
    const { Document, Packer, Paragraph, TextRun, AlignmentType } = D;
    const font = 'Arial';
    const kids: any[] = [
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: notes.title, font, size: 28, bold: true })] })
    ];
    if (project) kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [new TextRun({ text: `PROJECT: ${project}`, font, size: 20 })] }));
    notes.sections.forEach((s, si) => {
      kids.push(new Paragraph({ spacing: { before: 240, after: 100 }, children: [new TextRun({ text: `${si + 1}. ${s.title}`, font, size: 22, bold: true, underline: {} })] }));
      numbered(s.items).forEach((l) => {
        kids.push(new Paragraph({
          spacing: { after: 60 },
          indent: l.n ? { left: 680, hanging: 520 } : { left: 900 },
          children: [new TextRun({ text: l.n ? `${si + 1}.${l.n}\t${l.t}` : l.t, font, size: 19 })],
          tabStops: [{ type: 'left', position: 680 }]
        }));
      });
    });
    const doc = new Document({ sections: [{ properties: { page: { margin: { top: 1000, bottom: 1000, left: 1000, right: 1000 } } }, children: kids }] });
    const blob = await Packer.toBlob(doc);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${notes.title.replace(' — ', ' - ')}${project ? ' - ' + project : ''}`.replace(/[\\/:*?"<>|]+/g, '').slice(0, 90) + '.docx';
    a.click();
  }

  function save(blob: Blob, ext: string) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${fileBase(notes, project)}.${ext}`;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function pdf() { track('notes_pdf', { sys, type, code, scope }); save(new Blob([notesPdf(notes, project) as BlobPart], { type: 'application/pdf' }), 'pdf'); }
  function dxf() { track('notes_dxf', { sys, type, code, scope }); save(new Blob([notesDxf(notes, project)], { type: 'application/dxf' }), 'dxf'); }

  const Pick = <T extends string,>({ label, value, set, opts }: { label: string; value: T; set: (v: any) => void; opts: { id: T; ar: string; en: string }[] }) => (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {opts.map((o) => (
          <button key={o.id} type="button" onClick={() => set(o.id)} aria-pressed={value === o.id}
            className={`rounded-[3px] border-[1.5px] px-3 py-2 text-sm transition-colors ${value === o.id ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink-soft hover:border-ink hover:text-ink'}`}>
            {ar ? o.ar : o.en}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem),1fr]">
      <div className="space-y-6">
        <Pick label={ar ? 'السيستم' : 'System'} value={sys} set={setSys} opts={SYSTEMS} />
        <Pick label={ar ? 'الأعمال' : 'Works'} value={scope} set={setScope} opts={SCOPES} />
        <Pick label={ar ? 'نوع المشروع' : 'Project type'} value={type} set={setType} opts={TYPES} />
        <Pick label={ar ? 'الكود' : 'Code'} value={code} set={setCode} opts={CODES} />
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-ink">{ar ? 'اسم المشروع (اختياري)' : 'Project name (optional)'}</span>
          <input className="input" dir="ltr" value={project} onChange={(e) => setProject(e.target.value.slice(0, 80))} placeholder="e.g. Al Noor Tower" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={word} className="btn-red">{ar ? 'نزّل Word' : 'Download Word'}</button>
          <button type="button" onClick={pdf} className="btn-ghost">PDF</button>
          <button type="button" onClick={dxf} className="btn-ghost" title={ar ? 'للأوتوكاد' : 'For AutoCAD'}>DXF</button>
          <button type="button" onClick={copy} className="btn-ghost">{copied ? (ar ? 'اتنسخ' : 'Copied') : (ar ? 'انسخ النص' : 'Copy text')}</button>
        </div>
        <p className="text-sm leading-6 text-ink-mute">{ar ? 'الـ DXF بيفتح على أي أوتوكاد: نصوص على لير G-NOTES بارتفاع 2.5 مم، اعملها Copy وحطها على اللوحة. ' : 'The DXF opens in any AutoCAD: text on layer G-NOTES, 2.5 mm high; copy it onto your drawing. '}{ar ? 'القيم دي القيم المعتادة. راجعها على مواصفات مشروعك قبل ما تحطها على اللوحة.' : 'These are typical values. Check them against your project specification before they go on the drawing.'}</p>
      </div>

      <div className="sheet p-6 md:p-8" dir="ltr">
        <h2 className="text-center text-lg font-bold tracking-wide text-ink">{notes.title}</h2>
        {project && <p className="mt-1 text-center text-sm text-ink-soft">PROJECT: {project}</p>}
        {notes.sections.map((s, si) => (
          <div key={s.title} className="mt-6">
            <h3 className="font-bold text-ink underline">{si + 1}. {s.title}</h3>
            <ol className="mt-2 space-y-1.5 text-[14px] leading-6 text-ink-soft">
              {numbered(s.items).map((l, i) => (
                <li key={i} className={`flex gap-3 ${l.n ? '' : 'ps-12'}`}>
                  {l.n ? <span className="w-9 shrink-0 font-semibold text-ink">{si + 1}.{l.n}</span> : null}
                  <span>{l.t}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
