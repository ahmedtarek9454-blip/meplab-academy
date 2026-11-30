import { memberGate } from '@/lib/auth';
import { getLocale } from '@/lib/i18n';
import GeneralNotes from '@/components/GeneralNotes';
import { buildNotes, SYSTEMS, TYPES, CODES } from '@/lib/notes/generalNotes';
import { StartButton, LoginLink, StartGate } from '@/components/ServiceIntro';

export const metadata = {
  title: 'General Notes جاهزة للوحات — تكييف وحريق وصحي وكهرباء وغازات طبية | MEP LAB',
  description: 'اختار السيستم، داخلي أو خارجي، نوع المشروع والكود (سعودي، مصري، دولي) ونزّل الـ General Notes بتاعة اللوحة Word أو PDF أو DXF ببلاش.'
};

export default async function GeneralNotesPage() {
  const { gate } = await memberGate('/general-notes');
  const locale = await getLocale();
  const ar = locale === 'ar';
  const verb = { ar: 'اعمل حساب مجاني ونزّل النوتس', en: 'Create a free account and download' };
  const sample = gate ? buildNotes('hvac', 'office', 'sbc', 'internal') : null;
  const SHOWN = 7;
  const totalNotes = sample ? sample.sections.reduce((n, x) => n + x.items.length, 0) : 0;
  return (
    <>
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x pb-12 pt-12 md:pt-14">
          <div className="eyebrow">{ar ? 'أداة مجانية للمكتب الفني' : 'A free tool for the technical office'}</div>
          <h1 className="display max-w-3xl text-[2.2rem] leading-tight md:text-[3.2rem]">{ar ? 'الـ General Notes بتاعة اللوحة في دقيقة' : 'Your drawing\'s general notes in a minute'}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            {ar
              ? 'اختار السيستم (تكييف، حريق، تغذية، صرف، كوندنسيت، كهرباء، غازات طبية)، وداخلي ولا خارجي، ونوع المشروع والكود. هتطلعلك النوتس مترقمة ومتقسمة: عام، الأكواد والمواصفات، ومتطلبات نوع المشروع. نزّلها Word أو PDF، أو DXF للأوتوكاد، وحطها على اللوحة.'
              : 'Pick the system (HVAC, fire, water supply, drainage, condensate, electrical, medical gases), internal or external works, the project type and the code, and get numbered notes in sections: general, codes and standards, and the project type\'s requirements. Download as Word, PDF or DXF for AutoCAD and put them on the drawing.'}
          </p>
          {gate && (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <StartButton gate={gate} ar={ar} verb={verb} />
              <LoginLink gate={gate} ar={ar} />
            </div>
          )}
        </div>
      </section>
      {gate && sample ? (
        <>
          <section className="container-x grid gap-10 pt-12 lg:grid-cols-[1.25fr,.75fr]">
            <div>
              <h2 className="h-section">{ar ? 'مثال: تكييف، مبنى إداري، الكود السعودي' : 'Example: HVAC, office building, Saudi code'}</h2>
              <div className="mt-6 rounded-[3px] border-[1.5px] border-ink bg-white" dir="ltr">
                <div className="flex items-baseline justify-between gap-4 border-b-[1.5px] border-ink px-5 py-3">
                  <p className="font-bold tracking-wide text-ink">{sample.title}</p>
                  <p className="text-sm text-ink-mute" style={{ fontVariantNumeric: 'tabular-nums' }}>{totalNotes} notes</p>
                </div>
                <div className="px-5 py-4 text-left text-[15px] leading-7 text-ink">
                  <p className="font-bold">{sample.sections[0].title}</p>
                  <ol className="mt-2 space-y-2">
                    {sample.sections[0].items.slice(0, SHOWN).map((x, i) => (
                      <li key={i} className="grid grid-cols-[2rem,1fr] gap-2"><span className="text-ink-mute" style={{ fontVariantNumeric: 'tabular-nums' }}>{i + 1}.</span><span>{x}</span></li>
                    ))}
                  </ol>
                </div>
                <div className="border-t border-line px-5 py-3 text-left text-sm text-ink-soft">
                  {sample.sections.map((x) => `${x.title} (${x.items.length})`).join('  ·  ')}
                </div>
              </div>
              <p className="mt-2 text-sm text-ink-mute">{ar ? `أول ${SHOWN} نوتس من ${totalNotes}. الباقي بيظهر بعد الدخول` : `The first ${SHOWN} of ${totalNotes} notes. The rest appear after you sign in`}</p>
            </div>
            <div>
              <h2 className="h-section">{ar ? 'بتختار إيه' : 'What you pick'}</h2>
              <dl className="mt-6 divide-y divide-line border-y-[1.5px] border-ink">
                {([
                  [ar ? 'السيستم' : 'System', SYSTEMS.map((x) => (ar ? x.ar.replace(/ \(.*\)/, '') : x.en)).join(ar ? '، ' : ', ')],
                  [ar ? 'الأعمال' : 'Works', ar ? 'داخلي (جوه المبنى) أو خارجي (الموقع العام والشبكات)' : 'Internal (inside the building) or external (site and networks)'],
                  [ar ? 'نوع المشروع' : 'Project type', TYPES.map((x) => (ar ? x.ar : x.en)).join(ar ? '، ' : ', ')],
                  [ar ? 'الكود' : 'Code', CODES.map((x) => (ar ? x.ar.replace(/ \(.*\)/, '') : x.en.replace(/ \(.*\)/, ''))).join(ar ? '، ' : ', ')],
                  [ar ? 'الملف' : 'File', 'Word, PDF, DXF']
                ] as [string, string][]).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem,1fr] gap-4 py-3">
                    <dt className="font-bold text-ink">{k}</dt>
                    <dd className="leading-7 text-ink-soft">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 leading-7 text-ink-soft">{ar ? 'النوتس بالإنجليزي زي ما بتتكتب على اللوحات. راجعها على مواصفات مشروعك قبل الإصدار' : 'The notes are in English, as they go on drawings. Review them against your project specification before issue'}</p>
            </div>
          </section>
          <StartGate gate={gate} ar={ar} title={ar ? 'طلّع النوتس بتاعة لوحتك' : 'Get the notes for your drawing'} verb={verb} />
        </>
      ) : (
        <section className="container-x py-12">
          <GeneralNotes locale={ar ? 'ar' : 'en'} />
        </section>
      )}
    </>
  );
}
