import { requireMember } from '@/lib/auth';
import { getLocale } from '@/lib/i18n';
import GeneralNotes from '@/components/GeneralNotes';

export const metadata = {
  title: 'General Notes جاهزة للوحات — تكييف وحريق وصحي وكهرباء وغازات طبية | MEP LAB',
  description: 'اختار السيستم، داخلي أو خارجي، نوع المشروع والكود (سعودي، مصري، دولي) ونزّل الـ General Notes بتاعة اللوحة Word أو PDF أو DXF ببلاش.'
};

export default async function GeneralNotesPage() {
  await requireMember('/general-notes');
  const locale = await getLocale();
  const ar = locale === 'ar';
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
        </div>
      </section>
      <section className="container-x py-12">
        <GeneralNotes locale={ar ? 'ar' : 'en'} />
      </section>
    </>
  );
}
