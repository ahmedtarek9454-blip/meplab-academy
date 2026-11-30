import Link from 'next/link';
import { getLocale } from '@/lib/i18n';
import { getSession } from '@/lib/auth';
import { WHATSAPP } from '@/lib/whatsapp';
import { PAY_INSTAPAY, PAY_VODAFONE_CASH } from '@/lib/pricing';
import { CURRENT, WINNERS, MONTHLY_PRICE_EGP, STUDENT_FREE_MONTHS, PROJECT_CLASSROOM_URL } from '@/lib/data/monthlyProject';

export const metadata = {
  title: 'المشروع الشهري — مشروع حقيقي كل شهر وتصحيح بالدرجة | MEP LAB',
  description: 'كل شهر مشروع MEP حقيقي: تسلّمه، يتصحح بدرجة وملاحظات، وأحسن 3 بيتعرضوا على الموقع. أول مشروع ببلاش.'
};

const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function monthName(ym: string, ar: boolean) {
  const [y, m] = ym.split('-').map(Number);
  return `${(ar ? MONTHS_AR : MONTHS_EN)[m - 1]} ${y}`;
}
function dayName(d: string, ar: boolean) {
  const [y, m, day] = d.split('-').map(Number);
  return ar ? `${day} ${MONTHS_AR[m - 1]} ${y}` : `${day} ${MONTHS_EN[m - 1]} ${y}`;
}

