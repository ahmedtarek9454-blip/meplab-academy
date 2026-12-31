import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import SubmitButton from '@/components/SubmitButton';
import { allBookings, filesUrl, groupUrl, sentMap } from '@/lib/monthly/bookings';
import { SEAT_MESSAGE, waDigits } from '@/lib/monthly/message';
import { saveFilesUrl, saveGroupUrl, openWhatsApp } from './actions';

export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false } };

const ERR: Record<string, string> = {
  url: 'اللينك لازم يبدأ بـ https://',
  group: 'لينك الجروب لازم يبدأ بـ https://chat.whatsapp.com/',
  phone: 'الرقم ده ناقص أو مش مكتوب صح، كلّمه بالإيميل.',
  nofiles: 'حط لينك ملفات المشروع الأول، وبعدها ابعت.'
};

/** Monthly project: the files link, and one WhatsApp button per booking */
export default async function AdminMonthly({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  await requireAdmin();
  const [rows, url, group, sent] = await Promise.all([allBookings(), filesUrl(), groupUrl(), sentMap()]);
  const seats = rows.filter((b) => b.status === 'seat');
  const waiting = rows.length - seats.length;
  const todo = seats.filter((b) => !sent[b.user_id]);
  const list = [...todo, ...seats.filter((b) => sent[b.user_id])];
  const when = (iso: string) => new Date(iso).toLocaleString('ar-EG', { timeZone: 'Africa/Cairo', dateStyle: 'medium', timeStyle: 'short' });

  return (
    <section className="container-x py-10" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="h-section">المشروع الشهري</h1>
        <div className="flex flex-wrap gap-2">
          <a href="/api/admin/monthly-bookings.csv" className="btn-ghost">الحجوزات Excel</a>
          <Link href="/admin/students" className="btn-ghost">الطلاب</Link>
        </div>
      </div>
      {sp.err && <p className="mt-4 rounded-[3px] bg-red-50 p-3 font-semibold text-red-800" role="alert">{ERR[sp.err] || 'حصلت مشكلة، جرّب تاني.'}</p>}
      {sp.saved && <p className="mt-4 rounded-[3px] bg-green-50 p-3 font-semibold text-green-800" role="status">{sp.saved === '1' ? 'اللينك اتحفظ، واللي حاجزين شايفينه دلوقتي.' : 'اللينك اتشال.'}</p>}

      <div className="card mt-6 p-6">
        <h2 className="text-lg font-bold text-ink">جروب الواتساب</h2>
        <p className="mt-1 text-sm leading-6 text-ink-mute">حط لينك الدعوة. أي حد يحجز مكان بيظهرله زرار يدخل الجروب على طول.</p>
        <form action={saveGroupUrl} className="mt-4 flex flex-wrap gap-2">
          <input name="url" type="url" defaultValue={group || ''} placeholder="https://chat.whatsapp.com/…" aria-label="لينك جروب الواتساب" className="input max-w-xl" dir="ltr" />
          <SubmitButton className="btn-red">احفظ</SubmitButton>
        </form>
      </div>

      <div className="card mt-6 p-6">
        <h2 className="text-lg font-bold text-ink">ملفات المشروع</h2>
        <p className="mt-1 text-sm leading-6 text-ink-mute">حط لينك فولدر Google Drive (مشاركة: أي حد معاه اللينك، عرض بس). بيظهر للي ليه مكان محجوز بس.</p>
        <form action={saveFilesUrl} className="mt-4 flex flex-wrap gap-2">
          <input name="url" type="url" defaultValue={url || ''} placeholder="https://drive.google.com/…" aria-label="لينك ملفات المشروع" className="input max-w-xl" dir="ltr" />
          <SubmitButton className="btn-red">احفظ</SubmitButton>
        </form>
        {url && <Link href="/monthly-project/files" className="mt-3 inline-block text-sm font-semibold text-brand-blue">شوف الصفحة زي ما هتظهر لهم</Link>}
      </div>

      <div className="card mt-6 p-6">
        <h2 className="text-lg font-bold text-ink">{seats.length} حاجزين، {todo.length} لسه متبعتلهمش{waiting > 0 ? `، ${waiting} في الانتظار` : ''}</h2>
        <p className="mt-1 text-sm leading-6 text-ink-mute">الزرار بيفتح واتساب على رقمه والرسالة مكتوبة، وانت بتدوس إرسال.</p>
        <p className="mt-3 whitespace-pre-line rounded-[3px] border border-line bg-sheet p-3 text-sm leading-7 text-ink">{SEAT_MESSAGE}</p>
        {list.length === 0 && <p className="mt-5 text-ink-soft">مفيش حجوزات لسه.</p>}
        <ul className="mt-5">
          {list.map((b) => (
            <li key={b.user_id} className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-3">
              <div className="min-w-0">
                <p className="font-bold text-ink" dir="auto">{b.name || b.email}</p>
                <p className="text-sm text-ink-mute"><span dir="ltr">{b.whatsapp || 'من غير رقم'}</span> · {when(b.created_at)}</p>
                {sent[b.user_id] && <p className="text-sm font-semibold text-green-800">اتفتحت له الرسالة {when(sent[b.user_id])}</p>}
              </div>
              {waDigits(b.whatsapp) ? (
                <form action={openWhatsApp}><input type="hidden" name="user" value={b.user_id} /><SubmitButton className={sent[b.user_id] ? 'btn-ghost btn-sm' : 'btn-red btn-sm'}>{sent[b.user_id] ? 'ابعت تاني' : 'ابعت على واتساب'}</SubmitButton></form>
              ) : <a href={`mailto:${b.email}`} className="btn-ghost btn-sm">الرقم مش صح، ابعت إيميل</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
