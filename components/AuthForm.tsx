import Link from 'next/link';
import { getT } from '@/lib/i18n';
import { signIn, signUp, signInWithGoogle } from '@/app/login/actions';
import TrackView from './TrackView';
import Logo from './Logo';
import { DEPARTMENTS, UNIVERSITIES, GRAD_YEARS, COUNTRIES } from '@/lib/education';
import PrevCourseFields from './PrevCourseFields';

export default async function AuthForm({ mode, sp }: { mode: 'login' | 'signup'; sp: Record<string, string | undefined> }) {
  const { t } = await getT();
  const next = sp.next || '/dashboard';
  const isLogin = mode === 'login';
  const q = `?next=${encodeURIComponent(next)}`;
  const ERR: Record<string, string> = {
    phone: 'اكتب رقم واتساب صحيح بكود الدولة، زي +20 100 123 4567.',
    name: 'اكتب اسمك بالكامل.',
    exists: 'الإيميل ده عامل حساب قبل كده. ادخل بيه من "عندك حساب؟".',
    weak: 'الباسورد لازم 8 حروف أو أرقام على الأقل.',
    edu: 'اختار القسم والبلد، واكتب الجامعة وسنة التخرج.',
    prev: 'قولنا حضرت معانا كورس قبل كده ولا لأ، ولو حضرت اختار السنة.'
  };
  const google = process.env.NEXT_PUBLIC_GOOGLE_AUTH === '1';

  return (
    <section className="container-x flex justify-center py-14">
      <div className="card w-full max-w-md p-8">
        <div className="mb-6 flex justify-center"><Logo /></div>
        <h1 className="mb-6 text-center text-2xl font-extrabold text-ink">{isLogin ? t.login_title : t.signup_title}</h1>

        {sp.gate && <p className="mb-4 rounded-sheet border border-ink p-3 text-sm leading-6 text-ink">{isLogin ? 'الخدمة دي للأعضاء. ادخل بحسابك، أو اعمل حساب مجاني في دقيقة.' : 'كل خدمات الموقع محتاجة حساب. التسجيل مجاني وبياخد دقيقة.'}</p>}
        {sp.check && <TrackView type="signup" adOnly />}
        {sp.check && <p className="mb-4 rounded-sheet bg-green-50 p-3 text-sm text-green-800">{t.check_email}</p>}
        {sp.notice && <p className="mb-4 rounded-sheet border border-ink p-3 text-sm font-semibold text-ink">{sp.notice}</p>}
        {sp.error && <p className="mb-4 rounded-sheet bg-red-50 p-3 text-sm text-red-700">{ERR[sp.error] || (isLogin ? 'الإيميل أو الباسورد غلط.' : t.auth_error)}</p>}
        {sp.reset && <p className="mb-4 rounded-sheet bg-green-50 p-3 text-sm text-green-800">الباسورد اتغيّر. ادخل بالباسورد الجديد.</p>}

        <form action={isLogin ? signIn : signUp} className="space-y-4">
          <input type="hidden" name="next" value={next} />
          {!isLogin && (
            <>
              <div><label className="label">{t.full_name}</label><input name="full_name" required minLength={3} autoComplete="name" className="input" /></div>
              <div><label className="label">رقم الواتساب</label><input name="phone" required className="input" dir="ltr" inputMode="tel" autoComplete="tel" placeholder="+20 1xx xxx xxxx" /></div>
              <div><label className="label">القسم</label>
                <select name="department" required defaultValue="" className="input"><option value="" disabled>اختار قسمك</option>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select></div>
              <div><label className="label">اتخرجت منين (البلد)</label>
                <select name="country" required defaultValue="مصر" className="input">{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></div>
              <div className="grid grid-cols-[1fr,8rem] gap-3">
                <div><label className="label">الجامعة</label><input name="university" required list="unis" minLength={3} className="input" placeholder="اكتب اسم جامعتك" /><datalist id="unis">{UNIVERSITIES.map((u) => <option key={u} value={u} />)}</datalist></div>
                <div><label className="label">سنة التخرج</label><select name="grad_year" required defaultValue="" className="input" dir="ltr"><option value="" disabled>—</option>{GRAD_YEARS.map((y) => <option key={y}>{y}</option>)}</select></div>
              </div>
              <PrevCourseFields />
            </>
          )}
          <div><label className="label">{t.email}</label><input name="email" type="email" required className="input" dir="ltr" /></div>
          <div><label className="label">{t.password}</label><input name="password" type="password" required minLength={isLogin ? 6 : 8} autoComplete={isLogin ? 'current-password' : 'new-password'} className="input" dir="ltr" /></div>
          {isLogin && <div className="-mt-2 text-left text-xs"><Link href="/reset" className="text-brand-blue">نسيت الباسورد؟</Link></div>}
          <button className="btn-red w-full">{isLogin ? t.login_btn : t.signup_btn}</button>
        </form>

        {google && <>
        <div className="my-5 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" />{t.or}<span className="h-px flex-1 bg-slate-200" /></div>
        <form action={signInWithGoogle}>
          <input type="hidden" name="next" value={next} />
          <button className="btn-ghost w-full">
            <svg viewBox="0 0 48 48" className="h-5 w-5"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
            {t.google_btn}
          </button>
        </form>
        </>}

        <p className="mt-6 text-center text-sm text-ink-soft">
          {isLogin ? t.no_account : t.have_account}{' '}
          <Link href={(isLogin ? '/signup' : '/login') + q + (sp.gate ? '&gate=1' : '')} className="font-bold text-brand-blue">{isLogin ? t.nav_signup : t.nav_login}</Link>
        </p>
      </div>
    </section>
  );
}
