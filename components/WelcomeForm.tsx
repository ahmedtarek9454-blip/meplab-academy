import { DEPARTMENTS, UNIVERSITIES, GRAD_YEARS, COUNTRIES } from '@/lib/education';
import PrevCourseFields from './PrevCourseFields';
import SubmitButton from './SubmitButton';
import { completeProfile } from '@/app/welcome/actions';

/** Step 2 of sign-up: WhatsApp, department, country, university, graduation year, and the optional previous course */
export default function WelcomeForm({ ar, next, error, v, children }: { ar: boolean; next: string; error?: string; v: (k: string) => any; children?: React.ReactNode }) {
  const ERR: Record<string, string> = ar
    ? { phone: 'اكتب رقم واتساب صحيح بكود الدولة، زي +20 100 123 4567', name: 'اكتب اسمك بالكامل', edu: 'اختار القسم والبلد، واكتب الجامعة وسنة التخرج', prev: 'اختار الكورس اللي حضرته معانا من القايمة' }
    : { phone: 'Enter a valid WhatsApp number with country code, like +20 100 123 4567', name: 'Enter your full name', edu: 'Choose your department and country, and enter your university and graduation year', prev: 'Choose the course you took with us from the list' };
  return (
    <section className="container-x flex justify-center py-12">
      <div className="card w-full max-w-xl p-6 md:p-8">
        {children}
        <p className="text-sm font-bold text-brand-blue">{ar ? 'خطوة 2 من 2' : 'Step 2 of 2'}</p>
        <h1 className="mt-1 text-2xl font-bold text-ink">{ar ? 'كمّل بياناتك وابدأ' : 'Finish your details and start'}</h1>
        <p className="mt-2 leading-7 text-ink-soft">{ar ? 'حسابك اتعمل. البيانات دي بتتطلب مرة واحدة بس، وبعدها كل خدمات الموقع مفتوحة ليك' : 'Your account is ready. We ask for these once, then every service on the site is open to you'}</p>
        {error && <p className="mt-4 rounded-[3px] bg-red-50 p-3 text-sm font-semibold text-red-700">{ERR[error] || (ar ? 'حصلت مشكلة، جرّب تاني' : 'Something went wrong, try again')}</p>}

        <form action={completeProfile} className="mt-6 grid gap-4 md:grid-cols-2">
          <input type="hidden" name="next" value={next} />
          <div><label className="label">{ar ? 'الاسم بالكامل' : 'Full name'}</label><input name="full_name" required minLength={3} defaultValue={v('full_name')} autoComplete="name" className="input" dir="auto" /></div>
          <div><label className="label">{ar ? 'رقم الواتساب' : 'WhatsApp number'}</label><input name="phone" required defaultValue={v('phone')} className="input" dir="ltr" inputMode="tel" autoComplete="tel" placeholder="+20 1xx xxx xxxx" /></div>
          <div><label className="label">{ar ? 'القسم' : 'Department'}</label>
            <select name="department" required defaultValue={v('department')} className="input"><option value="" disabled>{ar ? 'اختار قسمك' : 'Choose'}</option>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select></div>
          <div><label className="label">{ar ? 'اتخرجت منين (البلد)' : 'Country of study'}</label>
            <select name="country" required defaultValue={v('country') || 'مصر'} className="input">{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label className="label">{ar ? 'الجامعة' : 'University'}</label>
            <input name="university" required minLength={3} list="unis" defaultValue={v('university')} className="input" dir="auto" placeholder={ar ? 'اكتب اسم جامعتك' : 'Your university'} /><datalist id="unis">{UNIVERSITIES.map((u) => <option key={u} value={u} />)}</datalist></div>
          <div><label className="label">{ar ? 'سنة التخرج' : 'Graduation year'}</label>
            <select name="grad_year" required defaultValue={v('grad_year')} className="input" dir="ltr"><option value="" disabled>—</option>{GRAD_YEARS.map((y) => <option key={y}>{y}</option>)}</select></div>
          <PrevCourseFields ar={ar} course={v('prev_course')} when={v('prev_course_when')} />
          <div className="md:col-span-2"><SubmitButton className="btn-red w-full py-3 text-base">{ar ? 'حفظ والمتابعة' : 'Save and continue'}</SubmitButton></div>
        </form>
      </div>
    </section>
  );
}
