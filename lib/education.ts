/** what a member studied: shown at sign-up and on the profile */
export const DEPARTMENTS = [
  'ميكانيكا قوى / تكييف', 'ميكانيكا إنتاج / تصميم', 'ميكاترونكس', 'كهرباء قوى', 'كهرباء اتصالات وإلكترونيات', 'حاسبات وتحكم',
  'مدني', 'عمارة', 'بترول وتعدين', 'كيميائي', 'هندسة طبية', 'مساحة', 'معهد فني / دبلوم', 'تخصص تاني'
];
export const UNIVERSITIES = [
  'جامعة القاهرة', 'جامعة عين شمس', 'جامعة حلوان', 'جامعة الإسكندرية', 'جامعة المنصورة', 'جامعة الزقازيق', 'جامعة أسيوط',
  'جامعة طنطا', 'جامعة المنوفية', 'جامعة بنها', 'هندسة شبرا', 'جامعة قناة السويس', 'جامعة المنيا', 'جامعة سوهاج',
  'جامعة كفر الشيخ', 'جامعة الفيوم', 'جامعة بني سويف', 'جامعة الأزهر', 'الجامعة الأمريكية', 'الجامعة الألمانية GUC',
  'الجامعة البريطانية BUE', 'جامعة مصر الدولية MIU', 'أكاديمية أخبار اليوم', 'المعهد التكنولوجي العالي', 'أكاديمية الشروق', 'الأكاديمية الحديثة',
  'جامعة الملك سعود', 'جامعة الملك عبدالعزيز', 'جامعة الملك فهد للبترول والمعادن', 'جامعة أم القرى', 'جامعة القصيم',
  'الجامعة الأردنية', 'جامعة العلوم والتكنولوجيا الأردنية', 'جامعة الإمارات', 'جامعة الشارقة', 'جامعة قطر', 'جامعة الكويت',
  'جامعة السلطان قابوس', 'جامعة الخرطوم', 'جامعة دمشق', 'جامعة حلب', 'جامعة بغداد', 'جامعة تكنولوجيا', 'الجامعة اللبنانية'
];
/** where the member studied (any university is fine; the list only suggests) */
export const COUNTRIES = [
  'مصر', 'السعودية', 'الإمارات', 'الكويت', 'قطر', 'البحرين', 'عُمان', 'الأردن', 'العراق', 'سوريا', 'لبنان', 'فلسطين',
  'السودان', 'ليبيا', 'تونس', 'الجزائر', 'المغرب', 'اليمن', 'تركيا', 'المملكة المتحدة', 'ألمانيا', 'أمريكا', 'كندا', 'ماليزيا', 'دولة تانية'
];
const now = new Date().getFullYear();
/** newest first; future years for students still studying */
export const GRAD_YEARS = Array.from({ length: now + 6 - 1975 }, (_, i) => now + 5 - i);
export const cleanYear = (v: unknown) => { const y = parseInt(String(v || ''), 10); return y >= 1970 && y <= 2035 ? y : null; };

/** "did you take a course with us before?" (Hamada, 30 Nov 2026) — asked at sign-up and on the profile */
export const PREV_NONE = 'لأ، دي أول مرة';
export const PREV_COURSES = [
  PREV_NONE, 'دبلومة Revit Mechanical', 'كورس HVAC Load Estimation (HAP)', 'كورس HVAC Design', 'كورس تاني مع MEP LAB / HVAC LAB'
];
export const PREV_YEARS = Array.from({ length: now - 2019 }, (_, i) => now - i);
export const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/** previous course from a form (optional, Hamada 30 Nov 2026): { prev_course, prev_course_when } or an error code */
export function readPrevCourse(fd: FormData): { prev_course: string | null; prev_course_when: string | null } | 'prev' {
  const c = String(fd.get('prev_course') || '').trim();
  if (!c) return { prev_course: null, prev_course_when: null };
  if (!PREV_COURSES.includes(c)) return 'prev';
  if (c === PREV_NONE) return { prev_course: c, prev_course_when: null };
  const y = parseInt(String(fd.get('prev_year') || ''), 10);
  if (!PREV_YEARS.includes(y)) return { prev_course: c, prev_course_when: null };
  const m = parseInt(String(fd.get('prev_month') || ''), 10);
  return { prev_course: c, prev_course_when: m >= 1 && m <= 12 ? `${y}-${String(m).padStart(2, '0')}` : String(y) };
}

/** what a member must fill before using any service (the previous-course question is optional); reads the profile, falling back to the sign-up metadata */
export function missingProfile(p: any, meta: any): boolean {
  const v = (k: string) => (p && p[k] != null && p[k] !== '' ? p[k] : meta ? meta[k] : null);
  return !v('phone') || !v('department') || !v('university') || !v('grad_year') || !v('country');
}
