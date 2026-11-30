import Link from 'next/link';
import { memberGate } from '@/lib/auth';
import { WHATSAPP } from '@/lib/whatsapp';
import { getLocale } from '@/lib/i18n';
import CvChecker from '@/components/CvChecker';
import { safeCourses } from '@/lib/data/courses';
import { RedlineCv } from '@/components/Redline';
import { StartButton, LoginLink, StartGate, Checks, Steps } from '@/components/ServiceIntro';

export const metadata = {
  title: 'فحص الـ CV بنظام ATS مجانًا — MEP LAB',
  description: 'افحص الـ CV بتاعك مجانًا لأي تخصص هندسي: نتيجة ATS، أقرب وظيفة ليك، والمرتب التقريبي.'
};

export default async function CvCheckPage() {
  const { gate } = await memberGate('/cv-check');
  const locale = await getLocale();
  const ar = locale === 'ar';
  const verb = { ar: 'اعمل حساب مجاني وافحص الـ CV', en: 'Create a free account and check my CV' };

  if (gate) {
    return (
      <>
        <section className="border-b-[1.5px] border-ink bg-sheet">
          <div className="container-x grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr,.9fr]">
            <div>
              <h1 className="display text-[2.4rem] leading-tight md:text-[3.4rem]">{ar ? 'فحص الـ CV بنظام ATS' : 'ATS CV Checker'}</h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-ink-soft">
                {ar
                  ? 'ارفع الـ CV وفي ثواني تعرف نسبة توافقه مع أنظمة الـ ATS، وأقرب وظيفة ليه في تخصصك الهندسي، والمرتب التقريبي في مصر والسعودية والإمارات'
                  : 'Upload your CV and in seconds see its ATS score, the closest job title in your engineering discipline and an estimated salary in Egypt, KSA and UAE'}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <StartButton gate={gate} ar={ar} verb={verb} />
                <LoginLink gate={gate} ar={ar} />
              </div>
              <p className="mt-4 text-sm text-ink-mute">{ar ? 'مجاني لأعضاء الموقع' : 'Free for members'}</p>
            </div>
            <div className="mx-auto w-full max-w-sm">
              <RedlineCv ar={ar} />
              <p className="mt-2 text-sm text-ink-mute">{ar ? 'مثال توضيحي للتعليقات اللي بتطلعلك' : 'An illustration of the comments you get'}</p>
            </div>
          </div>
        </section>

        <section className="container-x grid gap-10 pt-14 md:pt-16 lg:grid-cols-2">
          <div>
            <h2 className="h-section">{ar ? 'النتيجة فيها إيه' : 'What the result shows'}</h2>
            <div className="mt-6">
              <Checks items={ar
                ? ['درجة ATS من 100 وأهم التعديلات اللي ترفعها', 'أقرب وظيفة ليك من 35 وظيفة هندسية، والمرتب التقريبي ليها', 'ترتيبك وسط الـ CVs اللي اتفحصت لنفس الوظيفة', 'مقارنة الـ CV بإعلان وظيفة معيّن قبل ما تقدّم', 'تعديل أوتوماتيك للـ CV، والدرجة قبل وبعد، وتحميله Word']
                : ['An ATS score out of 100 and the fixes that raise it', 'Your closest role among 35 engineering roles, with an estimated salary', 'Where you stand among CVs checked for the same role', 'Your CV compared with a specific job post before you apply', 'An automatic rewrite, the score before and after, and a Word download']} />
            </div>
          </div>
          <div>
            <h2 className="h-section">{ar ? 'لو مش مهندس' : 'Not an engineer'}</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
              {ar
                ? 'الفحص شغال لأي CV بقواعد الـ ATS العامة: بيانات التواصل، الأقسام، التواريخ، الأرقام في الخبرة، وقايمة المهارات. أقرب وظيفة وتقدير المرتب للتخصصات الهندسية بس'
                : 'The check works on any CV with the general ATS rules: contact details, sections, dates, numbers in your experience and the skills list. Closest-role matching and salary estimates cover engineering fields only'}
            </p>
            <p className="mt-4 text-lg text-ink-soft">
              {ar ? 'مش عندك CV؟ ' : 'No CV yet? '}
              <Link href="/cv-builder" className="font-bold text-brand-blue underline underline-offset-4">{ar ? 'اعمله بصوتك في دقايق' : 'Build one by voice in minutes'}</Link>
            </p>
          </div>
        </section>

        <section className="container-x pt-14 md:pt-16">
          <h2 className="h-section">{ar ? 'بيمشي إزاي' : 'How it goes'}</h2>
          <Steps items={ar
            ? [['ارفع الـ CV', 'PDF أو Word أو صورة'], ['شوف النتيجة', 'الدرجة والتعليقات بتطلع في ثواني'], ['عدّله ونزّله', 'نسخة معدّلة Word جاهزة للتقديم']]
            : [['Upload your CV', 'PDF, Word or an image'], ['Read the result', 'The score and comments appear in seconds'], ['Fix and download', 'A rewritten Word version ready to send']]} />
        </section>

        <StartGate gate={gate} ar={ar} title={ar ? 'افحص الـ CV بتاعك دلوقتي' : 'Check your CV now'} verb={verb} />
      </>
    );
  }

  const data = (await safeCourses());
  return (
    <>
      <section className="relative overflow-hidden border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x relative pb-16 pt-12 text-center md:pb-20 md:pt-14">
          <h1 className="display text-[2.6rem] leading-tight md:text-[3.6rem]">{ar ? 'فحص الـ CV بنظام ATS' : 'ATS CV Checker'}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            {ar
              ? 'ارفع الـ CV وفي ثواني تعرف نسبة توافقه مع أنظمة الـ ATS، وأقرب وظيفة ليه في تخصصك الهندسي، والمرتب التقريبي في مصر والسعودية والإمارات.'
              : 'Upload your CV and in seconds see its ATS score, the closest job title in your engineering discipline and an estimated salary in Egypt, KSA and UAE.'}
          </p>
          <p className="mt-3 text-sm text-ink-soft">
            {ar ? 'مجاني لأعضاء الموقع. مش عندك CV؟ ' : 'Free for members. No CV yet? '}
            <a href="/cv-builder" className="font-bold text-brand-blue underline underline-offset-4">{ar ? 'اعمله بصوتك في دقايق' : 'Build one by voice in minutes'}</a>
          </p>
        </div>
      </section>
      <section className="container-x relative z-10 -mt-10 pb-4">
        <CvChecker locale={locale} whatsapp={WHATSAPP} courses={(data ?? []) as any}
          playerUrl={process.env.NEXT_PUBLIC_PLAYER_DOWNLOAD_URL} playerVersion={process.env.NEXT_PUBLIC_PLAYER_VERSION} facebook={process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://facebook.com/MEPLAB.EGY'} />
      </section>
    </>
  );
}
