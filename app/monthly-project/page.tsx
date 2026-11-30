import Link from 'next/link';
import { getLocale } from '@/lib/i18n';
import { requireMember } from '@/lib/auth';
import { WHATSAPP } from '@/lib/whatsapp';
import { PAY_INSTAPAY, PAY_VODAFONE_CASH } from '@/lib/pricing';
import { notFound } from 'next/navigation';
import { MONTHLY_PROJECT_LIVE, MONTHLY_OPEN } from '@/lib/data/monthlyProject';
import { notifyMonthly } from './actions';
import { TRACKS, COMING_TRACKS, GROUPS, LEVELS, TRACK_LEVELS, levelOpen, MONTH, DUE, WINNERS, MONTHLY_PRICE_EGP, STUDENT_FREE_MONTHS, FULL_MARK_DISCOUNT_PCT, PROJECT_CLASSROOM_URL } from '@/lib/data/monthlyProject';

export const metadata = {
  title: 'المشروع الشهري — اختار مسارك واشتغل على مشروع حقيقي | MEP LAB',
  description: 'كل شهر مشروع MEP حقيقي في المسار اللي تختاره: أحمال حرارية، تصميم حريق، غرفة طلمبات، تغذية مياه، صرف. متابعة وتصحيح بالدرجة، ولو طلع صح بالكامل تاخد خصم 50%. أول مشروع ببلاش.'
};

const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = (ym: string, ar: boolean) => { const [y, m] = ym.split('-').map(Number); return `${(ar ? MONTHS_AR : MONTHS_EN)[m - 1]} ${y}`; };
const dayName = (d: string, ar: boolean) => { const [y, m, day] = d.split('-').map(Number); return `${day} ${(ar ? MONTHS_AR : MONTHS_EN)[m - 1]} ${y}`; };
const freeMonthsAr = (n: number) => (n === 1 ? 'شهر' : n === 2 ? 'شهرين' : `${n} شهور`);

const Step = ({ n, h, d }: { n: number; h: string; d: string }) => (
  <li className="relative flex gap-4">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink bg-white font-bold text-ink">{n}</span>
    <div className="pt-1">
      <div className="font-bold text-ink">{h}</div>
      <div className="mt-1 leading-7 text-ink-soft">{d}</div>
    </div>
  </li>
);

