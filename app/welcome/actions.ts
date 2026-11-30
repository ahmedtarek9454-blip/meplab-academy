'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { requireUser } from '@/lib/auth';
import { toSheet, normWhatsapp } from '@/lib/sheet';
import { DEPARTMENTS, COUNTRIES, cleanYear, readPrevCourse } from '@/lib/education';

function safeNext(v: FormDataEntryValue | null) {
  const s = String(v || '');
  return s.startsWith('/') && !s.startsWith('//') && !s.startsWith('/welcome') ? s : '/dashboard';
}

/** Step 2 of sign-up: the details every service needs, asked once. Then back to where the member was going. */
export async function completeProfile(formData: FormData) {
  const next = safeNext(formData.get('next'));
  const { supabase, user } = await requireUser(`/welcome?next=${encodeURIComponent(next)}`);
  const back = (e: string) => `/welcome?error=${e}&next=${encodeURIComponent(next)}`;
  const full_name = String(formData.get('full_name') || '').trim().slice(0, 80);
  const phone = normWhatsapp(String(formData.get('phone') || ''));
  if (full_name.length < 3) redirect(back('name'));
  if (!phone) redirect(back('phone'));
  const department = String(formData.get('department') || '').trim();
  const university = String(formData.get('university') || '').trim().slice(0, 80);
  const grad_year = cleanYear(formData.get('grad_year'));
  const country = String(formData.get('country') || '').trim();
  if (!DEPARTMENTS.includes(department) || !COUNTRIES.includes(country) || university.length < 3 || !grad_year) redirect(back('edu'));
  const prev = readPrevCourse(formData);
  if (prev === 'prev') redirect(back('prev'));

  const { error } = await supabase.from('profiles').update({ full_name, phone, department, university, grad_year, country, updated_at: new Date().toISOString() }).eq('id', user!.id);
  if (error) console.error('welcome: profile update', error.message);
  // previous course: its own update (works before the 2026-11-30 SQL has run)
  await supabase.from('profiles').update({ prev_course: prev.prev_course, prev_course_when: prev.prev_course_when }).eq('id', user!.id);
  // the account keeps a copy too, so the gate still passes if the profile row could not be written
  await supabase.auth.updateUser({ data: { full_name, phone, department, university, grad_year, country, prev_course: prev.prev_course, prev_course_when: prev.prev_course_when } });
  await toSheet({ event: 'profile', name: full_name, email: user!.email || '', whatsapp: phone, department, university, grad_year, country, prev_course: prev.prev_course, prev_course_when: prev.prev_course_when, source: String(user!.user_metadata?.signup_source || '') || undefined });
  revalidatePath('/profile'); revalidatePath('/dashboard');
  redirect(next);
}
