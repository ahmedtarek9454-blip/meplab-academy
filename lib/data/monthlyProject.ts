/**
 * The monthly real project (Hamada, Nov 2026).
 *  - the student picks ONE track each month, grouped by discipline (GROUPS): HVAC, fire fighting, plumbing
 *  - the first project is free for any account holder; after that 200 EGP a month (InstaPay / Vodafone Cash)
 *  - diploma students get free months (STUDENT_FREE_MONTHS)
 *  - follow-up during the month, then grading: score + written notes on each item
 *  - a project that is fully correct (full mark) earns FULL_MARK_DISCOUNT_PCT off the next month (Hamada, 30 Nov 2026)
 *  - submissions go to Google Classroom; the top 3 are shown on the page
 *
 * To start a new month: change MONTH and DUE, edit the tracks' briefs, move last month's top 3 into WINNERS.
 */

/** the page is live only when Hamada approves it (NEXT_PUBLIC_MONTHLY_PROJECT=1, or flip this to true) */
export const MONTHLY_PROJECT_LIVE = true; // Hamada, 30 Nov 2026: show it in the menu as "coming soon"
/** joining is open (Hamada, 2 Dec 2026: open at 200 EGP). Set NEXT_PUBLIC_MONTHLY_OPEN=0 to go back to "notify me" buttons. */
export const MONTHLY_OPEN = process.env.NEXT_PUBLIC_MONTHLY_OPEN !== '0';

export const MONTHLY_PRICE_EGP = 200;
export const FULL_MARK_DISCOUNT_PCT = 50;
/** free months for Revit Mechanical diploma students — Hamada can change the number */
export const STUDENT_FREE_MONTHS: number = 2;
/** the projects' own Google Classroom; until it exists, students join on WhatsApp */
export const PROJECT_CLASSROOM_URL: string | null = process.env.NEXT_PUBLIC_PROJECT_CLASSROOM_URL || null;

export const MONTH = '2026-12'; // YYYY-MM
export const DUE = '2026-12-28'; // YYYY-MM-DD

/**
 * The current cohort (Hamada, 21 Dec 2026): ONE project for everyone, the first month free,
 * 100 seats booked first come first served, then a waiting list.
 * Terms and plan: https://claude.ai/artifact/Bweb5LV67hU23RToVVvPqS
 * Times are Cairo (+02:00). To test booking before it opens, set MONTHLY_BOOKING_FORCE_OPEN=1 (never on production).
 */
export const COHORT = {
  id: '2027-01',
  trackId: 'pump-room',
  levels: ['concept', 'lod200'] as LevelId[],
  seats: 100,
  free: true,
  opensAt: '2026-12-25T20:00:00+02:00',
  /** null = booking stays open and no closing date is shown; to close it set a time, e.g. '2027-01-04T23:59:59+02:00' */
  closesAt: null as string | null,
  start: '2027-01-01',
  conceptDue: '2027-01-10',
  lod200Due: '2027-01-24',
  results: '2027-01-31',
  nextMonth: '2027-02-07',
  revit: '2025',
  classroomHours: 48
};
/** where a booker heard about it — asked once, to see which channel works */
export const BOOKING_SOURCES: { id: string; ar: string; en: string }[] = [
  { id: 'linkedin', ar: 'لينكدإن', en: 'LinkedIn' },
  { id: 'facebook-page', ar: 'صفحة MEP LAB على فيسبوك', en: 'MEP LAB Facebook page' },
  { id: 'facebook-group', ar: 'جروب على فيسبوك', en: 'A Facebook group' },
  { id: 'instagram', ar: 'انستجرام', en: 'Instagram' },
  { id: 'youtube', ar: 'يوتيوب', en: 'YouTube' },
  { id: 'whatsapp', ar: 'واتساب', en: 'WhatsApp' },
  { id: 'friend', ar: 'صاحب أو زميل', en: 'A friend or colleague' },
  { id: 'other', ar: 'حاجة تانية', en: 'Something else' }
];
export type BookingState = 'soon' | 'open' | 'closed';
export function bookingState(now = Date.now()): BookingState {
  if (process.env.MONTHLY_BOOKING_FORCE_OPEN === '1') return 'open';
  if (now < Date.parse(COHORT.opensAt)) return 'soon';
  if (COHORT.closesAt && now > Date.parse(COHORT.closesAt)) return 'closed';
  return 'open';
}