export default async function MonthlyProjectPage() {
  const locale = await getLocale();
  const ar = locale === 'ar';
  const { user } = await getSession();
  const p = CURRENT;
  const L = (x: { ar: string; en: string }) => (ar ? x.ar : x.en);

  const joinMsg = ar
    ? `السلام عليكم، عايز أشترك في المشروع الشهري (${monthName(p.month, true)}). إيميل حسابي: `
    : `Hello, I'd like to join the monthly project (${monthName(p.month, false)}). My account e-mail: `;
  const joinHref = PROJECT_CLASSROOM_URL || (WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(joinMsg)}` : 'https://m.me/MEPLAB.EGY');
  const total = p.grading.reduce((s, g) => s + g.pts, 0);

  return (
    <>
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x pb-14 pt-12 md:pb-16 md:pt-14">
          <div className="eyebrow">{ar ? `مشروع ${monthName(p.month, true)}` : `${monthName(p.month, false)} project`}</div>
          <h1 className="display max-w-3xl text-[2.2rem] leading-tight md:text-[3.2rem]">{ar ? 'مشروع حقيقي كل شهر، وتصحيح بالدرجة والملاحظات' : 'A real project every month, graded with notes'}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-soft">
            {ar
              ? 'الكورس بيعلّمك الأداة، والمشروع بيعلّمك الشغل. كل شهر مشروع زي اللي بيجي المكتب الفني: تسلّمه، أصححه بنفسي بدرجة وملاحظات على كل جزء، وأحسن 3 بيتعرضوا هنا باسمهم.'
              : 'A course teaches you the tool; a project teaches you the job. Every month, a project like the ones a technical office gets: you submit it, I grade every part myself with notes, and the top 3 are shown here by name.'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={joinHref} target="_blank" rel="noopener" className="btn-red px-6 py-3.5 text-base">{ar ? 'اشترك في مشروع الشهر' : "Join this month's project"}</a>
            <a href="#brief" className="btn-ghost px-6 py-3.5 text-base">{ar ? 'شوف المشروع' : 'See the project'}</a>
          </div>
          {!user && <p className="mt-4 text-sm text-ink-mute">{ar ? <>محتاج <Link href="/signup" className="underline">حساب على الموقع</Link> عشان التسليم والدرجة يتسجلوا باسمك.</> : <>You need <Link href="/signup" className="underline">an account</Link> so your submission and grade are recorded under your name.</>}</p>}
        </div>
      </section>

      <section className="container-x grid gap-5 py-12 md:grid-cols-3">
        {[
          { h: ar ? 'أول مشروع ببلاش' : 'First project free', d: ar ? 'لأي حد عنده حساب على الموقع.' : 'For anyone with a site account.' },
          { h: ar ? `${MONTHLY_PRICE_EGP} جنيه في الشهر` : `${MONTHLY_PRICE_EGP} EGP a month`, d: ar ? 'بعد أول مشروع. تدفع شهر بشهر وتوقف وقت ما تحب.' : 'After the first project. Pay month by month, stop any time.' },
          { h: ar ? `طلبة الدبلومة: ${STUDENT_FREE_MONTHS === 1 ? 'شهر' : STUDENT_FREE_MONTHS === 2 ? 'شهرين' : `${STUDENT_FREE_MONTHS} شهور`} ببلاش` : `Diploma students: ${STUDENT_FREE_MONTHS} months free`, d: ar ? 'لو مشترك في دبلومة Revit Mechanical.' : 'If you are in the Revit Mechanical diploma.' }
        ].map((x) => (
          <div key={x.h} className="card p-6">
            <h2 className="text-xl font-bold text-ink">{x.h}</h2>
            <p className="mt-2 leading-7 text-ink-soft">{x.d}</p>
          </div>
        ))}
      </section>

      <section id="brief" className="scroll-mt-24 border-y-[1.5px] border-ink bg-paper">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.3fr,1fr]">
          <div>
            <div className="eyebrow">{ar ? 'المشروع' : 'The project'}</div>
            <h2 className="display text-3xl">{L(p.title)}</h2>
            <p className="mt-4 max-w-2xl leading-8 text-ink-soft">{L(p.brief)}</p>

            <h3 className="mt-8 text-lg font-bold text-ink">{ar ? 'المطلوب' : 'Scope'}</h3>
            <ul className="mt-3 space-y-2">
              {p.scope.map((s, i) => <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{L(s)}</li>)}
            </ul>

            <h3 className="mt-8 text-lg font-bold text-ink">{ar ? 'هتسلّم' : 'You submit'}</h3>
            <ul className="mt-3 space-y-2">
              {p.deliverables.map((s, i) => <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{L(s)}</li>)}
            </ul>
            <p className="mt-6 text-sm text-ink-mute" dir="ltr" style={{ textAlign: ar ? 'right' : 'left' }}>{p.tools.join(' · ')}</p>
          </div>

          <div>
            <div className="card p-6">
              <div className="text-sm font-bold text-brand-blue">{ar ? 'آخر معاد للتسليم' : 'Due'}</div>
              <div className="mt-1 text-2xl font-bold text-ink">{dayName(p.due, ar)}</div>
              <h3 className="mt-6 text-lg font-bold text-ink">{ar ? `التصحيح (من ${total})` : `Grading (out of ${total})`}</h3>
              <ul className="mt-3">
                {p.grading.map((g, i) => (
                  <li key={i} className="flex items-baseline justify-between gap-4 border-t border-line py-2.5">
                    <span className="leading-6 text-ink-soft">{L(g)}</span>
                    <span className="shrink-0 font-bold text-ink" dir="ltr">{g.pts}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-ink-mute">{ar ? 'كل تسليم بيرجعلك بالدرجة وملاحظات مكتوبة على كل بند.' : 'Every submission comes back with a score and written notes on each item.'}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 py-14 md:grid-cols-2">
        <div>
          <h2 className="display text-3xl">{ar ? 'إزاي تشترك' : 'How to join'}</h2>
          <ol className="mt-6 space-y-4">
            {(ar
              ? ['اعمل حساب على الموقع لو مش عندك.', 'اضغط "اشترك في مشروع الشهر" وابعت إيميل حسابك.', `أول مشروع ببلاش. بعده ادفع ${MONTHLY_PRICE_EGP} جنيه إنستاباي على ${PAY_INSTAPAY} أو فودافون كاش على ${PAY_VODAFONE_CASH} وابعت صورة التحويل.`, 'هيوصلك كود الـ Classroom، وتسلّم ملفاتك عليه قبل آخر معاد.']
              : ['Make a site account if you do not have one.', 'Tap "Join this month\'s project" and send your account e-mail.', `The first project is free. After it, pay ${MONTHLY_PRICE_EGP} EGP by InstaPay to ${PAY_INSTAPAY} or Vodafone Cash to ${PAY_VODAFONE_CASH} and send the receipt.`, 'You get the Classroom code and hand in your files there before the due date.']
            ).map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink text-sm font-bold">{i + 1}</span>
                <span className="pt-0.5 leading-7 text-ink-soft">{s}</span>
              </li>
            ))}
          </ol>
          <a href={joinHref} target="_blank" rel="noopener" className="btn-red mt-6">{ar ? 'اشترك في مشروع الشهر' : "Join this month's project"}</a>
        </div>

        <div>
          <h2 className="display text-3xl">{ar ? 'أحسن 3' : 'Top 3'}</h2>
          {WINNERS.items.length ? (
            <>
              <p className="mt-2 text-ink-soft">{monthName(WINNERS.month, ar)}</p>
              <ol className="mt-6 space-y-3">
                {WINNERS.items.slice(0, 3).map((w, i) => (
                  <li key={w.name} className="card flex items-center gap-4 p-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                    <div className="flex-1">
                      <div className="font-bold text-ink">{w.name}</div>
                      {w.note && <div className="text-sm text-ink-soft">{w.note}</div>}
                    </div>
                    <span className="font-bold text-ink" dir="ltr">{w.score}/{total}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <div className="mt-6 rounded-[3px] border-[1.5px] border-dashed border-ink-mute p-6 leading-7 text-ink-soft">
              {ar ? `أول 3 هيتعرضوا هنا بعد تصحيح مشروع ${monthName(p.month, true)}. ممكن يكون اسمك.` : `The first top 3 appear here once the ${monthName(p.month, false)} project is graded. It could be you.`}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
