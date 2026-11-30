import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from './supabase/server';
import { SUPABASE_READY, hasAuthCookie } from './supabase/env';
import { missingProfile } from './education';

/**
 * One auth lookup per request: the header and the page both call getSession(),
 * React's cache() makes the second call free. A visitor with no Supabase auth cookie
 * (most traffic) never triggers a network call to Supabase at all.
 */
export const getSession = cache(async () => {
  const supabase = await createClient();
  const store = await cookies();
  if (!SUPABASE_READY || !hasAuthCookie(store.getAll().map((c) => c.name))) {
    return { supabase, user: null as any, profile: null as any, isAdmin: false };
  }
  let user: any = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data?.user ?? null;
  } catch {
    user = null;
  }
  let profile: any = null;
  if (user) {
    const { data: p } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
    profile = p;
  }
  return { supabase, user, profile, isAdmin: profile?.role === 'admin' };
});

export async function requireUser(next = '/dashboard') {
  const s = await getSession();
  if (!s.user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return s;
}

/**
 * Every service needs an account with a complete profile (Hamada, 30 Nov 2026).
 * Sign-up is short (name, e-mail, password, or Google); WhatsApp, department, university, country and
 * graduation year are asked once on /welcome before the first use. Admins pass.
 * Without the database keys accounts can't work, so nothing is gated.
 */
export type Gate = { kind: 'guest' | 'incomplete'; href: string; login: string } | null;

/** For pages: never redirects. A visitor sees the service's public page and the gate says where "start" goes. */
export async function memberGate(next: string) {
  const s = await getSession();
  let gate: Gate = null;
  if (SUPABASE_READY) {
    const n = encodeURIComponent(next);
    if (!s.user) gate = { kind: 'guest', href: `/signup?gate=1&next=${n}`, login: `/login?gate=1&next=${n}` };
    else if (!s.isAdmin && missingProfile(s.profile, s.user.user_metadata)) gate = { kind: 'incomplete', href: `/welcome?next=${n}`, login: '' };
  }
  return { ...s, gate };
}

/** For actions and downloads: sends the visitor to sign-up, or to the one-time details step, then back. */
export async function requireMember(next: string) {
  const s = await memberGate(next);
  if (s.gate) redirect(s.gate.href);
  return s;
}

export async function requireAdmin() {
  const s = await getSession();
  if (!s.user) redirect('/login?next=/admin');
  if (!s.isAdmin) redirect('/');
  return s;
}
