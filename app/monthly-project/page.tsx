import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocale } from '@/lib/i18n';
import { memberGate } from '@/lib/auth';
import ContactButtons from '@/components/ContactButtons';
import { notifyMonthly, bookSeat } from './actions';
import { seatsTaken, myBooking, groupUrl, type Booking } from '@/lib/monthly/bookings';
import {
  MONTHLY_PROJECT_LIVE, ALL_TRACKS, LEVELS, TRACK_LEVELS, COHORT, BOOKING_SOURCES, bookingState,
  MONTHLY_PRICE_EGP, FULL_MARK_DISCOUNT_PCT, STUDENT_FREE_MONTHS, PROJECT_CLASSROOM_URL
} from '@/lib/data/monthlyProject';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'المشروع الشهري: غرفة طلمبات حريق حقيقية، الشهر ده ببلاش | MEP LAB',
  description: 'مشروع غرفة طلمبات حريق على Revit، متصحح بالأحمر بند بند وبدرجة من 100. الشهر ده ببلاش والأماكن محدودة.'
};

const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS_AR = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** "الجمعة 25 ديسمبر" from YYYY-MM-DD (or an ISO time; the Cairo date is the first 10 chars) */
const day = (iso: string, ar: boolean, weekday = true) => {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
  return `${weekday ? (ar ? DAYS_AR : DAYS_EN)[wd] + ' ' : ''}${d} ${(ar ? MONTHS_AR : MONTHS_EN)[m - 1]}`;
};

