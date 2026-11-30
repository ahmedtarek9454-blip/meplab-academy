import Link from 'next/link';
import { getLocale } from '@/lib/i18n';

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

function Card({ it, ar }: { it: Item; ar: boolean }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-bold text-ink" dir="ltr" style={{ textAlign: ar ? 'right' : 'left' }}>{it.name}</h3>
        {it.soon && <span className="shrink-0 rounded-[3px] border border-line px-2 py-0.5 text-xs text-ink-mute">{ar ? 'قريبًا' : 'Soon'}</span>}
      </div>
      <p className="mt-3 leading-7 text-ink-soft">{ar ? it.ar : it.en}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {it.tags.map((t) => <span key={t} className="rounded-[3px] bg-paper px-2 py-1 text-xs font-semibold text-ink-soft" dir="ltr">{t === 'Free' && ar ? 'مجانية' : t}</span>)}
      </div>
      {it.href && <span className="mt-5 inline-block font-bold text-brand-blue">{ar ? 'افتح ←' : 'Open →'}</span>}
    </>
  );
  return it.href
    ? <Link href={it.href} className="card block p-6 transition-colors hover:border-ink">{body}</Link>
    : <div className="card p-6 opacity-80">{body}</div>;
}

export default async function ProductsPage() {
  const ar = (await getLocale()) === 'ar';
  return (
    <>
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x pb-12 pt-12 md:pt-14">
          <div className="eyebrow">MEP LAB</div>
          <h1 className="display text-[2.3rem] leading-tight md:text-[3.2rem]">{ar ? 'منتجاتنا' : 'Our products'}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            {ar ? 'إضافات Revit وأدوات للمكتب الفني عملناها عشان نوفر وقت الشغل اليومي. استخدامها مجاني بحساب على الموقع.' : 'Revit add-ins and technical-office tools we built to save time on everyday work. Free to use with a site account.'}
          </p>
        </div>
      </section>
      <section id="add-ins" className="container-x scroll-mt-24 py-12">
        <h2 className="h-section">{ar ? 'إضافات Revit' : 'Revit add-ins'}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{ADDINS.map((it) => <Card key={it.name} it={it} ar={ar} />)}</div>
      </section>
      <section id="tools" className="scroll-mt-24 border-t-[1.5px] border-ink bg-paper">
        <div className="container-x py-12">
          <h2 className="h-section">{ar ? 'أدوات المكتب الفني' : 'Technical-office tools'}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{TOOLS.map((it) => <Card key={it.name} it={it} ar={ar} />)}</div>
        </div>
      </section>
    </>
  );
}