type T2 = { ar: string; en: string };
export type Group = 'hvac' | 'fire' | 'plumbing';
export const GROUPS: { id: Group; ar: string; en: string }[] = [
  { id: 'hvac', ar: 'تكييف وتهوية', en: 'HVAC and ventilation' },
  { id: 'fire', ar: 'مكافحة حريق', en: 'Fire fighting' },
  { id: 'plumbing', ar: 'صحي', en: 'Plumbing' }
];
export type Track = {
  id: string;
  group: Group;
  name: T2;      // short track name
  title: T2;     // this month's project in the track
  brief: T2;
  scope: T2[];
  deliverables: T2[];
  grading: (T2 & { pts: number })[]; // must add up to 100
  tools: string[];
};

/** tracks that are written but not open yet: shown on the page as "coming" (Hamada, 30 Nov 2026: start with the basics) */
export const COMING: string[] = ['duct', 'ets', 'garage', 'stair'];

export const ALL_TRACKS: Track[] = [
  {
    id: 'loads',
    group: 'hvac',
    name: { ar: 'حساب الأحمال الحرارية', en: 'Heat load calculation' },
    title: { ar: 'أحمال دور مكاتب في الرياض', en: 'Loads for an office floor in Riyadh' },
    brief: {
      ar: 'دور مكاتب حوالي 600 م² في مبنى إداري بالرياض. هتحسب الحمل لكل غرفة، وتطلع الهواء النقي، وتختار الوحدات، وتسلّم تقرير حسابات زي اللي بيتقدم للاستشاري.',
      en: 'An office floor of about 600 m² in Riyadh. Work out the load of every room and the outdoor air, select the units, and submit a calculation report like the one that goes to the consultant.'
    },
    scope: [
      { ar: 'ظروف التصميم الخارجية والداخلية ومصدرها', en: 'Outdoor and indoor design conditions, with their source' },
      { ar: 'U-values للحوائط والسقف والزجاج', en: 'U-values for walls, roof and glazing' },
      { ar: 'حمل كل غرفة على HAP (أو برنامج تاني) بافتراضات واضحة للأشخاص والإضاءة والأجهزة', en: 'Room-by-room loads in HAP (or other software) with clear people, lighting and equipment assumptions' },
      { ar: 'الهواء النقي حسب ASHRAE 62.1', en: 'Outdoor air per ASHRAE 62.1' },
      { ar: 'جدول ملخص: TR و CFM لكل غرفة، واختيار الوحدات', en: 'Summary table: TR and CFM per room, and unit selection' }
    ],
    deliverables: [
      { ar: 'تقرير الحسابات PDF بالافتراضات', en: 'Calculation report (PDF) with assumptions' },
      { ar: 'ملف HAP أو شيت الإكسيل', en: 'The HAP file or the Excel sheet' },
      { ar: 'جدول اختيار الوحدات', en: 'Unit selection schedule' }
    ],
    grading: [
      { ar: 'ظروف التصميم والـ U-values', en: 'Design conditions and U-values', pts: 20 },
      { ar: 'صحة مدخلات الغرف والافتراضات', en: 'Room inputs and assumptions', pts: 30 },
      { ar: 'الهواء النقي', en: 'Outdoor air', pts: 20 },
      { ar: 'منطقية النتايج واختيار الوحدات', en: 'Sanity of results and unit selection', pts: 20 },
      { ar: 'تنظيم التقرير', en: 'Report organisation', pts: 10 }
    ],
    tools: ['HAP', 'Excel']
  },
  {
    id: 'fire',
    group: 'fire',
    name: { ar: 'تصميم مكافحة الحريق', en: 'Fire fighting design' },
    title: { ar: 'رشاشات وكباين حريق لدور إداري', en: 'Sprinklers and hose cabinets for an office floor' },
    brief: {
      ar: 'دور إداري محتاج نظام رشاشات وكباين حريق. هتحدد درجة الخطورة، وتوزع الرشاشات، وتعمل الحساب الهيدروليكي لأبعد منطقة، وتطلع ضغط وتصرف الطلمبة.',
      en: 'An office floor needs sprinklers and hose cabinets. Classify the hazard, lay out the sprinklers, run the hydraulic calculation for the most remote area, and get the pump flow and head.'
    },
    scope: [
      { ar: 'تصنيف الخطورة لكل منطقة حسب NFPA 13', en: 'Hazard classification of each area per NFPA 13' },
      { ar: 'توزيع الرشاشات: المسافات والتغطية والبعد عن الحوائط', en: 'Sprinkler layout: spacing, coverage and distance from walls' },
      { ar: 'مسارات المواسير ومقاساتها والـ Zone Control Valve', en: 'Pipe routing and sizes, and the zone control valve' },
      { ar: 'الحساب الهيدروليكي لأبعد منطقة (يدوي أو ببرنامج)', en: 'Hydraulic calculation of the most remote area (by hand or software)' },
      { ar: 'كباين الحريق حسب NFPA 14، وتصرف وضغط الطلمبة', en: 'Hose cabinets per NFPA 14, and the pump flow and head' }
    ],
    deliverables: [
      { ar: 'بلان الحريق (PDF) بالمقاسات والتاجات', en: 'Fire fighting plan (PDF) with sizes and tags' },
      { ar: 'الحساب الهيدروليكي', en: 'The hydraulic calculation' },
      { ar: 'ملف Revit أو AutoCAD', en: 'The Revit or AutoCAD file' }
    ],
    grading: [
      { ar: 'تصنيف الخطورة ومعايير التصميم', en: 'Hazard classification and design criteria', pts: 20 },
      { ar: 'توزيع الرشاشات', en: 'Sprinkler layout', pts: 25 },
      { ar: 'الحساب الهيدروليكي واختيار الطلمبة', en: 'Hydraulic calculation and pump selection', pts: 30 },
      { ar: 'المواسير والمحابس والكباين', en: 'Piping, valves and cabinets', pts: 15 },
      { ar: 'وضوح اللوحة', en: 'Drawing clarity', pts: 10 }
    ],
    tools: ['Revit / AutoCAD', 'Excel']
  },
  {
    id: 'pump-room',
    group: 'fire',
    name: { ar: 'غرفة الطلمبات', en: 'Pump room' },
    title: { ar: 'غرفة طلمبات حريق كاملة', en: 'A complete fire pump room' },
    brief: {
      ar: 'غرفة طلمبات حريق فيها طلمبة كهربا وطلمبة ديزل وجوكي. هترتب الغرفة، وتوصّل السحب والطرد والـ Test line، وتطلع بلان وقطاعات تتنفذ منها.',
      en: 'A fire pump room with an electric pump, a diesel pump and a jockey. Arrange the room, connect suction, discharge and the test line, and issue a plan and sections it can be built from.'
    },
    scope: [
      { ar: 'ترتيب الطلمبات ومسافات الصيانة حواليها', en: 'Pump arrangement and maintenance clearances' },
      { ar: 'خط السحب: المحابس والمسافات المستقيمة والـ Eccentric reducer حسب NFPA 20', en: 'Suction line: valves, straight lengths and eccentric reducer per NFPA 20' },
      { ar: 'خط الطرد: Check و OS&Y و Relief valve و Flow meter و Test header', en: 'Discharge line: check, OS&Y, relief valve, flow meter and test header' },
      { ar: 'متطلبات الديزل: تانك السولار والعادم والتهوية', en: 'Diesel requirements: fuel tank, exhaust and ventilation' },
      { ar: 'موديل Revit للغرفة، وبلان وقطاعين', en: 'A Revit model of the room, with a plan and two sections' }
    ],
    deliverables: [
      { ar: 'شيت الغرفة: بلان وقطاعين (PDF)', en: 'Room sheet: plan and two sections (PDF)' },
      { ar: 'Schematic للطلمبات', en: 'Pump schematic' },
      { ar: 'ملف الـ Revit (RVT)', en: 'The Revit file (RVT)' }
    ],
    grading: [
      { ar: 'ترتيب الغرفة ومسافات الصيانة', en: 'Room arrangement and clearances', pts: 20 },
      { ar: 'خط السحب حسب NFPA 20', en: 'Suction line per NFPA 20', pts: 25 },
      { ar: 'خط الطرد والـ Test line والمحابس', en: 'Discharge, test line and valves', pts: 25 },
      { ar: 'متطلبات الديزل والتهوية', en: 'Diesel and ventilation requirements', pts: 15 },
      { ar: 'جودة الموديل والشيت', en: 'Model and sheet quality', pts: 15 }
    ],
    tools: ['Revit']
  },
  {
    id: 'ets',
    group: 'hvac',
    name: { ar: 'غرفة الـ ETS', en: 'ETS room' },
    title: { ar: 'غرفة ETS لمبنى على District Cooling', en: 'An ETS room for a district-cooled building' },
    brief: {
      ar: 'مبنى بياخد مياه مثلجة من شبكة District Cooling. هتصمم غرفة الـ ETS: المبادلات الحرارية، وطلمبات الدايرة الثانوية، والمحابس والعدادات، وتطلع Schematic وبلان للغرفة.',
      en: 'A building fed with chilled water from a district cooling network. Design the ETS room: heat exchangers, secondary pumps, valves and metering, with a schematic and a room layout.'
    },
    scope: [
      { ar: 'عدد وسعة المبادلات (PHE) من حمل المبنى، مع الـ Redundancy', en: 'Number and capacity of plate heat exchangers from the building load, with redundancy' },
      { ar: 'درجات الحرارة والتصرف في الدايرة الابتدائية والثانوية', en: 'Temperatures and flows on the primary and secondary sides' },
      { ar: 'طلمبات الدايرة الثانوية: التصرف والـ Head', en: 'Secondary pumps: flow and head' },
      { ar: 'Schematic كامل: Control valves و Energy meter و Strainers والحساسات', en: 'Full schematic: control valves, energy meter, strainers and sensors' },
      { ar: 'موديل Revit للغرفة بمسافات سحب البلاطات والصيانة', en: 'A Revit model of the room with plate-removal and maintenance clearances' }
    ],
    deliverables: [
      { ar: 'Schematic الـ ETS (PDF)', en: 'ETS schematic (PDF)' },
      { ar: 'حسابات المبادلات والطلمبات', en: 'Heat exchanger and pump calculations' },
      { ar: 'بلان وقطاع للغرفة، وملف الـ RVT', en: 'Room plan and section, and the RVT file' }
    ],
    grading: [
      { ar: 'سعة المبادلات والـ Redundancy', en: 'Heat exchanger capacity and redundancy', pts: 25 },
      { ar: 'التصرفات واختيار الطلمبات', en: 'Flows and pump selection', pts: 25 },
      { ar: 'الـ Schematic والتحكم والعدادات', en: 'Schematic, control and metering', pts: 25 },
      { ar: 'ترتيب الغرفة ومسافات الصيانة', en: 'Room layout and clearances', pts: 15 },
      { ar: 'جودة الموديل والشيت', en: 'Model and sheet quality', pts: 10 }
    ],
    tools: ['Revit', 'Excel']
  },
  {
    id: 'duct',
    group: 'hvac',
    name: { ar: 'تصميم الدكت على Revit', en: 'Duct design in Revit' },
    title: { ar: 'دكت دور مكاتب من الـ CFM لحد الشيت', en: 'Office-floor ductwork, from CFM to sheet' },
    brief: {
      ar: 'معاك الـ CFM لكل غرفة. هتوزع الـ Diffusers، وتقسّم الدكت بطريقة Equal Friction، وترسمه على Revit، وتطلع شيت جاهزة للتسليم.',
      en: 'You are given the CFM of every room. Place the diffusers, size the ducts by equal friction, model them in Revit and issue a sheet ready to submit.'
    },
    scope: [
      { ar: 'توزيع الـ Diffusers والـ Return grilles', en: 'Supply diffusers and return grilles layout' },
      { ar: 'مقاسات الدكت بطريقة Equal Friction وجدول المقاسات', en: 'Duct sizing by equal friction, with a size table' },
      { ar: 'موديل Revit: دكت و Fittings و Dampers و Flexible', en: 'Revit model: ducts, fittings, dampers and flexible ducts' },
      { ar: 'فلاتر ألوان الأنظمة والتاجات', en: 'System colour filters and tags' },
      { ar: 'شيت A1 بالـ Legend', en: 'An A1 sheet with a legend' }
    ],
    deliverables: [
      { ar: 'شيت A1 بلان التكييف (PDF)', en: 'A1 HVAC plan sheet (PDF)' },
      { ar: 'جدول مقاسات الدكت', en: 'Duct sizing table' },
      { ar: 'ملف الـ Revit (RVT)', en: 'The Revit file (RVT)' }
    ],
    grading: [
      { ar: 'توزيع الهواء', en: 'Air distribution', pts: 20 },
      { ar: 'مقاسات الدكت والسرعات', en: 'Duct sizes and velocities', pts: 30 },
      { ar: 'جودة الموديل والتوصيلات', en: 'Model quality and connections', pts: 25 },
      { ar: 'الشيت: تاجات و Legend ووضوح', en: 'The sheet: tags, legend, clarity', pts: 15 },
      { ar: 'تنظيم الملفات', en: 'File organisation', pts: 10 }
    ],
    tools: ['Revit', 'Excel']
  },
  {
    id: 'garage',
    group: 'hvac',
    name: { ar: 'تهوية الجراجات', en: 'Car park ventilation' },
    title: { ar: 'تهوية وسحب دخان لجراج بدروم', en: 'Ventilation and smoke extract for a basement car park' },
    brief: {
      ar: 'جراج بدروم حوالي 3000 م². هتحسب هواء التهوية العادية وهواء سحب الدخان، وتختار بين Jet fans والدكت، وتوزع المراوح وحساسات الـ CO، وتطلع بلان يتنفذ.',
      en: 'A basement car park of about 3000 m². Work out the normal ventilation and smoke extract airflows, choose between jet fans and ducted extract, lay out the fans and CO sensors, and issue a plan that can be built.'
    },
    scope: [
      { ar: 'هواء التهوية العادية (ASHRAE 62.1 أو ACH) وهواء سحب الدخان', en: 'Normal ventilation airflow (ASHRAE 62.1 or ACH) and smoke extract airflow' },
      { ar: 'اختيار النظام: Jet fans ولا دكت، والسبب', en: 'System choice: jet fans or ducted, and why' },
      { ar: 'مراوح السحب والـ Fresh air: التصرف والضغط ودرجة تحمل الحرارة', en: 'Extract and fresh air fans: flow, pressure and temperature rating' },
      { ar: 'توزيع حساسات الـ CO وفلسفة التشغيل (عادي / CO عالي / حريق)', en: 'CO sensor layout and control philosophy (normal / high CO / fire)' },
      { ar: 'بلان الجراج على Revit بالمراوح والـ Shafts والفتحات', en: 'Car park plan in Revit with fans, shafts and openings' }
    ],
    deliverables: [
      { ar: 'حسابات التهوية وسحب الدخان', en: 'Ventilation and smoke extract calculations' },
      { ar: 'بلان تهوية الجراج (PDF)', en: 'Car park ventilation plan (PDF)' },
      { ar: 'جدول المراوح وملف الـ RVT', en: 'Fan schedule and the RVT file' }
    ],
    grading: [
      { ar: 'حسابات الهواء (عادي ودخان)', en: 'Airflow calculations (normal and smoke)', pts: 30 },
      { ar: 'اختيار النظام والمراوح', en: 'System and fan selection', pts: 25 },
      { ar: 'توزيع المراوح ومسار الهواء', en: 'Fan layout and air path', pts: 20 },
      { ar: 'حساسات الـ CO وفلسفة التشغيل', en: 'CO sensors and control philosophy', pts: 15 },
      { ar: 'وضوح اللوحة', en: 'Drawing clarity', pts: 10 }
    ],
    tools: ['Revit', 'Excel']
  },
  {
    id: 'stair',
    group: 'hvac',
    name: { ar: 'تضغيط السلالم', en: 'Stair pressurization' },
    title: { ar: 'تضغيط سلم هروب لبرج 12 دور', en: 'Pressurizing an escape stair in a 12-storey tower' },
    brief: {
      ar: 'برج 12 دور وسلم الهروب محتاج تضغيط. هتحسب الهواء المطلوب من تسريب الأبواب والأبواب المفتوحة حسب NFPA 92، وتختار المروحة، وتوزع فتحات الحقن، وتحل الضغط الزايد.',
      en: 'A 12-storey tower whose escape stair needs pressurizing. Work out the airflow from door leakage and open doors per NFPA 92, select the fan, place the injection points and handle over-pressure.'
    },
    scope: [
      { ar: 'فرق الضغط التصميمي وأقصى قوة لفتح الباب حسب NFPA 92', en: 'Design pressure difference and maximum door-opening force per NFPA 92' },
      { ar: 'حساب الهواء: تسريب الأبواب المقفولة + الأبواب المفتوحة', en: 'Airflow: leakage through closed doors plus open doors' },
      { ar: 'اختيار المروحة: التصرف والضغط، ومكانها ومأخذ الهواء', en: 'Fan selection: flow and pressure, its location and air intake' },
      { ar: 'توزيع فتحات الحقن على الأدوار ومقاس الـ Shaft', en: 'Injection points over the floors and the shaft size' },
      { ar: 'حل الضغط الزايد: Relief damper أو VFD بحساس ضغط', en: 'Over-pressure relief: relief damper or VFD with a pressure sensor' }
    ],
    deliverables: [
      { ar: 'حسابات التضغيط', en: 'Pressurization calculations' },
      { ar: 'Riser diagram للنظام', en: 'System riser diagram' },
      { ar: 'بلان السطح والدور المتكرر (PDF)', en: 'Roof and typical floor plans (PDF)' }
    ],
    grading: [
      { ar: 'معايير التصميم حسب NFPA 92', en: 'Design criteria per NFPA 92', pts: 20 },
      { ar: 'حساب الهواء', en: 'Airflow calculation', pts: 35 },
      { ar: 'اختيار المروحة والـ Shaft', en: 'Fan and shaft selection', pts: 20 },
      { ar: 'فتحات الحقن وحل الضغط الزايد', en: 'Injection points and over-pressure relief', pts: 15 },
      { ar: 'وضوح الـ Riser واللوحات', en: 'Riser and drawing clarity', pts: 10 }
    ],
    tools: ['Excel', 'Revit / AutoCAD']
  },
  {
    id: 'ws',
    group: 'plumbing',
    name: { ar: 'تغذية المياه (Water Supply)', en: 'Water supply' },
    title: { ar: 'تغذية مياه لعمارة سكنية 8 أدوار', en: 'Water supply for an 8-storey residential building' },
    brief: {
      ar: 'عمارة سكنية 8 أدوار، 4 شقق في الدور. هتحسب الاستهلاك اليومي وحجم الخزانات، وتطلع التصرف من الـ Fixture units، وتقسّم المواسير، وتختار طلمبات الرفع والسخانات.',
      en: 'An 8-storey residential building with 4 flats per floor. Work out the daily demand and tank sizes, get the flow from fixture units, size the pipes, and select the booster pumps and water heaters.'
    },
    scope: [
      { ar: 'الاستهلاك اليومي وحجم الخزان الأرضي والعلوي', en: 'Daily demand and the ground and roof tank volumes' },
      { ar: 'الـ Fixture units والتصرف المحتمل لكل Riser وفرع', en: 'Fixture units and probable flow for each riser and branch' },
      { ar: 'مقاسات المواسير بحدود السرعة وفقد الضغط', en: 'Pipe sizes within velocity and pressure-loss limits' },
      { ar: 'طلمبات الرفع: التصرف والـ Head، والضغط عند أبعد Fixture', en: 'Booster pumps: flow and head, and pressure at the most remote fixture' },
      { ar: 'المياه الساخنة: نوع وسعة السخانات، وموديل Revit لدور متكرر', en: 'Hot water: heater type and capacity, and a Revit model of a typical floor' }
    ],
    deliverables: [
      { ar: 'حسابات التغذية والخزانات والطلمبات', en: 'Supply, tank and pump calculations' },
      { ar: 'Riser diagram للتغذية', en: 'Water supply riser diagram' },
      { ar: 'بلان دور متكرر (PDF) وملف الـ RVT', en: 'Typical floor plan (PDF) and the RVT file' }
    ],
    grading: [
      { ar: 'الاستهلاك وحجم الخزانات', en: 'Demand and tank sizing', pts: 20 },
      { ar: 'الـ Fixture units ومقاسات المواسير', en: 'Fixture units and pipe sizes', pts: 30 },
      { ar: 'اختيار الطلمبات والضغوط', en: 'Pump selection and pressures', pts: 25 },
      { ar: 'المياه الساخنة', en: 'Hot water', pts: 10 },
      { ar: 'الـ Riser والموديل واللوحة', en: 'Riser, model and drawing', pts: 15 }
    ],
    tools: ['Revit', 'Excel']
  },
  {
    id: 'dr',
    group: 'plumbing',
    name: { ar: 'الصرف (Drainage)', en: 'Drainage' },
    title: { ar: 'صرف وتهوية لعمارة سكنية 8 أدوار', en: 'Drainage and venting for an 8-storey residential building' },
    brief: {
      ar: 'نفس العمارة السكنية. هتصمم صرف الحمامات والمطابخ: الأعمدة والفروع والتهوية والميول، وصرف المطر، وتوصّل لغرف التفتيش برا المبنى.',
      en: 'The same residential building. Design the bathroom and kitchen drainage: stacks, branches, vents and slopes, plus rainwater, and connect to the inspection chambers outside.'
    },
    scope: [
      { ar: 'الـ Drainage fixture units ومقاسات الفروع والأعمدة', en: 'Drainage fixture units and the branch and stack sizes' },
      { ar: 'نظام التهوية ومقاسات الـ Vents', en: 'The venting system and vent sizes' },
      { ar: 'الميول وأماكن الـ Cleanouts والـ Floor drains', en: 'Slopes, cleanouts and floor drains' },
      { ar: 'صرف مطر السطح: عدد ومقاس الـ Roof drains', en: 'Roof rainwater: number and size of roof drains' },
      { ar: 'موديل Revit بالميول، وغرف التفتيش والمناسيب (Invert levels)', en: 'A Revit model with slopes, and inspection chambers with invert levels' }
    ],
    deliverables: [
      { ar: 'حسابات الصرف وصرف المطر', en: 'Drainage and rainwater calculations' },
      { ar: 'Riser diagram للصرف والتهوية', en: 'Drainage and vent riser diagram' },
      { ar: 'بلان دور متكرر وبلان الأرضي بغرف التفتيش (PDF) وملف الـ RVT', en: 'Typical floor plan and ground floor plan with chambers (PDF), and the RVT file' }
    ],
    grading: [
      { ar: 'مقاسات الفروع والأعمدة', en: 'Branch and stack sizes', pts: 25 },
      { ar: 'التهوية', en: 'Venting', pts: 20 },
      { ar: 'الميول والـ Cleanouts والمناسيب', en: 'Slopes, cleanouts and invert levels', pts: 25 },
      { ar: 'صرف المطر', en: 'Rainwater', pts: 15 },
      { ar: 'الموديل واللوحة', en: 'Model and drawing', pts: 15 }
    ],
    tools: ['Revit', 'Excel']
  }
];


