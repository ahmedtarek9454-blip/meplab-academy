/**
 * The monthly real project (Hamada, Nov 2026).
 *  - the student picks ONE track each month (fire design, heat loads, pump room, ETS room...)
 *  - the first project is free for any account holder; after that 200 EGP a month (InstaPay / Vodafone Cash)
 *  - diploma students get free months (STUDENT_FREE_MONTHS)
 *  - follow-up during the month, then grading: score + written notes on each item
 *  - a project that is fully correct (full mark) earns FULL_MARK_DISCOUNT_PCT off the next month (Hamada, 30 Nov 2026)
 *  - submissions go to Google Classroom; the top 3 are shown on the page
 *
 * To start a new month: change MONTH and DUE, edit the tracks' briefs, move last month's top 3 into WINNERS.
 */

export const MONTHLY_PRICE_EGP = 200;
export const FULL_MARK_DISCOUNT_PCT = 50;
/** free months for Revit Mechanical diploma students — Hamada can change the number */
export const STUDENT_FREE_MONTHS: number = 2;
/** the projects' own Google Classroom; until it exists, students join on WhatsApp */
export const PROJECT_CLASSROOM_URL: string | null = process.env.NEXT_PUBLIC_PROJECT_CLASSROOM_URL || null;

export const MONTH = '2026-12'; // YYYY-MM
export const DUE = '2026-12-28'; // YYYY-MM-DD

type T2 = { ar: string; en: string };
export type Track = {
  id: string;
  name: T2;      // short track name
  title: T2;     // this month's project in the track
  brief: T2;
  scope: T2[];
  deliverables: T2[];
  grading: (T2 & { pts: number })[]; // must add up to 100
  tools: string[];
};

export const TRACKS: Track[] = [
  {
    id: 'loads',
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
  }
];

/** last month's top 3 — empty until the first month is graded */
export const WINNERS: { month: string; items: { name: string; track?: string; score: number; note?: string }[] } = {
  month: '',
  items: []
};
