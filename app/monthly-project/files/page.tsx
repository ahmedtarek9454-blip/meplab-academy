import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocale } from '@/lib/i18n';
import { requireMember } from '@/lib/auth';
import { filesUrl, myBooking } from '@/lib/monthly/bookings';
import { MONTHLY_PROJECT_LIVE } from '@/lib/data/monthlyProject';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ملفات المشروع الشهري | MEP LAB', robots: { index: false } };

/** The project's files, for people who hold a seat (and the admin). The link never appears for anyone else. */
export default async function ProjectFiles() {
  if (!MONTHLY_PROJECT_LIVE) notFound();
  const { user, isAdmin } = await requireMember('/monthly-project/files');
  const ar = (await getLocale()) === 'ar';
  const mine = user ? await myBooking(user.id) : null;
  const allowed = isAdmin || mine?.status === 'seat';
  const url = allowed ? await filesUrl() : null;

  return (
    <section className="container-x py-14">
      <div className="sheet mx-auto max-w-2xl border-[1.5px] border-ink p-6 md:p-8">
        <h1 className="font-display text-[1.9rem] font-bold leading-[1.3] text-ink">{ar ? 'ملفات مشروع غرفة طلمبات الحريق' : 'Fire pump room project files'}</h1>
        {url ? (
          <>
            <p className="mt-4 leading-7 text-ink-soft">{ar ? 'نزّل الملفات كلها قبل ما تبدأ. الملفات ليك انت بس، ممنوع نشرها أو إرسالها لحد.' : 'Download everything before you start. The files are for you only; do not publish or pass them on.'}</p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn-red mt-6">{ar ? 'نزّل ملفات المشروع' : 'Download the project files'}</a>
          </>
        ) : allowed ? (
          <p className="mt-4 leading-7 text-ink-soft">{ar ? 'مكانك محجوز. الملفات لسه بتترفع، وهتلاقيها هنا أول ما تجهز.' : 'Your seat is booked. The files are still being uploaded and will appear here.'}</p>
        ) : (
          <>
            <p className="mt-4 leading-7 text-ink-soft">{mine ? (ar ? 'انت في قايمة الانتظار. الملفات بتفتح للي ليهم مكان، ولو فضي مكان هنكلمك على الواتساب.' : 'You are on the waiting list. The files open for people with a seat; we will message you if one frees up.') : (ar ? 'الملفات للي حاجزين مكان بس.' : 'The files are for people who booked a seat.')}</p>
            {!mine && <Link href="/monthly-project#book" className="btn-red mt-6">{ar ? 'احجز مكانك' : 'Book your seat'}</Link>}
          </>
        )}
      </div>
    </section>
  );
}