/** the tracks open this month */
export const TRACKS: Track[] = ALL_TRACKS.filter((t) => !COMING.includes(t.id));
export const COMING_TRACKS: Track[] = ALL_TRACKS.filter((t) => COMING.includes(t.id));

/** last month's top 3 — empty until the first month is graded */
export const WINNERS: { month: string; items: { name: string; track?: string; score: number; note?: string }[] } = {
  month: '',
  items: []
};

/**
 * Project levels (Hamada, 30 Nov 2026): every track can be done at Concept Design, LOD 200 or LOD 400.
 * Which level is open depends on the data we provide for it (OPEN_LEVELS) — a level without data is shown as "soon".
 */
export type LevelId = 'concept' | 'lod200' | 'lod400';
export const LEVELS: { id: LevelId; name: string; tag: T2; given: T2; make: T2; fits: T2 }[] = [
  {
    id: 'concept', name: 'Concept Design',
    tag: { ar: 'تحدد النظام والمساحات', en: 'Decide the system and the spaces' },
    given: { ar: 'بلانات معماري PDF ووصف المشروع', en: 'Architectural plans (PDF) and the project brief' },
    make: { ar: 'معايير التصميم، اختيار النظام، حسابات تقريبية، Schematic، ومساحات الغرف والـ Shafts', en: 'Design criteria, system selection, preliminary calculations, a schematic, and plant room and shaft spaces' },
    fits: { ar: 'لو عايز تفهم التصميم من أوله', en: 'If you want to understand design from the start' }
  },
  {
    id: 'lod200', name: 'LOD 200',
    tag: { ar: 'تصمم وتحسب وترسم', en: 'Design, calculate and draw' },
    given: { ar: 'موديل معماري (RVT) أو DWG، ومعايير التصميم', en: 'Architectural model (RVT) or DWG, and the design criteria' },
    make: { ar: 'حسابات كاملة، وموديل بالمسارات الرئيسية والمقاسات والمعدات بأحجام تقريبية، ولوحات تصميم', en: 'Full calculations, a model with main routes, sizes and equipment at approximate size, and design drawings' },
    fits: { ar: 'لو شغلك أو هدفك مكتب تصميم', en: 'If you work in, or aim for, a design office' }
  },
  {
    id: 'lod400', name: 'LOD 400',
    tag: { ar: 'تطلع Shop drawing يتنفذ', en: 'Issue a shop drawing that gets built' },
    given: { ar: 'موديل معماري وإنشائي، والتصميم المعتمد، وكتالوجات المعدات', en: 'Architectural and structural models, the approved design, and equipment catalogues' },
    make: { ar: 'موديل بالـ Fittings الحقيقية والـ Supports والـ Sleeves، من غير Clashes، وقطاعات وتفاصيل وحصر', en: 'A model with real fittings, supports and sleeves, clash-free, with sections, details and quantities' },
    fits: { ar: 'لو شغلك أو هدفك مكتب فني وتنفيذ', en: 'If you work in, or aim for, a technical office or site' }
  }
];

