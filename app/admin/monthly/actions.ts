'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { allBookings, filesUrl, markSent, setFilesUrl, setGroupUrl } from '@/lib/monthly/bookings';
import { SEAT_MESSAGE, waDigits } from '@/lib/monthly/message';

export async function saveFilesUrl(formData: FormData) {
  await requireAdmin();
  const raw = String(formData.get('url') || '').trim();
  let ok = raw === '';
  try { ok = ok || new URL(raw).protocol === 'https:'; } catch { ok = false; }
  if (!ok) redirect('/admin/monthly?err=url');
  await setFilesUrl(raw);
  revalidatePath('/admin/monthly');
  redirect(`/admin/monthly?saved=${raw ? '1' : '0'}`);
}

export async function saveGroupUrl(formData: FormData) {
  await requireAdmin();
  const raw = String(formData.get('url') || '').trim();
  if (raw && !/^https:\/\/chat\.whatsapp\.com\/[\w-]+(\?\S*)?$/.test(raw)) redirect('/admin/monthly?err=group');
  await setGroupUrl(raw);
  revalidatePath('/admin/monthly');
  redirect(`/admin/monthly?saved=${raw ? '1' : '0'}`);
}

/** Opens WhatsApp on the person's number with the message written; Hamada presses send himself. */
export async function openWhatsApp(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('user') || '');
  const b = (await allBookings()).find((x) => x.user_id === id && x.status === 'seat');
  const to = waDigits(b?.whatsapp);
  if (!b || !to) redirect('/admin/monthly?err=phone');
  if (!(await filesUrl())) redirect('/admin/monthly?err=nofiles');
  await markSent(id);
  redirect(`https://wa.me/${to}?text=${encodeURIComponent(SEAT_MESSAGE)}`);
}
