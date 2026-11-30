'use client';
import { useState } from 'react';
import { PREV_COURSES, PREV_NONE, PREV_YEARS, MONTHS_AR } from '@/lib/education';

/** "Did you take a course with us before? Which one, and when?" — sign-up and profile */
export default function PrevCourseFields({ course = '', when = '', ar = true, star = false }: { course?: string | null; when?: string | null; ar?: boolean; star?: boolean }) {
  const [c, setC] = useState(course || '');
  const [y0, m0] = String(when || '').split('-');
  const took = c && c !== PREV_NONE;
  return (
    <>
      <div className="md:col-span-2">
        <label className="label">{ar ? 'حضرت معانا كورس قبل كده؟' : 'Have you taken a course with us before?'}{star ? ' *' : ''}</label>
        <select name="prev_course" required value={c} onChange={(e) => setC(e.target.value)} className="input">
          <option value="" disabled>{ar ? 'اختار' : 'Choose'}</option>
          {PREV_COURSES.map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>
      {took && (
        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          <div><label className="label">{ar ? 'سنة الكورس' : 'Year'}{star ? ' *' : ''}</label>
            <select name="prev_year" required defaultValue={y0 || ''} className="input" dir="ltr"><option value="" disabled>—</option>{PREV_YEARS.map((y) => <option key={y}>{y}</option>)}</select></div>
          <div><label className="label">{ar ? 'الشهر (لو فاكره)' : 'Month (if you remember)'}</label>
            <select name="prev_month" defaultValue={m0 ? String(parseInt(m0, 10)) : ''} className="input"><option value="">—</option>{MONTHS_AR.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></div>
        </div>
      )}
    </>
  );
}
