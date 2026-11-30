import Link from 'next/link';
import { getLocale } from '@/lib/i18n';
import { buildNotes } from '@/lib/notes/generalNotes';

export const metadata = {
  title: 'منتجاتنا — إضافات Revit وأدوات المكتب الفني | MEP LAB',
  description: 'إضافات Revit مجانية لمهندسي MEP و BIM (AT Tools)، وأدوات للمكتب الفني زي مولّد الـ General Notes.'
};

type Item = { href?: string; name: string; ar: string; en: string; tags: string[]; soon?: boolean };

const ADDINS: Item[] = [
  { href: '/at-tools', name: 'AT Tools for Revit', ar: 'فلاتر وألوان الأنظمة، الـ Views والشيتات، فحص التوصيلات، تصدير Navisworks، الحصر، الـ Sleeves، الميول، التاجات، العزل والـ Supports.', en: 'System filters and colours, views and sheets, connection checks, Navisworks export, quantities, sleeves, slopes, tags, insulation and supports.', tags: ['Revit 2024–2027', 'Free'] },
  { name: 'AT Export', ar: 'تصدير الشيتات والـ Views دفعة واحدة PDF و DWG، بتسمية من البراميترات، وفولدر لكل فورمات.', en: 'Batch export of sheets and views to PDF and DWG, named from parameters, one folder per format.', tags: ['Revit 2022–2027'], soon: true },
  { name: 'Family Manager', ar: 'تصدير كل الـ Families من الموديل بأسماء مرتبة، وتحميلها كلها مرة واحدة.', en: 'Export every family from the model with tidy names, and load them all back at once.', tags: ['Revit'], soon: true }
];

const TOOLS: Item[] = [
  { href: '/general-notes', name: 'General Notes', ar: 'نوتس اللوحات لـ 7 أنظمة (تكييف، حريق، تغذية، صرف، كوندنسيت، كهرباء، غازات طبية)، داخلي أو خارجي، بالكود السعودي أو المصري أو الدولي. تنزل Word و PDF و DXF.', en: 'Drawing notes for 7 systems (HVAC, fire, water supply, drainage, condensate, electrical, medical gases), internal or external works, Saudi, Egyptian or international codes. Word, PDF and DXF.', tags: ['Word', 'PDF', 'DXF'] }
];

export default async function ProductsPage() {
  const ar = (await getLocale()) === 'ar';
  const at = ADDINS[0], soon = ADDINS.filter((x) => x.soon), gn = TOOLS[0];
  const notes = buildNotes('drainage', 'residential', 'ecp', 'internal').sections[0].items.slice(0, 4);
  const start = { textAlign: ar ? 'right' : 'left' } as const;
  const open = <span className="mt-5 inline-block font-bold text-brand-blue underline underline-offset-4">{ar ? 'افتح الصفحة' : 'Open the page'}</span>;
  return (
    <>
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x pb-12 pt-12 md:pt-14">
          <h1 className="display text-[2.3rem] leading-tight md:text-[3.2rem]">{ar ? 'منتجاتنا' : 'Our products'}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            {ar ? 'إضافات Revit وأدوات للمكتب الفني عملناها عشان نوفر وقت الشغل اليومي. استخدامها مجاني بحساب على الموقع' : 'Revit add-ins and technical-office tools we built to save time on everyday work. Free to use with a site account'}
          </p>
        </div>
      </section>

      <section id="add-ins" className="container-x scroll-mt-24 py-12">
        <h2 className="h-section">{ar ? 'إضافات Revit' : 'Revit add-ins'}</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr,.7fr]">
          <Link href={at.href!} className="grid overflow-hidden rounded-[3px] border-[1.5px] border-ink bg-white transition-colors hover:bg-paper md:grid-cols-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/at-tools/poster.jpg" alt={ar ? 'AT Tools جوه Revit' : 'AT Tools inside Revit'} className="h-full min-h-[12rem] w-full border-b border-line object-cover md:border-b-0 md:border-e" />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-ink" dir="ltr" style={start}>{at.name}</h3>
              <p className="mt-3 leading-7 text-ink-soft">{ar ? at.ar : at.en}</p>
              <p className="mt-3 text-sm text-ink-mute">{ar ? 'مجانية' : 'Free'} · <bdi dir="ltr">Revit 2024–2027</bdi></p>
              {open}
            </div>
          </Link>
          <div className="rounded-[3px] border border-line bg-white">
            <p className="border-b border-line px-5 py-3 text-sm font-bold text-ink-mute">{ar ? 'قريبًا' : 'Coming soon'}</p>
            <ul className="divide-y divide-line">
              {soon.map((it) => (
                <li key={it.name} className="px-5 py-4">
                  <h3 className="text-lg font-bold text-ink" dir="ltr" style={start}>{it.name}</h3>
                  <p className="mt-1 leading-7 text-ink-soft">{ar ? it.ar : it.en}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="tools" className="scroll-mt-24 border-t-[1.5px] border-ink bg-paper">
        <div className="container-x py-12">
          <h2 className="h-section">{ar ? 'أدوات المكتب الفني' : 'Technical-office tools'}</h2>
          <Link href={gn.href!} className="mt-8 grid rounded-[3px] border-[1.5px] border-ink bg-white transition-colors hover:bg-sheet lg:grid-cols-[.8fr,1.2fr]">
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-ink" dir="ltr" style={start}>{gn.name}</h3>
              <p className="mt-3 leading-7 text-ink-soft">{ar ? gn.ar : gn.en}</p>
              {open}
            </div>
            <div className="border-t border-line p-6 md:p-8 lg:border-s lg:border-t-0" dir="ltr">
              <p className="text-left text-sm font-bold text-ink">DRAINAGE — GENERAL NOTES</p>
              <ol className="mt-2 space-y-2 text-left text-sm leading-6 text-ink-soft">
                {notes.map((x, i) => <li key={i} className="grid grid-cols-[1.5rem,1fr] gap-2"><span className="text-ink-mute">{i + 1}.</span><span>{x}</span></li>)}
              </ol>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
