'use server';
import { redirect } from 'next/navigation';
import { requireMember } from '@/lib/auth';
import { toSheet } from '@/lib/sheet';
import { TRACKS, LEVELS, COHORT, BOOKING_SOURCES, bookingState } from '@/lib/data/monthlyProject';
import { book } from '@/lib/monthly/bookings';

/** "Tell me when it starts" while the monthly project is not open yet: kept on the account and sent to the members sheet */
export async function notifyMonthly(formData: FormData) {
  const { supabase, user, profile } = await requireMember('/monthly-project');
  const track = TRACKS.find((t) => t.id === String(formData.get('track') || ''));
  const level = LEVELS.find((l) => l.id === String(formData.get('level') || ''));
  const label = [track?.name.ar, level?.name].filter(Boolean).join(' - ') || 'عام';
  const prev: string[] = Array.isArray(user?.user_metadata?.monthly_interest) ? user.user_metadata.monthly_interest : [];
  if (!prev.includes(label)) await supabase.auth.updateUser({ data: { monthly_interest: [...prev, label].slice(-20) } });
  await toSheet({ event: 'course', email: user!.email || '', name: profile?.full_name || null, whatsapp: profile?.phone || null, course: `المشروع الشهري (مهتم): ${label}` });
  redirect(`/monthly-project?notified=${encodeURIComponent(label)}#book`);
}

/** Book one of the cohort's seats (or the waiting list once they are gone). Needs a complete account. */
export async function bookSeat(formData: FormData) {
  const { user, profile } = await requireMember('/monthly-project#book');
  if (bookingState() !== 'open') redirect('/monthly-project?err=closed#book');
  const source = String(formData.get('source') || '');
  if (!BOOKING_SOURCES.some((s) => s.id === source)) redirect('/monthly-project?err=source#book');
  if (formData.get('terms') !== 'on' || formData.get('revit') !== 'on') redirect('/monthly-project?err=terms#book');

  let b;
  try {
    b = await book({
      user_id: user!.id,
      email: user!.email || '',
      name: profile?.full_name || null,
      whatsapp: profile?.phone || null,
      university: profile?.university || null,
      grad_year: profile?.grad_year ?? null,
      department: profile?.department || null,
      source
    });
  } catch {
    redirect('/monthly-project?err=save#book');
  }
  const src = BOOKING_SOURCES.find((s) => s.id === source)!.ar;
  await toSheet({
    event: 'course', email: user!.email || '', name: profile?.full_name || null, whatsapp: profile?.phone || null,
    department: profile?.department || null, university: profile?.university || null, grad_year: profile?.grad_year ?? null,
    source: src,
    course: `المشروع الشهري ${COHORT.id}: ${b.status === 'seat' ? `مكان ${b.n} من ${COHORT.seats}` : `قايمة انتظار ${b.n}`} (عرفنا من: ${src})`
  });
  redirect(`/monthly-project?booked=${b.status}#book`);
}
