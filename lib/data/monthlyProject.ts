/**
 * The monthly real project (Hamada, Nov 2026).
 *  - the first project is free for any account holder
 *  - after that: a monthly subscription (200 EGP, Hamada 30 Nov 2026), paid like the diploma (InstaPay / Vodafone Cash)
 *  - diploma students get free months (STUDENT_FREE_MONTHS)
 *  - submissions go to Google Classroom; Hamada grades each one (score + feedback) and the top 3 are shown here
 *
 * To start a new month: change CURRENT, move last month's top 3 into WINNERS. Nothing else.
 */

export const MONTHLY_PRICE_EGP = 200;
/** free months for Revit Mechanical diploma students — Hamada can change the number */
export const STUDENT_FREE_MONTHS: number = 2;
/** the projects' own Google Classroom; until it exists, students join on WhatsApp */
export const PROJECT_CLASSROOM_URL: string | null = process.env.NEXT_PUBLIC_PROJECT_CLASSROOM_URL || null;

export type Project = {
  month: string; // YYYY-MM
  title: { ar: string; en: string };
  brief: { ar: string; en: string };
  scope: { ar: string; en: string }[];
  deliverables: { ar: string; en: string }[];
  grading: { ar: string; en: string; pts: number }[];
  due: string; // YYYY-MM-DD
  tools: string[];
};

export const CURRENT: Project = {
  month: '2026-12',
  title: { ar: 'دور مكاتب: تكييف من الحمل لحد الشيت', en: 'An office floor: HVAC from load to sheet' },
  brief: {
    ar: 'دور مكاتب في مبنى إداري بالرياض، حوالي 600 م². هتحسب الأحمال، وتختار النظام، وتصمم الدكت وترسمه على Revit، وتطلع شيت جاهزة للتسليم زي ما بيتعمل في أي مكتب فني.',
    en: 'An office floor of about 600 m² in Riyadh. Work out the loads, pick the system, size and model the ductwork in Revit, and issue a sheet ready to submit, the way any technical office does it.'
  },
  scope: [
    { ar: 'حساب الأحمال لكل غرفة (HAP أو أي برنامج أو يدوي) مع افتراضات واضحة', en: 'Room-by-room loads (HAP, any software or by hand) with clear assumptions' },
    { ar: 'هواء نقي حسب ASHRAE 62.1', en: 'Outdoor air per ASHRAE 62.1' },
    { ar: 'اختيار النظام وتبرير الاختيار في فقرة', en: 'System choice, justified in one paragraph' },
    { ar: 'تقسيم الدكت بطريقة Equal Friction وجدول المقاسات', en: 'Duct sizing by equal friction, with a size table' },
    { ar: 'موديل Revit: دكت، Diffusers، وحدات، وفلاتر ألوان الأنظمة', en: 'Revit model: ducts, diffusers, units and system colour filters' }
  ],
  deliverables: [
    { ar: 'ملف PDF فيه الحسابات والافتراضات', en: 'A PDF with the calculations and assumptions' },
    { ar: 'شيت A1 بلان التكييف بالتاجات والـ Legend', en: 'An A1 HVAC plan sheet with tags and legend' },
    { ar: 'ملف الـ Revit (RVT)', en: 'The Revit file (RVT)' }
  ],
  grading: [
    { ar: 'صحة الأحمال والهواء النقي', en: 'Loads and outdoor air', pts: 30 },
    { ar: 'تصميم الدكت والمقاسات', en: 'Duct design and sizes', pts: 25 },
    { ar: 'جودة الموديل والتوصيلات', en: 'Model quality and connections', pts: 20 },
    { ar: 'الشيت: تاجات، Legend، وضوح', en: 'The sheet: tags, legend, clarity', pts: 15 },
    { ar: 'تنظيم الملفات والتسليم في المعاد', en: 'File organisation and on-time delivery', pts: 10 }
  ],
  due: '2026-12-28',
  tools: ['Revit', 'HAP', 'Excel']
};

/** last month's top 3 — empty until the first month is graded */
export const WINNERS: { month: string; items: { name: string; score: number; note?: string; image?: string }[] } = {
  month: '',
  items: []
};