export default async function MonthlyProjectPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  if (!MONTHLY_PROJECT_LIVE) notFound();
  const sp = await searchParams;
  const locale = await getLocale();
  const ar = locale === 'ar';
  const L = (x: { ar: string; en: string }) => (ar ? x.ar : x.en);
  const { user, gate } = await memberGate('/monthly-project#book');

  const t = ALL_TRACKS.find((x) => x.id === COHORT.trackId)!;
  const levels = LEVELS.filter((l) => COHORT.levels.includes(l.id));
  const state = bookingState();
  let taken: number | null = null;
  let mine: Booking | null = null;
  try {
    taken = await seatsTaken();
    if (user) mine = await myBooking(user.id);
  } catch {
    taken = null;
  }
  /** only for people who hold a seat */
  const group = mine?.status === 'seat' ? await groupUrl().catch(() => null) : null;
  const left = taken == null ? null : Math.max(0, COHORT.seats - taken);
  const full = left === 0;
  /** the seat count is never shown (Hamada, 21 Dec 2026); only a 'few left' note near the end */
  const almostFull = left != null && left > 0 && left <= 10;
  const opensAt = `${day(COHORT.opensAt, ar)} ${ar ? 'الساعة 8 بالليل بتوقيت القاهرة' : 'at 8 PM Cairo time'}`;

  const timeline: [string, string, string][] = [
    [COHORT.opensAt, ar ? 'التسجيل يفتح' : 'Booking opens', ar ? '8 بالليل، والأماكن بالأسبقية' : '8 PM, first come first served'],
    ...(COHORT.closesAt ? [[COHORT.closesAt, ar ? 'التسجيل يقفل' : 'Booking closes', ar ? 'أو لما الأماكن تخلص' : 'or when the seats are gone'] as [string, string, string]] : []),
    [COHORT.start, ar ? 'الملفات تنزل والشغل يبدأ' : 'Files out, work starts', ar ? 'على Google Classroom' : 'On Google Classroom'],
    [COHORT.conceptDue, ar ? 'تسليم الـ Concept' : 'Concept due', ar ? 'الفيدباك بيرجع في خلال يومين' : 'Feedback within two days'],
    [COHORT.lod200Due, ar ? 'تسليم LOD 200' : 'LOD 200 due', ar ? 'التسليم النهائي' : 'Final submission'],
    [COHORT.results, ar ? 'النتايج وأحسن 3' : 'Results and top 3', ar ? 'درجة من 100 وملاحظات مكتوبة' : 'A score out of 100 and written notes'],
    [COHORT.nextMonth, ar ? 'الشهر اللي بعده' : 'Next month', ar ? `${MONTHLY_PRICE_EGP} جنيه، واختيار المسار يفتح` : `${MONTHLY_PRICE_EGP} EGP, more tracks open`]
  ];

  const conditions = ar
    ? [
        'حساب على meplab.net بياناته كاملة: الاسم، الواتساب، القسم، الجامعة، سنة التخرج.',
        `Revit ${COHORT.revit} أو أحدث. الموديل معمول على ${COHORT.revit} ومش هيفتح على نسخة أقدم.`,
        'تكون عارف أساسيات الحريق: الطلمبات والجوكي والمحابس وقراءة منحنى الطلمبة.',
        `تدخل الكلاس على Google Classroom في خلال ${COHORT.classroomHours} ساعة من الحجز، وإلا المكان يروح لأول واحد في قايمة الانتظار.`,
        'المشروع فردي: كل واحد يسلّم شغله هو بس.',
        'حجز واحد لكل شخص. أكتر من حساب لنفس الشخص بيتشال من الكل.'
      ]
    : [
        'A meplab.net account with complete details: name, WhatsApp, department, university, graduation year.',
        `Revit ${COHORT.revit} or newer. The model is built in ${COHORT.revit} and will not open in older versions.`,
        'Fire-fighting basics: pumps, jockey, valves and reading a pump curve.',
        `Join the Google Classroom within ${COHORT.classroomHours} hours of booking, or the seat goes to the first person on the waiting list.`,
        'The project is individual: everyone submits their own work.',
        'One booking per person. Several accounts for one person are all removed.'
      ];
  const rules = ar
    ? [
        'ملف منقول أو متشابه مع مشترك تاني: الاتنين بيتشالوا.',
        'ممنوع نشر ملف الـ Revit أو الـ CAD الأصلي أو بيعه أو رفعه في أي مكان.',
        'الذكاء الاصطناعي مسموح للفهم والمراجعة، بس الحسابات تبقى بخطواتها وانت فاهمها.',
        'التسليم بعد الميعاد مش بيتصحح، والمكان اللي مسلّمش الـ Concept بيروح لقايمة الانتظار.',
        'الأسئلة التقنية جوه الكلاس عشان الكل يستفيد، مش على الخاص.',
        'تقدر تنشر صور شغلك على لينكدإن والبورتفوليو، بشرط تكتب إنه من المشروع الشهري لـ MEP LAB.',
        'MEP LAB ممكن تعرض شغل أحسن 3 بالاسم، والغلطات من غير اسم صاحبها. اللي مش عايز اسمه يظهر يكتب ده مع التسليم.'
      ]
    : [
        'Copied work, or work matching another participant: both are removed.',
        'Do not share, sell or upload the original Revit or CAD files anywhere.',
        'AI is fine for understanding and checking, but the calculations must show their steps and you must understand them.',
        'Late submissions are not graded, and a seat with no Concept submission goes to the waiting list.',
        'Technical questions go in the class, so everyone benefits, not in private.',
        'You can post your work on LinkedIn and in your portfolio, saying it is from the MEP LAB monthly project.',
        'MEP LAB may show the top 3 by name, and mistakes without the owner’s name. If you do not want your name shown, say so with your submission.'
      ];
  const faq: [string, string][] = ar
    ? [
        ['مجاني فعلاً؟', 'أيوه، الشهر ده كله مجاني. بعده الاشتراك ' + MONTHLY_PRICE_EGP + ' جنيه في الشهر، ومفيش أي التزام.'],
        ['ليه الأماكن محدودة؟', 'لأن التصحيح بالإيد: كل مشروع بيتراجع كامل وبياخد درجة وملاحظات مكتوبة على كل بند.'],
        ['مين بيصحح؟', 'م/ أحمد طارق بنفسه.'],
        ['عندي Revit أقدم من 2025', 'للأسف الموديل مش هيفتح. محتاج 2025 أو أحدث.'],
        ['ليه مشروع واحد بس؟', 'عشان أول شهر نركّز على مشروع واحد ونصححه صح. المسارات التانية (التغذية والصرف، الأحمال، الـ ETS) بتفتح في الشهور الجاية.'],
        ['لو الأماكن خلصت؟', 'تدخل قايمة الانتظار. أي مكان يفضى بيروح لأول واحد فيها، وليك أولوية في الشهر الجاي.'],
        ['يعني إيه خصم ' + FULL_MARK_DISCOUNT_PCT + '%؟', 'لو جبت 90 أو أكتر، الشهر اللي بعده بنص التمن.'],
        ['أعمل إيه بالمشروع بعد ما يخلص؟', 'حطه في الـ CV والبورتفوليو. ده شغل حقيقي ومتصحح بدرجة.']
      ]
    : [
        ['Is it really free?', `Yes, this whole month is free. After that it is ${MONTHLY_PRICE_EGP} EGP a month, with no commitment.`],
        ['Why are seats limited?', 'Grading is by hand: every project is reviewed in full, with a score and written notes on every item.'],
        ['Who grades it?', 'Eng. Ahmed Tarek himself.'],
        ['My Revit is older than 2025', 'Sorry, the model will not open. You need 2025 or newer.'],
        ['Why only one project?', 'The first month focuses on one project graded properly. Other tracks (water supply and drainage, heat loads, ETS) open in the coming months.'],
        ['What if the seats are gone?', 'Join the waiting list. Any seat that frees up goes to the first person on it, and you get priority next month.'],
        [`What is the ${FULL_MARK_DISCOUNT_PCT}% discount?`, 'Score 90 or more and your next month is half price.'],
        ['What do I do with the project afterwards?', 'Put it in your CV and portfolio. It is real, graded work.']
      ];

  const err = sp.err === 'terms' ? (ar ? 'لازم توافق على الشروط وتأكد إن عندك Revit 2025 أو أحدث.' : 'Please accept the terms and confirm you have Revit 2025 or newer.')
    : sp.err === 'source' ? (ar ? 'اختار عرفتنا منين.' : 'Please tell us where you heard about it.')
    : sp.err === 'closed' ? (ar ? 'التسجيل مش مفتوح دلوقتي.' : 'Booking is not open right now.')
    : sp.err === 'save' ? (ar ? 'حصلت مشكلة واحنا بنحجز. جرّب تاني بعد دقيقة، ولو فضلت كلمنا على واتساب.' : 'Something went wrong while booking. Try again in a minute, or message us on WhatsApp.')
    : null;

  return (
    <>
      {/* hero */}
      <section className="border-b-[1.5px] border-ink bg-sheet">
        <div className="container-x grid items-end gap-10 pb-14 pt-12 md:pb-16 md:pt-16 lg:grid-cols-[1.35fr,1fr]">
          <div>
            <div className="eyebrow">{ar ? `المشروع الشهري · ${MONTHS_AR[0]} 2027` : 'The monthly project · January 2027'}</div>
            <h1 className="display text-[2.3rem] leading-[1.2] md:text-[3.4rem]">
              {ar ? <>غرفة طلمبات حريق حقيقية،<br />متصححة بإيد مهندس.</> : <>A real fire pump room,<br />graded by an engineer.</>}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-soft">
              {ar
                ? 'خدت كورسات كتير ومعندكش ولا مشروع حقيقي تحطه في الـ CV؟ الشهر ده هتصمم غرفة طلمبات حريق على Revit من الـ Concept لحد LOD 200، وشغلك هيرجعلك بدرجة من 100 وملاحظات مكتوبة على كل بند.'
                : 'Plenty of courses but no real project on your CV? This month you design a fire pump room in Revit from Concept to LOD 200, and your work comes back with a score out of 100 and written notes on every item.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#book" className="btn-red px-6 py-3.5 text-base">
                {mine ? (ar ? 'حجزك' : 'Your booking') : state === 'soon' ? (ar ? 'بلّغني لما التسجيل يفتح' : 'Notify me when it opens') : state === 'closed' ? (ar ? 'التسجيل اتقفل' : 'Booking closed') : full ? (ar ? 'انضم لقايمة الانتظار' : 'Join the waiting list') : (ar ? 'احجز مكانك' : 'Book your seat')}
              </a>
              <span className="text-ink-soft">{ar ? 'الشهر ده ببلاش · الأماكن محدودة' : 'Free this month · limited seats'}</span>
            </div>
          </div>

          {/* the month at a glance, as a drawing title block */}
          <div className="sheet overflow-hidden">
            <div className="border-b border-line bg-ink px-5 py-3 text-sm font-bold text-white">{ar ? 'مشروع يناير 2027' : 'January 2027 project'}</div>
            <dl className="divide-y divide-line text-[15px]">
              {([
                [ar ? 'المشروع' : 'Project', L(t.title)],
                [ar ? 'المستويات' : 'Levels', <>{levels.map((l, i) => <span key={l.id}>{i > 0 && (ar ? ' ثم ' : ' then ')}<bdi>{l.name}</bdi></span>)}</>],
                [ar ? 'المدة' : 'Dates', ar ? `من ${day(COHORT.start, true, false)} لـ ${day(COHORT.results, true, false)}` : `${day(COHORT.start, false, false)} to ${day(COHORT.results, false, false)}`],
                [ar ? 'التصحيح' : 'Grading', ar ? 'درجة من 100 وملاحظات على كل بند' : 'A score out of 100 and notes on every item'],
                [ar ? 'الاشتراك' : 'Price', ar ? 'الشهر ده ببلاش' : 'Free this month'],
                [ar ? 'البرنامج' : 'Software', <><bdi>Revit {COHORT.revit}</bdi>{ar ? ' أو أحدث' : ' or newer'}</>]
              ] as [string, React.ReactNode][]).map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7.5rem,1fr] gap-3 px-5 py-3">
                  <dt className="text-ink-mute">{k}</dt>
                  <dd className="font-bold leading-7 text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            {state === 'open' && (
              <div className="border-t-[1.5px] border-ink px-5 py-4">
                <span className="font-bold text-ink">{full ? (ar ? 'الأماكن خلصت، وفي قايمة انتظار' : 'All seats are taken; there is a waiting list') : almostFull ? (ar ? 'فاضل أماكن قليلة' : 'Only a few seats left') : (ar ? 'الأماكن محدودة والحجز بالأسبقية' : 'Limited seats, first come first served')}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* the project */}
      <section className="container-x py-14">
        <div className="eyebrow">{ar ? 'المشروع' : 'The project'}</div>
        <h2 className="h-section">{L(t.title)}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-soft">{L(t.brief)}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr,1fr]">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-bold text-ink">{ar ? 'المطلوب منك' : 'What you do'}</h3>
              <ol className="mt-3 space-y-2">
                {t.scope.map((x, i) => <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="w-5 shrink-0 font-bold text-brand-blue">{i + 1}</span>{L(x)}</li>)}
              </ol>
            </div>
            <div>
              <h3 className="font-bold text-ink">{ar ? 'هتسلّم' : 'What you submit'}</h3>
              <ul className="mt-3 space-y-2">
                {t.deliverables.map((x, i) => <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{L(x)}</li>)}
                <li className="flex gap-3 leading-7 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{ar ? 'شيت حسابات Excel بالخطوات' : 'An Excel calculation sheet with the steps'}</li>
              </ul>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-ink">{ar ? 'بيتصحح إزاي (من 100)' : 'How it is graded (out of 100)'}</h3>
            <ul className="mt-3">
              {t.grading.map((g, i) => (
                <li key={i} className="border-t border-line py-2.5">
                  <div className="flex items-baseline justify-between gap-4"><span className="leading-6 text-ink">{L(g)}</span><span className="shrink-0 font-bold text-ink" dir="ltr">{g.pts}</span></div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-ink" style={{ width: `${g.pts}%` }} /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-12 font-bold text-ink">{ar ? 'على مرحلتين' : 'In two stages'}</h3>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {levels.map((l, i) => (
            <div key={l.id} className="sheet p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="text-xl font-bold text-ink" dir="ltr">{l.name}</h4>
                <span className="text-sm text-ink-mute">{ar ? `التسليم ${day(i === 0 ? COHORT.conceptDue : COHORT.lod200Due, true)}` : `Due ${day(i === 0 ? COHORT.conceptDue : COHORT.lod200Due, false)}`}</span>
              </div>
              <p className="mt-3 leading-7 text-ink">{L(TRACK_LEVELS[t.id][l.id])}</p>
              <p className="mt-3 border-t border-line pt-3 text-sm text-ink-soft">{ar ? 'هنديك: ' : 'You get: '}{L(l.given)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* dates */}
      <section className="border-y-[1.5px] border-ink bg-paper">
        <div className="container-x py-14">
          <h2 className="h-section">{ar ? 'المواعيد' : 'Dates'}</h2>
          <ol className="mt-8 max-w-3xl">
            {timeline.map(([d, h, note]) => (
              <li key={h} className="grid grid-cols-[9.5rem,1fr] gap-4 border-t border-line py-3 sm:grid-cols-[11rem,13rem,1fr]">
                <span className="font-bold text-ink">{day(d, ar)}</span>
                <span className="font-bold text-ink">{h}</span>
                <span className="col-start-2 text-ink-soft sm:col-start-3">{note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* conditions and rules */}
      <section className="container-x grid gap-12 py-14 md:grid-cols-2">
        <div>
          <h2 className="h-section">{ar ? 'شروط الحجز' : 'To book'}</h2>
          <ol className="mt-6 space-y-3">
            {conditions.map((c, i) => <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="w-5 shrink-0 font-bold text-brand-blue">{i + 1}</span>{c}</li>)}
          </ol>
        </div>
        <div>
          <h2 className="h-section">{ar ? 'القواعد' : 'Rules'}</h2>
          <ul className="mt-6 space-y-3">
            {rules.map((c, i) => <li key={i} className="flex gap-3 leading-7 text-ink-soft"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />{c}</li>)}
          </ul>
        </div>
      </section>

      {/* booking */}
      <section id="book" className="scroll-mt-24 border-y-[1.5px] border-ink bg-sheet">
        <div className="container-x py-14">
          <div className="mx-auto max-w-2xl sheet border-[1.5px] border-ink p-6 md:p-8">
            <h2 className="font-display text-[1.9rem] font-bold leading-[1.3] text-ink">{ar ? 'احجز مكانك' : 'Book your seat'}</h2>

            {sp.booked === 'seat' || mine?.status === 'seat' ? (
              <div className="mt-5" role="status">
                <p className="text-lg font-bold text-green-800">{ar ? 'مكانك محجوز.' : 'Your seat is booked.'}</p>
                {PROJECT_CLASSROOM_URL ? (
                  <>
                    <p className="mt-3 leading-7 text-ink-soft">{ar ? `ادخل الكلاس على Google Classroom في خلال ${COHORT.classroomHours} ساعة عشان المكان ميروحش. الملفات هتنزل هناك ${day(COHORT.start, true)}.` : `Join the Google Classroom within ${COHORT.classroomHours} hours so you keep the seat. The files go up there on ${day(COHORT.start, false)}.`}</p>
                    <a href={PROJECT_CLASSROOM_URL} target="_blank" rel="noopener" className="btn-red mt-5">{ar ? 'ادخل الكلاس' : 'Join the class'}</a>
                  </>
                ) : (
                  <p className="mt-3 leading-7 text-ink-soft">{ar ? `ملفات المشروع في الصفحة اللي تحت، ولينكها هيوصلك كمان على الواتساب اللي في حسابك.` : `The project files are on the page below, and the link will also reach you on the WhatsApp in your account.`}</p>
                )}
                {group && <p className="mt-3 leading-7 text-ink-soft">{ar ? 'ادخل جروب الواتساب بتاع المشروع. لينك الملفات وكل المواعيد بتنزل فيه.' : 'Join the project WhatsApp group. The files link and all dates are posted there.'}</p>}
                {group && <a href={group} target="_blank" rel="noopener noreferrer" className="btn-red me-3 mt-5">{ar ? 'ادخل جروب المشروع' : 'Join the project group'}</a>}
                <Link href="/monthly-project/files" className={PROJECT_CLASSROOM_URL || group ? 'btn-ghost mt-5' : 'btn-red mt-5'}>{ar ? 'افتح ملفات المشروع' : 'Open the project files'}</Link>
              </div>
            ) : sp.booked === 'wait' || mine?.status === 'wait' ? (
              <div className="mt-5" role="status">
                <p className="text-lg font-bold text-ink">{ar ? 'انت في قايمة الانتظار.' : 'You are on the waiting list.'}</p>
                <p className="mt-3 leading-7 text-ink-soft">{ar ? 'أي مكان يفضى هيروح لأول واحد في القايمة، وهنكلمك على الواتساب. ولو ملحقتش، ليك أولوية في الشهر الجاي.' : 'Any seat that frees up goes to the first person on the list, and we will message you on WhatsApp. If not, you get priority next month.'}</p>
              </div>
            ) : state === 'soon' ? (
              <div className="mt-5">
                <p className="text-lg leading-8 text-ink">{ar ? `التسجيل يفتح ${opensAt}.` : `Booking opens ${opensAt}.`}</p>
                <p className="mt-2 leading-7 text-ink-soft">{ar ? 'اعمل حسابك وكمّل بياناتك من دلوقتي عشان تحجز في ثواني أول ما يفتح، ودوس بلّغني نبعتلك أول ما يفتح.' : 'Make your account and complete your details now so you can book in seconds, and tap notify me to hear when it opens.'}</p>
                {sp.notified && <p className="mt-4 rounded-[3px] bg-green-50 p-3 font-semibold text-green-800" role="status">{ar ? 'تمام، هنبلغك أول ما التسجيل يفتح.' : 'Done. We will tell you when booking opens.'}</p>}
                <div className="mt-6 flex flex-wrap gap-3">
                  {gate ? (
                    <a href={gate.href} className="btn-red px-6 py-3.5">{gate.kind === 'guest' ? (ar ? 'اعمل حساب' : 'Make an account') : (ar ? 'كمّل بياناتك' : 'Complete your details')}</a>
                  ) : (
                    <form action={notifyMonthly}><input type="hidden" name="track" value={t.id} /><button className="btn-red px-6 py-3.5">{ar ? 'بلّغني لما يفتح' : 'Notify me'}</button></form>
                  )}
                  {gate?.kind === 'guest' && <a href={gate.login} className="btn-ghost px-6 py-3.5">{ar ? 'عندي حساب' : 'I have an account'}</a>}
                </div>
              </div>
            ) : state === 'closed' ? (
              <div className="mt-5">
                <p className="text-lg leading-8 text-ink">{ar ? 'التسجيل في مشروع الشهر ده اتقفل.' : 'Booking for this month is closed.'}</p>
                <p className="mt-2 leading-7 text-ink-soft">{ar ? 'دوس بلّغني ونبعتلك أول ما الشهر الجاي يفتح.' : 'Tap notify me and we will tell you when next month opens.'}</p>
                {sp.notified && <p className="mt-4 rounded-[3px] bg-green-50 p-3 font-semibold text-green-800" role="status">{ar ? 'تمام، هنبلغك.' : 'Done. We will let you know.'}</p>}
                <div className="mt-6">{gate ? <a href={gate.href} className="btn-red px-6 py-3.5">{ar ? 'بلّغني' : 'Notify me'}</a> : <form action={notifyMonthly}><button className="btn-red px-6 py-3.5">{ar ? 'بلّغني' : 'Notify me'}</button></form>}</div>
              </div>
            ) : gate ? (
              <div className="mt-5">
                <p className="leading-7 text-ink-soft">{gate.kind === 'guest' ? (ar ? 'الحجز محتاج حساب على الموقع. اعمله في دقيقة وارجع هنا.' : 'Booking needs a site account. Make one in a minute and come back here.') : (ar ? 'كمّل بيانات حسابك الأول (الواتساب والقسم والجامعة وسنة التخرج) وارجع هنا.' : 'Complete your account details first (WhatsApp, department, university, graduation year), then come back here.')}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={gate.href} className="btn-red px-6 py-3.5">{gate.kind === 'guest' ? (ar ? 'اعمل حساب واحجز' : 'Make an account and book') : (ar ? 'كمّل بياناتك' : 'Complete your details')}</a>
                  {gate.kind === 'guest' && <a href={gate.login} className="btn-ghost px-6 py-3.5">{ar ? 'عندي حساب' : 'I have an account'}</a>}
                </div>
              </div>
            ) : (
              <form action={bookSeat} className="mt-5 space-y-5">
                <p className="leading-7 text-ink-soft">{full ? (ar ? 'الأماكن خلصت. سجّل في قايمة الانتظار، وأي مكان يفضى هيروح لأول واحد فيها.' : 'All seats are taken. Join the waiting list: any seat that frees up goes to the first person on it.') : (ar ? `${almostFull ? 'فاضل أماكن قليلة. ' : 'الأماكن محدودة. '}الحجز بالأسبقية، وحجز واحد لكل حساب.` : `${almostFull ? 'Only a few seats left. ' : 'Limited seats. '}First come first served, one booking per account.`)}</p>
                {err && <p className="rounded-[3px] bg-red-50 p-3 font-semibold text-red-800" role="alert">{err}</p>}
                <div>
                  <label htmlFor="source" className="label">{ar ? 'عرفتنا منين؟' : 'Where did you hear about it?'}</label>
                  <select id="source" name="source" required defaultValue="" className="input">
                    <option value="" disabled>{ar ? 'اختار' : 'Choose'}</option>
                    {BOOKING_SOURCES.map((s) => <option key={s.id} value={s.id}>{L(s)}</option>)}
                  </select>
                </div>
                <label className="flex items-start gap-3 leading-7 text-ink">
                  <input type="checkbox" name="revit" required className="mt-1.5 h-4 w-4 shrink-0 accent-[#0B1B3A]" />
                  <span>{ar ? `عندي Revit ${COHORT.revit} أو أحدث` : `I have Revit ${COHORT.revit} or newer`}</span>
                </label>
                <label className="flex items-start gap-3 leading-7 text-ink">
                  <input type="checkbox" name="terms" required className="mt-1.5 h-4 w-4 shrink-0 accent-[#0B1B3A]" />
                  <span>{ar ? 'قريت الشروط والقواعد اللي فوق وموافق عليها' : 'I have read the conditions and rules above and accept them'}</span>
                </label>
                <button className="btn-red w-full px-6 py-3.5 text-base">{full ? (ar ? 'سجّلني في قايمة الانتظار' : 'Put me on the waiting list') : (ar ? 'احجز مكاني' : 'Book my seat')}</button>
              </form>
            )}
          </div>
          <div className="mx-auto mt-6 max-w-2xl">
            <p className="mb-3 text-sm text-ink-soft">{ar ? 'عندك سؤال قبل ما تحجز؟' : 'A question before you book?'}</p>
            <ContactButtons courseTitle={ar ? 'المشروع الشهري: غرفة طلمبات الحريق' : 'Monthly project: fire pump room'} locale={locale} />
          </div>
        </div>
      </section>

      {/* after the free month */}
      <section className="container-x py-14">
        <h2 className="h-section">{ar ? 'بعد الشهر المجاني' : 'After the free month'}</h2>
        <dl className="mt-8 max-w-4xl divide-y divide-line rounded-[3px] border-[1.5px] border-ink bg-white">
          {([
            [ar ? 'الاشتراك' : 'Subscription', ar ? `${MONTHLY_PRICE_EGP} جنيه في الشهر` : `${MONTHLY_PRICE_EGP} EGP a month`, ar ? 'تدفع شهر بشهر، وتوقف وقت ما تحب. والمسارات التانية بتفتح' : 'Pay month by month and stop whenever you like. More tracks open'],
            [ar ? 'جبت 90 أو أكتر' : 'Scored 90 or more', ar ? `خصم ${FULL_MARK_DISCOUNT_PCT}%` : `${FULL_MARK_DISCOUNT_PCT}% off`, ar ? 'الشهر اللي بعده بنص التمن' : 'Your next month is half price'],
            [ar ? 'طلبة دبلومة Revit Mechanical' : 'Revit Mechanical diploma students', ar ? `${STUDENT_FREE_MONTHS === 2 ? 'شهرين' : STUDENT_FREE_MONTHS + ' شهور'} ببلاش` : `${STUDENT_FREE_MONTHS} months free`, ar ? 'عشان تطبّق اللي اتعلمته على مشاريع حقيقية' : 'So you apply what you learned on real projects']
          ] as [string, string, string][]).map(([k, v, d]) => (
            <div key={k} className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[13rem,11rem,1fr] sm:items-baseline md:px-6">
              <dt className="text-ink-soft">{k}</dt>
              <dd className="text-xl font-bold text-ink">{v}</dd>
              <dd className="leading-7 text-ink-soft">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* faq */}
      <section className="container-x pb-14">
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
        <p className="mt-10 text-ink-soft">{ar ? 'عايز تتعلم الحريق والـ Revit من الأول؟ ' : 'Want to learn fire fighting and Revit from scratch? '}<Link href="/courses" className="font-bold text-brand-blue underline">{ar ? 'شوف الكورسات' : 'See the courses'}</Link></p>
      </section>
    </>
  );
}
