import { memberGate } from '@/lib/auth';
import Link from 'next/link';
import { getLocale } from '@/lib/i18n';
import CvBuilder from '@/components/CvBuilder';
import { StartButton, LoginLink, StartGate, Checks, Steps } from '@/components/ServiceIntro';

export const metadata = {
  title: 'اعمل CV بصوتك مجانًا — MEP LAB',
  description: 'مش عندك CV؟ احكي خبرتك بصوتك أو اكتبها، واختار اللي عملته من قايمة جاهزة لتخصصك، وخد CV إنجليزي متوافق مع ATS تنزّله Word أو PDF.'
};

export default async function CvBuilderPage() {
  const { gate } = await memberGate('/cv-builder');
  const locale = await getLocale();
  const ar = locale === 'ar';
  const verb = { ar: 'اعمل حساب مجاني وابدأ الـ CV', en: 'Create a free account and build my CV' };

  if (gate) {
    return (
      <>
        <section className="border-b-[1.5px] border-ink bg-sheet">
          <div className="container-x py-12 md:py-16">
            <h1 className="display max-w-3xl text-[2.4rem] leading-tight md:text-[3.4rem]">{ar ? 'مش عندك CV؟ احكيلنا' : 'No CV yet? Just tell us'}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
              {ar
                ? 'اتكلم عن شغلك بصوتك أو اكتبه، وعلّم على المهام اللي عملتها من قايمة جاهزة لتخصصك. هنرتّبهم في CV إنجليزي متوافق مع ATS، وتنزّله Word أو PDF'
                : 'Talk about your work or type it, and tick the tasks you did from a ready list for your field. We turn it into an ATS-friendly English CV you can download as Word or PDF'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <StartButton gate={gate} ar={ar} verb={verb} />
              <LoginLink gate={gate} ar={ar} />
            </div>
          </div>
        </section>

        <section className="container-x pt-14 md:pt-16">
          <h2 className="h-section">{ar ? 'بيمشي إزاي' : 'How it goes'}</h2>
          <Steps items={ar
            ? [['احكي أو اكتب', 'خبرتك بالعربي زي ما بتحكيها، وإحنا بنحوّلها لإنجليزي'], ['علّم على اللي عملته', 'قايمة مهام جاهزة لتخصصك تختار منها'], ['نزّل الـ CV', 'Word أو PDF، ومعاه نتيجة الـ ATS وأقرب وظيفة']]
            : [['Talk or type', 'Your experience in your own words, turned into English'], ['Tick what you did', 'A ready task list for your field to pick from'], ['Download the CV', 'Word or PDF, with its ATS score and closest role']]} />
        </section>

        <section className="container-x grid gap-10 pt-14 md:pt-16 lg:grid-cols-2">
          <div>
            <h2 className="h-section">{ar ? 'هتطلع بإيه' : 'What you leave with'}</h2>
            <div className="mt-6">
              <Checks items={ar
                ? ['CV إنجليزي متوافق مع أنظمة الـ ATS', 'تحميل Word و PDF', 'نتيجة ATS وأقرب وظيفة للـ CV اللي اتعمل', 'تقدر تعدّل أي سطر قبل ما تنزّله']
                : ['An English CV that ATS systems can read', 'Word and PDF downloads', 'The ATS score and closest role for the CV you built', 'Every line stays editable before you download']} />
            </div>
          </div>
          <div>
            <h2 className="h-section">{ar ? 'عندك CV بالفعل' : 'Already have a CV'}</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
              {ar ? 'افحصه الأول وشوف درجته، وبعدها قرر تعدّله ولا تعمله من الأول. ' : 'Check it first and see its score, then decide whether to fix it or start over. '}
              <Link href="/cv-check" className="font-bold text-brand-blue underline underline-offset-4">{ar ? 'فحص الـ CV' : 'CV check'}</Link>
            </p>
          </div>
        </section>

        <StartGate gate={gate} ar={ar} title={ar ? 'اعمل الـ CV بتاعك دلوقتي' : 'Build your CV now'} verb={verb} />
      </>
    );
  }
  return (
    <>
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x pb-16 pt-12 text-center md:pb-20 md:pt-14">
          <h1 className="display text-[2.4rem] leading-tight md:text-[3.6rem]">{ar ? 'مش عندك CV؟ احكيلنا' : 'No CV yet? Just tell us'}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            {ar
              ? 'اتكلم عن شغلك بصوتك أو اكتبه، وعلّم على المهام اللي عملتها من قايمة جاهزة لتخصصك. هنرتّبهم في CV إنجليزي متوافق مع ATS، وتنزّله Word أو PDF.'
              : 'Talk about your work or type it, and tick the tasks you did from a ready list for your field. We turn it into an ATS-friendly English CV you can download as Word or PDF.'}
          </p>
          <p className="mt-3 text-sm text-ink-soft">
            {ar ? 'عندك CV بالفعل؟ ' : 'Already have a CV? '}
            <Link href="/cv-check" className="font-bold text-brand-blue underline underline-offset-4">{ar ? 'افحصه هنا' : 'Check it here'}</Link>
          </p>
        </div>
      </section>
      <section className="container-x relative z-10 -mt-10 max-w-5xl pb-16">
        <CvBuilder locale={locale} />
      </section>
    </>
  );
}
