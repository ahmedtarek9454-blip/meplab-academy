'use server';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { toSheet } from '@/lib/sheet';
import { saveEvent } from '@/lib/stats/store';
import { ipHashFromHeaders } from '@/lib/stats/ip';
import { recoveryLink } from '@/lib/authLinks';
import { sendResetLink } from '@/lib/email';
import { createAdminClient } from '@/lib/supabase/admin';
import { overLimit, logPhoneReset } from '@/lib/resetGate';

function safeNext(v: FormDataEntryValue | null) {
  const s = String(v || '/dashboard');
  return s.startsWith('/') && !s.startsWith('//') ? s : '/dashboard';
}

async function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  const h = await headers();
  return `${h.get('x-forwarded-proto') || 'http'}://${h.get('host')}`;
}

export async function signIn(formData: FormData) {
  const next = safeNext(formData.get('next'));
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: String(formData.get('email') || '').trim(),
    password: String(formData.get('password') || '')
  });
  if (error) redirect(`/login?error=1&next=${encodeURIComponent(next)}`);
  redirect(next);
}

/** where a new member's sign-up came from, for the members sheet */
function sourceOf(next: string) {
  return next.startsWith('/cv-check') ? 'فحص الـ CV' : next.startsWith('/cv-builder') ? 'اعمل CV' : next.startsWith('/courses') ? 'الكورسات' : next.startsWith('/general-notes') ? 'General Notes' : next.startsWith('/monthly-project') ? 'المشروع الشهري' : next.startsWith('/at-tools') ? 'AT Tools' : 'الموقع';
}

/**
 * Step 1 of 2: name, e-mail and password only. WhatsApp, department, university, country, graduation year
 * and the optional previous course are asked on /welcome, before the member's first use of any service.
 */
export async function signUp(formData: FormData) {
  const next = safeNext(formData.get('next'));
  const full_name = String(formData.get('full_name') || '').trim().slice(0, 80);
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const gate = formData.get('gate') ? '&gate=1' : '';
  const back = (e: string) => `/signup?error=${e}${gate}&next=${encodeURIComponent(next)}`;
  if (full_name.length < 3) redirect(back('name'));
  if (String(formData.get('password') || '').length < 8) redirect(back('weak'));
  const after = `/welcome?next=${encodeURIComponent(next)}`;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password: String(formData.get('password') || ''),
    options: {
      data: { full_name, signup_source: sourceOf(next) },
      emailRedirectTo: `${await siteUrl()}/auth/callback?next=${encodeURIComponent(after)}`
    }
  });
  if (error) redirect(back(/already|registered|exists/i.test(error.message) ? 'exists' : '1'));
  try { await saveEvent('signup', ipHashFromHeaders(await headers())); } catch {}
  await toSheet({ event: 'signup', name: full_name, email, source: sourceOf(next) });
  // If email confirmation is disabled, a session exists already
  if (data.session) redirect(`${after}&new=1`);
  redirect(`/login?check=1&next=${encodeURIComponent(after)}`);
}

export async function signInWithGoogle(formData: FormData) {
  const next = safeNext(formData.get('next'));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${await siteUrl()}/auth/callback?next=${encodeURIComponent(next)}` }
  });
  if (error || !data?.url) redirect('/login?error=1');
  redirect(data.url);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/');
}

/** e-mail reset is on only when a mail provider is set; otherwise the student proves the account with the WhatsApp number on it */
const MAIL_READY = () => !!process.env.RESEND_API_KEY;

/**
 * "forgot password".
 * Mail provider set (RESEND_API_KEY): we make the link and e-mail it through Resend.
 * No provider: the form also asks for the WhatsApp number saved on the account. When both match,
 * the student goes straight to the new-password step, no e-mail needed. Admin accounts are never
 * reset this way, and attempts are capped per visitor and per e-mail each day.
 */
export async function sendReset(formData: FormData) {
  const email = String(formData.get('email') || '').trim().toLowerCase();
  if (!email) redirect('/reset');
  const site = await siteUrl();

  if (MAIL_READY()) {
    const url = await recoveryLink(email, site);
    const sent = url ? await sendResetLink({ to: email, url }) : false;
    if (url && !sent) console.error('reset email: Resend did not accept the message');
    redirect('/reset?sent=1'); // same answer whether the e-mail exists or not
  }

  // compare the last 9 digits, so 0935…, 963935… and +963 935… are the same number whatever the country
  const tail = (v: string) => { const d = v.replace(/\D/g, ''); return d.length >= 9 ? d.slice(-9) : ''; };
  const phone = tail(String(formData.get('phone') || ''));
  const ip = ipHashFromHeaders(await headers());
  const blocked = (await overLimit('ip', ip)) || (await overLimit('email', email));
  if (blocked) redirect('/reset?error=limit');
  if (!phone) redirect('/reset?error=match');

  let target: string | null = null;
  try {
    const admin = createAdminClient();
    const { data: p } = await admin.from('profiles').select('phone, role').ilike('email', email).maybeSingle();
    const saved = p?.phone ? tail(p.phone) : '';
    if (p && p.role !== 'admin' && saved && saved === phone) target = await recoveryLink(email, site);
  } catch (e) {
    console.error('reset by phone', e);
  }
  if (!target) redirect('/reset?error=match');
  await logPhoneReset(email);
  redirect(target!.replace(site, '') || '/reset');
}

/** the button on /auth/confirm: trade the one-time token for a session, then ask for the new password */
export async function confirmRecovery(formData: FormData) {
  const token_hash = String(formData.get('token_hash') || '');
  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ type: 'recovery', token_hash });
  if (error) redirect('/auth/confirm?error=1');
  redirect('/reset/new');
}

export async function setNewPassword(formData: FormData) {
  const pw = String(formData.get('password') || '');
  if (pw.length < 8) redirect('/reset/new?error=weak');
  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: pw });
  if (error) redirect('/reset/new?error=1');
  await supabase.auth.signOut();
  redirect('/login?reset=1');
}