export default async function MonthlyProjectPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  if (!MONTHLY_PROJECT_LIVE) notFound();
  const locale = await getLocale();
  const ar = locale === 'ar';
  const { user } = await requireMember('/monthly-project');
  const L = (x: { ar: string; en: string }) => (ar ? x.ar : x.en);
  const total = 100;
  const month = monthName(MONTH, ar);
  const wa = (text: string) => (WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}` : 'https://m.me/MEPLAB.EGY');
  /** join link: the projects' Classroom when it exists, otherwise WhatsApp with the chosen track in the message */
  const joinFor = (track?: string, level?: string) => PROJECT_CLASSROOM_URL || wa(ar
    ? `السلام عليكم، عايز أشترك في مشروع ${monthName(MONTH, true)}${track ? `، مسار ${track}` : ''}${level ? `، مستوى ${level}` : ''}. إيميل حسابي على الموقع: `
    : `Hello, I'd like to join the ${monthName(MONTH, false)} project${track ? `, ${track} track` : ''}${level ? `, ${level} level` : ''}. My site account e-mail: `);
  /** numbering follows the order on the page: group by group */
  const ORDER = GROUPS.flatMap((g) => TRACKS.filter((t) => t.group === g.id).map((t) => t.id));
  const cta = MONTHLY_OPEN ? (ar ? 'اختار مسارك وابدأ' : 'Pick your track and start') : (ar ? 'شوف المسارات وبلّغني أول ما يبدأ' : 'See the tracks and get notified');
  /** before joining opens, every start button records interest instead */
  const Notify = ({ track, level, small }: { track?: string; level?: string; small?: boolean }) => (
    <form action={notifyMonthly} className="shrink-0">
      {track && <input type="hidden" name="track" value={track} />}{level && <input type="hidden" name="level" value={level} />}
      <button className={small ? 'btn-ghost btn-sm' : 'btn-red px-6 py-3.5 text-base'}>{ar ? 'بلّغني أول ما يبدأ' : 'Notify me'}</button>
    </form>
  );

  const faq: [string, string][] = ar
    ? [
        ['لازم أكون مشترك في كورس؟', 'لأ. أي مهندس عنده حساب على الموقع يقدر يشترك، وأول مشروع ببلاش.'],
        ['أختار أنهي مستوى؟', 'Concept لو عايز تفهم التصميم من أوله. LOD 200 لو هدفك مكتب تصميم. LOD 400 لو هدفك مكتب فني و Shop drawings. وتقدر تاخد نفس المسار بمستوى أعلى الشهر اللي بعده.'],
        ['أختار أنهي مسار؟', 'اللي ناقصك في شغلك أو اللي عايز تشتغل فيه. كل شهر بتختار مسار واحد، وتقدر تغيّره الشهر اللي بعده.'],
        ['يعني إيه خصم 50%؟', `لو مشروعك طلع صح بالكامل (${100} من ${100})، الشهر اللي بعده بنص التمن.`],
        ['مين بيصحح؟', 'م/ أحمد طارق بنفسه. كل بند بياخد درجة وملاحظة مكتوبة: إيه الصح، وإيه الغلط، وكان المفروض يتعمل إزاي.'],
        ['مستواي لسه مبتدئ، ينفع؟', 'ينفع. المشروع مكتوب بخطوات واضحة، والملاحظات هي اللي بتعلّمك. المهم تسلّم.'],
        ['أقدر أوقف الاشتراك؟', 'أيوه. الدفع شهر بشهر، ومفيش أي التزام.'],
        ['أعمل إيه بالمشروع بعد ما يخلص؟', 'حطه في البورتفوليو والـ CV. ده شغل حقيقي معمول بنفس طريقة المكتب الفني، ومتصحح بدرجة.']
      ]
    : [
        ['Do I need to be in a course?', 'No. Any engineer with a site account can join, and the first project is free.'],
        ['Which level do I pick?', 'Concept to understand design from the start. LOD 200 if you aim for a design office. LOD 400 if you aim for a technical office and shop drawings. You can take the same track at a higher level the next month.'],
        ['Which track do I pick?', 'The one you are missing at work or want to move into. You pick one track a month and can change it the next month.'],
        ['What is the 50% discount?', 'If your project is fully correct (100 out of 100), your next month is half price.'],
        ['Who grades it?', 'Eng. Ahmed Tarek himself. Every item gets a score and a written note: what is right, what is wrong, and how it should have been done.'],
        ['I am still a beginner. Can I join?', 'Yes. The brief is written step by step, and the notes are what teach you. What matters is that you submit.'],
        ['Can I stop?', 'Yes. You pay month by month, with no commitment.'],
        ['What do I do with the project afterwards?', 'Put it in your portfolio and CV. It is real work done the way a technical office does it, and it is graded.']
      ];

  return (
    <>
      {/* hero */}
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x grid items-end gap-10 pb-14 pt-12 md:pb-16 md:pt-16 lg:grid-cols-[1.35fr,1fr]">
          <div>
            <div className="eyebrow">{ar ? 'المشروع الشهري' : 'The monthly project'}{!MONTHLY_OPEN && <span className="ms-2 rounded-[3px] bg-brand-blue px-2 py-0.5 text-xs text-white">{ar ? 'قريبًا' : 'Coming soon'}</span>}</div>
            <h1 className="display text-[2.3rem] leading-[1.2] md:text-[3.4rem]">
              {ar ? <>الكورس بيعلّمك البرنامج.<br />المشروع بيعلّمك الشغل.</> : <>A course teaches you the software.<br />A project teaches you the job.</>}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">
              {ar
                ? 'عايز مشروع حساب أحمال حرارية؟ تصميم حريق؟ غرفة طلمبات؟ تغذية وصرف؟ اختار المسار، واشتغل على مشروع زي اللي بيوصل المكتب الفني بالظبط. معاك متابعة طول الشهر، وفي الآخر تصحيح بالدرجة وملاحظات مكتوبة على كل بند.'
                : 'A heat load project? Fire design? A pump room? Water supply and drainage? Pick the track and work on a project exactly like the ones a technical office gets, with follow-up through the month and, at the end, a score and written notes on every item.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#tracks" className="btn-red px-6 py-3.5 text-base">{cta}</a>
            </div>
            {!MONTHLY_OPEN && <p className="mt-4 max-w-xl text-sm leading-6 text-ink-soft">{ar ? 'بنجهز ملفات المشاريع دلوقتي. دوس "بلّغني" قدام المسار والمستوى اللي يهمك، وهنبلغك أول ما يفتح.' : 'We are preparing the project files now. Tap "Notify me" next to the track and level you want and we will tell you when it opens.'}</p>}
            <p className="mt-4 text-sm text-ink-mute">
              {ar ? 'أول مشروع ببلاش' : 'First project free'} · {ar ? `وبعده ${MONTHLY_PRICE_EGP} جنيه في الشهر` : `then ${MONTHLY_PRICE_EGP} EGP a month`} · {ar ? `مشروع صح بالكامل = خصم ${FULL_MARK_DISCOUNT_PCT}%` : `a fully correct project = ${FULL_MARK_DISCOUNT_PCT}% off`}
              {!user && <> · <Link href="/signup" className="underline">{ar ? 'محتاج حساب على الموقع' : 'needs a site account'}</Link></>}
            </p>
          </div>

          {/* this month at a glance, as a drawing title block */}
          <div className="sheet overflow-hidden">
            <div className="border-b border-line bg-ink px-5 py-3 text-sm font-bold text-white">{ar ? `مشروع ${month}` : `${month} project`}</div>
            <dl className="divide-y divide-line text-[15px]">
              {[
                [ar ? 'المسارات' : 'Tracks', TRACKS.map((t) => L(t.name)).join(ar ? '، ' : ', ')],
                [ar ? 'المستويات' : 'Levels', LEVELS.map((l) => l.name).join(' · ')],
                [ar ? 'آخر معاد للتسليم' : 'Due', MONTHLY_OPEN ? dayName(DUE, ar) : (ar ? 'يتحدد مع الافتتاح' : 'Set at launch')],
                [ar ? 'التصحيح' : 'Graded out of', `${total}`],
                [ar ? `لو جبت ${total}` : `Score ${total}`, ar ? `خصم ${FULL_MARK_DISCOUNT_PCT}% على الشهر الجاي` : `${FULL_MARK_DISCOUNT_PCT}% off next month`]
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8.5rem,1fr] gap-3 px-5 py-3">
                  <dt className="text-ink-mute">{k}</dt>
                  <dd className="font-bold leading-7 text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* what you get */}
      <section className="container-x py-14">
        <h2 className="h-section">{ar ? 'هتطلع بإيه كل شهر' : 'What you get each month'}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {(ar
            ? [
                ['مشروع حقيقي في مسارك', 'مش تمرين على البرنامج. مشروع بمتطلبات وأكواد ومعاد تسليم في التخصص اللي انت اخترته.'],
                ['متابعة وتصحيح', 'تسأل وانت شغال طول الشهر. وفي الآخر درجة على كل بند، وملاحظة مكتوبة بتقولك فين الغلط وإزاي يتصلح وليه.'],
                ['شغل يتحط في الـ CV', 'آخر كل شهر عندك مشروع كامل متصحح تقدر تعرضه في الإنترفيو والبورتفوليو.']
              ]
            : [
                ['A real project in your track', 'Not a software exercise. A project with requirements, codes and a deadline, in the discipline you picked.'],
                ['Follow-up and grading', 'Ask as you work through the month. At the end: a score on each item and a written note on what is wrong, how to fix it and why.'],
                ['Work for your CV', 'Each month ends with a complete, graded project you can show in interviews and in your portfolio.']
              ]
          ).map(([h, d]) => (
            <div key={h} className="card p-6">
              <h3 className="text-xl font-bold text-ink">{h}</h3>
              <p className="mt-2 leading-7 text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* tracks */}
      <section id="tracks" className="scroll-mt-24 border-y-[1.5px] border-ink bg-paper">
        <div className="container-x py-14">
          <div className="eyebrow">{ar ? `مشاريع ${month}` : `${month} projects`}</div>
          <h2 className="h-section">{ar ? 'انت عايز مشروع في إيه؟' : 'What do you want a project in?'}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-ink-soft">{ar ? 'اختار مسار واحد ومستوى واحد للشهر ده. افتح أي مسار وشوف المطلوب والتسليم في كل مستوى قبل ما تبدأ.' : 'Pick one track and one level for this month. Open any track to see the scope and what you submit at each level before you start.'}</p>

          {sp.notified && <p className="mt-6 rounded-sheet bg-green-50 p-4 font-semibold text-green-800" role="status">{ar ? `تمام، اتسجلت. هنبلغك أول ما يفتح (${sp.notified}).` : `Done. We will tell you when it opens (${sp.notified}).`}</p>}

          {/* levels */}
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {LEVELS.map((l, i) => (
              <div key={l.id} className="sheet p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-ink" dir="ltr">{l.name}</h3>
                  <span className="text-sm text-ink-mute">{ar ? `مستوى ${i + 1}` : `Level ${i + 1}`}</span>
                </div>
                <p className="mt-1 font-bold text-brand-blue">{L(l.tag)}</p>
                <dl className="mt-4 space-y-3 text-[15px] leading-7">
                  <div><dt className="text-sm text-ink-mute">{ar ? 'هنديك' : 'We give you'}</dt><dd className="text-ink">{L(l.given)}</dd></div>
                  <div><dt className="text-sm text-ink-mute">{ar ? 'هتطلّع' : 'You produce'}</dt><dd className="text-ink">{L(l.make)}</dd></div>
                </dl>
                <p className="mt-4 border-t border-line pt-3 text-sm text-ink-soft">{L(l.fits)}</p>
              </div>
            ))}
          </div>

          {GROUPS.filter((g) => TRACKS.some((t) => t.group === g.id)).map((g) => (
          <div key={g.id} className="mt-9">
            <h3 className="mb-3 flex items-center gap-3 text-sm font-bold text-brand-blue"><span>{L(g)}</span><span className="h-px flex-1 bg-line" /></h3>
            <div className="space-y-3">
            {TRACKS.map((t, ti) => ({ t, ti })).filter(({ t }) => t.group === g.id).map(({ t }) => { const ti = ORDER.indexOf(t.id); return (
              <details key={t.id} name="track" open={ti === 0} className="group sheet overflow-hidden open:border-ink">
                <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 md:px-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink text-sm font-bold text-ink group-open:bg-ink group-open:text-white">{ti + 1}</span>
                  <span className="flex-1">
                    <span className="block text-lg font-bold text-ink">{L(t.name)}</span>
                    <span className="block text-sm text-ink-soft">{L(t.title)}</span>
                  </span>
                  <span className="hidden text-sm text-ink-mute sm:block" dir="ltr">{t.tools.join(' · ')}</span>
                  <span className="text-2xl leading-none text-ink-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="grid gap-8 border-t border-line px-5 py-6 md:px-6 lg:grid-cols-[1.35fr,1fr]">
                  <div>
                    <p className="max-w-2xl leading-8 text-ink-soft">{L(t.brief)}</p>
                    <div className="mt-6 grid gap-8 sm:grid-cols-2">
                      <div>
                        <h4 className="font-bold text-ink">{ar ? 'المطلوب منك' : 'What you do'}</h4>
                        <ol className="mt-3 space-y-2">
                          {t.scope.map((x, i) => (
                            <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="w-5 shrink-0 font-bold text-brand-blue">{i + 1}</span>{L(x)}</li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <h4 className="font-bold text-ink">{ar ? 'هتسلّم' : 'What you submit'}</h4>
                        <ul className="mt-3 space-y-2">
                          {t.deliverables.map((x, i) => (
                            <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{L(x)}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <h4 className="mt-7 font-bold text-ink">{MONTHLY_OPEN ? (ar ? 'اختار المستوى وابدأ' : 'Pick your level and start') : (ar ? 'اختار المستوى اللي يهمك' : 'Pick the level you want')}</h4>
                    <ul className="mt-3">
                      {LEVELS.map((l) => {
                        const on = levelOpen(t.id, l.id);
                        return (
                          <li key={l.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line py-3">
                            <span className="w-32 shrink-0 font-bold text-ink" dir="ltr" style={{ textAlign: ar ? 'right' : 'left' }}>{l.name}</span>
                            <span className="min-w-[12rem] flex-1 leading-7 text-ink-soft">{L(TRACK_LEVELS[t.id][l.id])}</span>
                            {!MONTHLY_OPEN
                              ? <Notify track={t.id} level={l.id} small />
                              : on
                              ? <a href={joinFor(L(t.name), l.name)} target="_blank" rel="noopener" className="btn-red btn-sm shrink-0">{ar ? 'ابدأ' : 'Start'}</a>
                              : <span className="shrink-0 rounded-[3px] border border-line px-3 py-1.5 text-sm text-ink-mute">{ar ? 'قريبًا' : 'Soon'}</span>}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-ink">{ar ? `بيتصحح إزاي (من ${total})` : `How it is graded (out of ${total})`}</h4>
                    <ul className="mt-3">
                      {t.grading.map((g, i) => (
                        <li key={i} className="border-t border-line py-2.5">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="leading-6 text-ink">{L(g)}</span>
                            <span className="shrink-0 font-bold text-ink" dir="ltr">{g.pts}</span>
                          </div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-ink" style={{ width: `${g.pts}%` }} /></div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            ); })}
            </div>
          </div>
          ))}
          {COMING_TRACKS.length > 0 && (
            <div className="mt-9 rounded-[3px] border-[1.5px] border-dashed border-ink-mute p-5">
              <div className="text-sm font-bold text-ink">{ar ? 'مسارات جاية الشهور الجاية' : 'Tracks coming in the next months'}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {COMING_TRACKS.map((t) => <span key={t.id} className="rounded-[3px] border border-line bg-white px-3 py-1.5 text-sm text-ink-soft">{L(t.name)}</span>)}
              </div>
            </div>
          )}
          {MONTHLY_OPEN && <p className="mt-6 text-sm text-ink-mute">{ar ? `آخر معاد للتسليم في كل المسارات: ${dayName(DUE, true)}.` : `Due date for every track: ${dayName(DUE, false)}.`}</p>}
        </div>
      </section>

      {/* pricing */}
      <section className="container-x py-14">
        <h2 className="h-section">{ar ? 'الاشتراك' : 'Pricing'}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card border-[1.5px] border-ink p-6">
            <div className="text-sm font-bold text-brand-blue">{ar ? 'أول مشروع' : 'First project'}</div>
            <div className="mt-2 text-3xl font-bold text-ink">{ar ? 'ببلاش' : 'Free'}</div>
            <p className="mt-3 leading-7 text-ink-soft">{ar ? 'لأي حد عنده حساب على الموقع. جرّب وشوف التصحيح بنفسك.' : 'For anyone with a site account. Try it and see the grading yourself.'}</p>
          </div>
          <div className="card p-6">
            <div className="text-sm font-bold text-brand-blue">{ar ? 'بعد كده' : 'After that'}</div>
            <div className="mt-2 text-3xl font-bold text-ink" dir="ltr" style={{ textAlign: ar ? 'right' : 'left' }}>{MONTHLY_PRICE_EGP} <span className="text-lg font-medium text-ink-soft">{ar ? 'جنيه / شهر' : 'EGP / month'}</span></div>
            <p className="mt-3 leading-7 text-ink-soft">{ar ? 'تدفع شهر بشهر، وتوقف وقت ما تحب.' : 'Pay month by month and stop whenever you like.'}</p>
          </div>
          <div className="card p-6">
            <div className="text-sm font-bold text-brand-blue">{ar ? 'مشروع صح بالكامل' : 'A fully correct project'}</div>
            <div className="mt-2 text-3xl font-bold text-ink">{ar ? `خصم ${FULL_MARK_DISCOUNT_PCT}%` : `${FULL_MARK_DISCOUNT_PCT}% off`}</div>
            <p className="mt-3 leading-7 text-ink-soft">{ar ? `لو جبت ${total} من ${total}، الشهر اللي بعده بنص التمن.` : `Score ${total} out of ${total} and your next month is half price.`}</p>
          </div>
          <div className="card p-6">
            <div className="text-sm font-bold text-brand-blue">{ar ? 'طلبة دبلومة Revit Mechanical' : 'Revit Mechanical diploma students'}</div>
            <div className="mt-2 text-3xl font-bold text-ink">{ar ? `${freeMonthsAr(STUDENT_FREE_MONTHS)} ببلاش` : `${STUDENT_FREE_MONTHS} months free`}</div>
            <p className="mt-3 leading-7 text-ink-soft">{ar ? 'مع الدبلومة، عشان تطبّق اللي اتعلمته على مشاريع حقيقية.' : 'Included with the diploma, so you apply what you learned on real projects.'}</p>
          </div>
        </div>
      </section>

      {/* how to join + top 3 (once joining is open) */}
      {MONTHLY_OPEN && <section className="border-y-[1.5px] border-ink bg-paper">
        <div className="container-x grid gap-12 py-14 md:grid-cols-2">
          <div>
            <h2 className="h-section">{ar ? 'إزاي تبدأ' : 'How to start'}</h2>
            <ol className="mt-8 space-y-6">
              {ar ? (
                <>
                  <Step n={1} h="اعمل حساب على الموقع" d="لو عندك حساب، اتخطى الخطوة دي." />
                  <Step n={2} h="اختار المسار والمستوى" d="افتح المسار، ودوس ابدأ قدام المستوى اللي عايزه (Concept أو LOD 200 أو LOD 400)، وابعت إيميل حسابك على واتساب." />
                  <Step n={3} h="ادفع، لو مش أول مشروع" d={`${MONTHLY_PRICE_EGP} جنيه إنستاباي على ${PAY_INSTAPAY} أو فودافون كاش على ${PAY_VODAFONE_CASH}، وابعت صورة التحويل.`} />
                  <Step n={4} h="استلم الداتا، واشتغل واسأل وسلّم" d="هيوصلك كود Google Classroom وعليه ملفات المشروع حسب مستواك. تسأل عليه وانت شغال، وتسلّم ملفاتك قبل آخر معاد." />
                  <Step n={5} h="استلم التصحيح" d={`درجة وملاحظات على كل بند. ولو ${total} من ${total}، الشهر الجاي بخصم ${FULL_MARK_DISCOUNT_PCT}%.`} />
                </>
              ) : (
                <>
                  <Step n={1} h="Make a site account" d="Skip this if you already have one." />
                  <Step n={2} h="Pick the track and the level" d="Open the track, tap start next to the level you want (Concept, LOD 200 or LOD 400), and send your account e-mail on WhatsApp." />
                  <Step n={3} h="Pay, unless it is your first project" d={`${MONTHLY_PRICE_EGP} EGP by InstaPay to ${PAY_INSTAPAY} or Vodafone Cash to ${PAY_VODAFONE_CASH}, then send the receipt.`} />
                  <Step n={4} h="Get the data, work, ask, submit" d="You get the Google Classroom code, with the project files for your level. Ask there as you work, and hand in your files before the due date." />
                  <Step n={5} h="Get your grading" d={`A score and notes on every item. Score ${total} out of ${total} and next month is ${FULL_MARK_DISCOUNT_PCT}% off.`} />
                </>
              )}
            </ol>
            <a href="#tracks" className="btn-red mt-8 px-6 py-3.5 text-base">{cta}</a>
          </div>

          <div>
            <h2 className="h-section">{ar ? 'أحسن 3 في الشهر' : 'Top 3 of the month'}</h2>
            {WINNERS.items.length ? (
              <>
                <p className="mt-2 text-ink-soft">{monthName(WINNERS.month, ar)}</p>
                <ol className="mt-6 space-y-3">
                  {WINNERS.items.slice(0, 3).map((w, i) => (
                    <li key={w.name} className="card flex items-center gap-4 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-bold text-white">{i + 1}</span>
                      <div className="flex-1">
                        <div className="font-bold text-ink">{w.name}</div>
                        {(w.track || w.note) && <div className="text-sm text-ink-soft">{[w.track, w.note].filter(Boolean).join(' · ')}</div>}
                      </div>
                      <span className="font-bold text-ink" dir="ltr">{w.score}/{total}</span>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <div className="mt-8 rounded-[3px] border-[1.5px] border-dashed border-ink-mute bg-white p-6">
                <p className="hand text-[1.6rem] leading-snug text-ink">{ar ? 'المكان ده لسه فاضي' : 'This spot is still empty'}</p>
                <p className="mt-2 leading-7 text-ink-soft">{ar ? `أول 3 أسماء هتظهر هنا بعد تصحيح مشروع ${month}، ومعاهم درجاتهم.` : `The first three names appear here, with their scores, once the ${month} project is graded.`}</p>
              </div>
            )}
          </div>
        </div>
      </section>}

      {/* faq */}
      <section className="container-x py-14">
        <h2 className="h-section">{ar ? 'أسئلة بتتسأل' : 'Questions'}</h2>
        <div className="mt-8 grid gap-x-10 md:grid-cols-2">
          {faq.map(([q, a]) => (
            <details key={q} className="group border-t border-line py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                {q}<span className="text-xl text-ink-mute transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 leading-7 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
