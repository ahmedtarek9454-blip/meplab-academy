import { redirect } from 'next/navigation';
import { getLocale } from '@/lib/i18n';
import { requireUser } from '@/lib/auth';
import { missingProfile } from '@/lib/education';
import WelcomeForm from '@/components/WelcomeForm';
import TrackView from '@/components/TrackView';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'كمّل بياناتك — MEP LAB', robots: { index: false } };

/** Step 2 of sign-up: asked once, before the member's first use of any service. */
export default async function Welcome({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const raw = sp.next || '';
  const next = raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/welcome') ? raw : '/dashboard';
  const { user, profile: p, isAdmin } = await requireUser(`/welcome?next=${encodeURIComponent(next)}`);
  const meta = user?.user_metadata || {};
  if (isAdmin || !missingProfile(p, meta)) redirect(next);
  const ar = (await getLocale()) === 'ar';
  const v = (k: string) => (p && p[k] != null && p[k] !== '' ? p[k] : meta[k] ?? '');
  return <WelcomeForm ar={ar} next={next} error={sp.error} v={v}>{sp.new && <TrackView type="signup" adOnly />}</WelcomeForm>;
}