/** levels that have their data ready, per track. A track not listed here has all three open. */
export const OPEN_LEVELS: Record<string, LevelId[]> = {};
export const levelOpen = (trackId: string, level: LevelId) => (OPEN_LEVELS[trackId] ? OPEN_LEVELS[trackId].includes(level) : true);

/** what the student hands in at each level, track by track */
export const TRACK_LEVELS: Record<string, Record<LevelId, T2>> = {
  loads: {
    concept: { ar: 'حمل تقريبي بالـ Rules of thumb (م²/TR) واختيار نوع النظام', en: 'Rule-of-thumb load (m²/TR) and the system type' },
    lod200: { ar: 'حمل كل غرفة على HAP، والهواء النقي، وجدول الوحدات', en: 'Room-by-room HAP loads, outdoor air and the unit schedule' },
    lod400: { ar: 'مراجعة الحمل على الوحدات المعتمدة من الكتالوج، وجدول Equipment نهائي', en: 'Load check against the approved catalogue units, and the final equipment schedule' }
  },
  ets: {
    concept: { ar: 'سعة الـ ETS ومساحة الغرفة و Schematic مبدئي', en: 'ETS capacity, room area and a preliminary schematic' },
    lod200: { ar: 'حسابات المبادلات والطلمبات، و Schematic كامل، وبلان الغرفة', en: 'Heat exchanger and pump calculations, the full schematic and the room layout' },
    lod400: { ar: 'موديل الغرفة بالمحابس والـ Supports والقواعد، وقطاعات وتفاصيل التركيب', en: 'Room model with valves, supports and plinths, with sections and installation details' }
  },
  duct: {
    concept: { ar: 'Single line للدكت، ومقاسات الـ Shafts، وأماكن الوحدات', en: 'Single-line ducts, shaft sizes and unit locations' },
    lod200: { ar: 'مقاسات Equal Friction، وموديل الدكت والـ Diffusers، وشيت تصميم', en: 'Equal-friction sizes, the duct and diffuser model, and a design sheet' },
    lod400: { ar: 'Shop drawing: Fittings حقيقية، مناسيب، Hangers، Access doors، وقطاعات', en: 'Shop drawing: real fittings, levels, hangers, access doors and sections' }
  },
  garage: {
    concept: { ar: 'هواء التهوية والدخان، واختيار Jet fans أو دكت، وأماكن الـ Shafts', en: 'Ventilation and smoke airflows, jet fans or ducted, and shaft locations' },
    lod200: { ar: 'حسابات كاملة، وتوزيع المراوح والحساسات، وجدول المراوح', en: 'Full calculations, fan and sensor layout, and the fan schedule' },
    lod400: { ar: 'Shop drawing بتثبيت المراوح والتنسيق مع الكمرات والخدمات التانية', en: 'Shop drawing with fan fixing and coordination with beams and other services' }
  },
  stair: {
    concept: { ar: 'معايير التصميم، وهواء تقريبي، ومكان المروحة والـ Shaft', en: 'Design criteria, approximate airflow, and the fan and shaft location' },
    lod200: { ar: 'حساب الهواء حسب NFPA 92، واختيار المروحة، و Riser diagram', en: 'Airflow per NFPA 92, fan selection and the riser diagram' },
    lod400: { ar: 'Shop drawing للـ Shaft وفتحات الحقن والـ Relief damper وتفاصيل السطح', en: 'Shop drawing of the shaft, injection grilles, relief damper and roof details' }
  },
  fire: {
    concept: { ar: 'تصنيف الخطورة، ونوع النظام، وحجم الخزان والطلمبة تقريبي', en: 'Hazard classification, system type, and approximate tank and pump sizes' },
    lod200: { ar: 'توزيع الرشاشات، ومقاسات المواسير، وحساب هيدروليكي', en: 'Sprinkler layout, pipe sizes and the hydraulic calculation' },
    lod400: { ar: 'Shop drawing: مناسيب، Hangers، Couplings، تنسيق مع الدكت، و Cut lengths', en: 'Shop drawing: levels, hangers, couplings, coordination with ducts, and cut lengths' }
  },
  'pump-room': {
    concept: { ar: 'تصرف وضغط الطلمبات، ومساحة الغرفة، و Schematic', en: 'Pump flow and head, room area and a schematic' },
    lod200: { ar: 'ترتيب الغرفة، وخطوط السحب والطرد بالمقاسات، وبلان وقطاع', en: 'Room arrangement, sized suction and discharge lines, plan and section' },
    lod400: { ar: 'موديل بالطلمبات المعتمدة والمحابس والـ Supports والقواعد، وتفاصيل تركيب', en: 'Model with the approved pumps, valves, supports and plinths, and installation details' }
  },
  ws: {
    concept: { ar: 'الاستهلاك اليومي، وحجم الخزانات، ونظام التغذية ومناطق الضغط', en: 'Daily demand, tank volumes, the supply system and pressure zones' },
    lod200: { ar: 'Fixture units، ومقاسات المواسير، واختيار الطلمبات، و Riser', en: 'Fixture units, pipe sizes, pump selection and the riser' },
    lod400: { ar: 'Shop drawing للحمامات: مناسيب المخارج، Sleeves، Supports، وتفاصيل', en: 'Bathroom shop drawings: outlet levels, sleeves, supports and details' }
  },
  dr: {
    concept: { ar: 'أماكن الأعمدة والـ Shafts، ونظام الصرف والتهوية، ونقطة التوصيل', en: 'Stack and shaft locations, the drainage and vent system, and the connection point' },
    lod200: { ar: 'مقاسات الفروع والأعمدة والتهوية، والميول، و Riser', en: 'Branch, stack and vent sizes, slopes and the riser' },
    lod400: { ar: 'Shop drawing بالميول والمناسيب الحقيقية، Sleeves، وتفاصيل وغرف التفتيش', en: 'Shop drawing with real slopes and levels, sleeves, details and inspection chambers' }
  }
};
