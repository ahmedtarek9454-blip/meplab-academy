'use server';
import { redirect } from 'next/navigation';
import { requireMember } from '@/lib/auth';
import { toSheet } from '@/lib/sheet';
import { TRACKS, LEVELS } from '@/lib/data/monthlyProject';

/** "Tell me when it starts" while the monthly project is not open yet: kept on the account and sent to the members sheet */
export async function notifyMonthly(formData: FormData) {
  const { supabase, user, profile } = await requireMember('/monthly-project');
  const track = TRACKS.find((t) => t.id === String(formData.get('track') || ''));
  const level = LEVELS.find((l) => l.id === String(formData.get('level') || ''));
  const label = [track?.name.ar, level?.name].filter(Boolean).join(' - ') || 'عام';
  const prev: string[] = Array.isArray(user?.user_metadata?.monthly_interest) ? user.user_metadata.monthly_interest : [];
  if (!prev.includes(label)) await supabase.auth.updateUser({ data: { monthly_interest: [...prev, label].slice(-20) } });
  await toSheet({ event: 'course', email: user!.email || '', name: profile?.full_name || null, whatsapp: profile?.phone || null, course: `المشروع الشهري (مهتم): ${label}` });
  redirect(`/monthly-project?notified=${encodeURIComponent(label)}#tracks`);
}
