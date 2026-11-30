import Link from 'next/link';
import Logo from './Logo';
import { getT } from '@/lib/i18n';
import { getSession } from '@/lib/auth';
import { signOut } from '@/app/login/actions';
import { SUPABASE_READY } from '@/lib/supabase/env';
import { JOBS_ENABLED } from '@/lib/features';
import { MONTHLY_PROJECT_LIVE } from '@/lib/data/monthlyProject';

export default async function Header() {
  const { t, locale } = await getT();
  const { user, isAdmin } = await getSession();

  const ar = locale === 'ar';
  type Sub = { href: string; label: string; sub: string; ltr?: boolean };
  type Item = { href: string; label: string; cls?: string; items?: Sub[] };
  /** Top menu (Hamada, 30 Nov 2026): Courses (+ the Player), CV, Products. A group opens on hover on desktop; on mobile its label opens its main page. */
  const links: Item[] = [
    { href: '/courses', label: t.nav_courses, items: [
      { href: '/courses', label: ar ? 'كل الكورسات' : 'All courses', sub: ar ? 'الدبلومة والكورسات الجاية' : 'The diploma and upcoming courses' },
      ...(SUPABASE_READY ? [{ href: '/download', label: 'MEP LAB Player', ltr: true, sub: ar ? 'برنامج مشاهدة فيديوهات الكورس للمشتركين' : 'The course video player for students' }] : [])
    ] },
    { href: '/cv-check', label: ar ? 'الـ CV' : 'CV', items: [
      { href: '/cv-check', label: t.nav_cv, sub: ar ? 'درجة ATS، وأقرب وظيفة، ومقارنة بإعلان شغل' : 'ATS score, closest job, match with a job post' },
      { href: '/cv-builder', label: ar ? 'اعمل CV' : 'Build a CV', sub: ar ? 'اعمل CV من الصفر بصوتك' : 'Build a CV from scratch by voice' }
    ] },
    { href: '/products', label: ar ? 'منتجاتنا' : 'Products', items: [
      { href: '/at-tools', label: 'AT Tools', ltr: true, sub: ar ? 'إضافة Revit للـ MEP والـ BIM' : 'Revit add-in for MEP and BIM' },
      { href: '/products#add-ins', label: 'Add-ins', ltr: true, sub: ar ? 'كل إضافات Revit بتاعتنا' : 'All our Revit add-ins' },
      { href: '/general-notes', label: 'General Notes', ltr: true, sub: ar ? 'نوتس اللوحات Word و PDF و DXF' : 'Drawing notes as Word, PDF, DXF' }
    ] },
    ...(MONTHLY_PROJECT_LIVE ? [{ href: '/monthly-project', label: ar ? 'المشروع الشهري' : 'Monthly project' }] : []),
    ...(JOBS_ENABLED ? [{ href: '/jobs', label: t.nav_jobs }] : []),
    { href: '/#about', label: t.about_tag },
    ...(user ? [{ href: '/profile', label: t.nav_profile }] : []),
    ...(isAdmin ? [{ href: '/admin', label: t.nav_admin, cls: 'text-brand-amber' }] : [])
  ];

  return (
    <header className="sticky top-0 z-30 border-b-[1.5px] border-ink bg-white text-ink">
      <div className="container-x flex h-[68px] items-center justify-between gap-3 sm:gap-6">
        <Link href="/" aria-label="MEP LAB"><Logo /></Link>

        <nav className="hidden flex-1 items-center gap-1 text-[15px] font-medium text-ink-soft lg:flex">
          {links.map((l) => l.items ? (
            <div key={l.href} className="group relative">
              <Link href={l.href} className="flex items-center gap-1 rounded-[3px] px-3 py-2 transition-colors hover:bg-paper hover:text-ink" aria-haspopup="true">
                {l.label}<svg viewBox="0 0 10 6" className="h-2 w-2.5" aria-hidden><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </Link>
              <div className="invisible absolute start-0 top-full z-40 pt-1 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="w-72 rounded-[3px] border-[1.5px] border-ink bg-white py-1 shadow-[3px_3px_0_0_#1D2329]">
                  {l.items.map((p) => (
                    <li key={p.href + p.label}>
                      <Link href={p.href} className="block px-4 py-2.5 hover:bg-paper">
                        <span className="block font-bold text-ink" dir={p.ltr ? 'ltr' : undefined} style={p.ltr ? { textAlign: ar ? 'right' : 'left' } : undefined}>{p.label}</span>
                        <span className="block text-xs text-ink-mute">{p.sub}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <Link key={l.href} href={l.href} className={`rounded-[3px] px-3 py-2 transition-colors hover:bg-paper hover:text-ink ${l.cls || ''}`}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <a href={`/lang?to=${locale === 'ar' ? 'en' : 'ar'}`} className="rounded px-2 py-2.5 text-sm font-bold text-ink-soft hover:bg-paper hover:text-ink" aria-label={t.lang_switch}><span className="min-[360px]:hidden">{locale === 'ar' ? 'EN' : 'ع'}</span><span className="hidden min-[360px]:inline">{t.lang_switch}</span></a>
          {user ? (
            <form action={signOut}><button className="btn-outline-white btn-sm">{t.nav_logout}</button></form>
          ) : (
            SUPABASE_READY ? (
              <>
                <Link href="/login" className="btn-outline-white btn-sm hidden sm:inline-flex">{t.nav_login}</Link>
                <Link href="/signup" className="btn-red btn-sm">{t.nav_signup}</Link>
              </>
            ) : (
              <Link href="/cv-check" className="btn-red btn-sm whitespace-nowrap">{locale === 'ar' ? <>افحص الـ CV<span className="hidden min-[380px]:inline"> ببلاش</span></> : <>Check your CV<span className="hidden min-[380px]:inline"> free</span></>}</Link>
            )
          )}
        </div>
      </div>

      <nav className="container-x flex gap-1 overflow-x-auto border-t border-line py-1 text-sm font-medium text-ink-soft [scrollbar-width:none] lg:hidden">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={`shrink-0 rounded-[3px] px-3 py-2.5 hover:bg-paper ${l.cls || ''}`}>{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
