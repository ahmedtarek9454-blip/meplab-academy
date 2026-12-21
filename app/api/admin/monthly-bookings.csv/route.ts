import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { allBookings } from '@/lib/monthly/bookings';
import { COHORT, BOOKING_SOURCES } from '@/lib/data/monthlyProject';

export const dynamic = 'force-dynamic';

/** the cohort's bookings (seats then waiting list) — opens in Excel (UTF-8 with BOM for Arabic) */
export async function GET() {
  const { isAdmin } = await getSession();
  if (!isAdmin) return new NextResponse('Forbidden', { status: 403 });
  const rows = await allBookings();
  const cell = (v: any) => { let s = v == null ? '' : String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const src = (id: string) => BOOKING_SOURCES.find((s) => s.id === id)?.ar || id;
  const head = ['الحالة', 'الرقم', 'وقت الحجز (القاهرة)', 'الاسم', 'الإيميل', 'واتساب', 'القسم', 'الجامعة', 'سنة التخرج', 'عرفنا منين'];
  const when = (iso: string) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'short', timeStyle: 'short' }).format(new Date(iso));
  const lines = rows.map((b) => [b.status === 'seat' ? 'مكان' : 'انتظار', b.n, when(b.created_at), b.name, b.email, b.whatsapp, b.department, b.university, b.grad_year, src(b.source)].map(cell).join(','));
  const csv = '\uFEFF' + [head.map(cell).join(','), ...lines].join('\r\n');
  return new NextResponse(csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="meplab-monthly-${COHORT.id}-bookings.csv"`, 'Cache-Control': 'no-store' } });
}
