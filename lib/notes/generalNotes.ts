/**
 * General Notes generator (Hamada approved, Nov 2026): the engineer picks the system, the project type and the code,
 * and downloads the drawing's general notes as Word. Notes are in English, as they go on the drawings.
 *
 * Built from: a base set per system + the code's references and code-specific notes + notes for the project type.
 * Values are typical defaults; the engineer must check them against the project specification.
 */

export type Sys = 'hvac' | 'fire' | 'plumbing';
export type PType = 'residential' | 'office' | 'mall' | 'hospital' | 'hotel' | 'warehouse';
export type Code = 'sbc' | 'ecp' | 'intl';

export const SYSTEMS: { id: Sys; ar: string; en: string }[] = [
  { id: 'hvac', ar: 'تكييف وتهوية (HVAC)', en: 'HVAC' },
  { id: 'fire', ar: 'مكافحة حريق', en: 'Fire fighting' },
  { id: 'plumbing', ar: 'صحي (Plumbing & Drainage)', en: 'Plumbing & drainage' }
];
export const TYPES: { id: PType; ar: string; en: string }[] = [
  { id: 'residential', ar: 'سكني', en: 'Residential' },
  { id: 'office', ar: 'إداري / مكاتب', en: 'Office' },
  { id: 'mall', ar: 'مول / تجاري', en: 'Mall / retail' },
  { id: 'hospital', ar: 'مستشفى', en: 'Hospital' },
  { id: 'hotel', ar: 'فندق', en: 'Hotel' },
  { id: 'warehouse', ar: 'مخزن / صناعي', en: 'Warehouse / industrial' }
];
export const CODES: { id: Code; ar: string; en: string }[] = [
  { id: 'sbc', ar: 'الكود السعودي (SBC)', en: 'Saudi Building Code (SBC)' },
  { id: 'ecp', ar: 'الكود المصري', en: 'Egyptian Code' },
  { id: 'intl', ar: 'دولي (NFPA / ASHRAE / IPC)', en: 'International (NFPA / ASHRAE / IPC)' }
];

const REFS: Record<Sys, Record<Code, string[]>> = {
  hvac: {
    sbc: ['SBC 501 Saudi Mechanical Code', 'SBC 601 / 602 Saudi Energy Conservation Code', 'SBC 801 Saudi Fire Code (smoke control and fire dampers)', 'ASHRAE 62.1 Ventilation for Acceptable Indoor Air Quality', 'SMACNA HVAC Duct Construction Standards'],
    ecp: ['Egyptian Code for Air Conditioning and Refrigeration', 'Egyptian Code for Energy Efficiency in Buildings', 'Egyptian Fire Protection Code (smoke control and fire dampers)', 'ASHRAE 62.1 Ventilation for Acceptable Indoor Air Quality', 'SMACNA HVAC Duct Construction Standards'],
    intl: ['IMC International Mechanical Code', 'ASHRAE 62.1 Ventilation for Acceptable Indoor Air Quality', 'ASHRAE 90.1 Energy Standard', 'NFPA 90A Installation of Air-Conditioning and Ventilating Systems', 'NFPA 92 Smoke Control Systems', 'SMACNA HVAC Duct Construction Standards']
  },
  fire: {
    sbc: ['SBC 801 Saudi Fire Code', 'SBC 201 Saudi Building Code — General', 'NFPA 13 Installation of Sprinkler Systems', 'NFPA 14 Standpipe and Hose Systems', 'NFPA 20 Stationary Fire Pumps', 'NFPA 10 Portable Fire Extinguishers', 'Civil Defense requirements (KSA)'],
    ecp: ['Egyptian Fire Protection Code', 'NFPA 13 Installation of Sprinkler Systems', 'NFPA 14 Standpipe and Hose Systems', 'NFPA 20 Stationary Fire Pumps', 'NFPA 10 Portable Fire Extinguishers', 'Civil Protection Authority requirements (Egypt)'],
    intl: ['IFC International Fire Code', 'NFPA 13 Installation of Sprinkler Systems', 'NFPA 14 Standpipe and Hose Systems', 'NFPA 20 Stationary Fire Pumps', 'NFPA 24 Private Fire Service Mains', 'NFPA 10 Portable Fire Extinguishers', 'NFPA 25 Inspection, Testing and Maintenance']
  },
  plumbing: {
    sbc: ['SBC 701 Saudi Plumbing Code', 'SBC 702 Saudi Private Sewage Code', 'SBC 601 / 602 Saudi Energy Conservation Code (water heating)', 'Local water and sewage authority requirements'],
    ecp: ['Egyptian Code for Sanitary Installations in Buildings', 'Egyptian Code for Water and Wastewater Networks', 'Local water and wastewater company requirements'],
    intl: ['IPC International Plumbing Code', 'UPC Uniform Plumbing Code (where adopted)', 'ASPE Plumbing Engineering Design Handbook', 'ASSE / NSF standards for products in contact with potable water']
  }
};

const BASE: Record<Sys, string[]> = {
  hvac: [
    'All dimensions are in millimetres and all levels in metres unless noted otherwise.',
    'Do not scale from drawings. Verify all dimensions and levels on site before fabrication.',
    'Drawings are diagrammatic and show the general arrangement only. Coordinate the final routing with architectural, structural, electrical and other MEP drawings before installation.',
    'Ductwork shall be galvanized steel, fabricated, sealed and supported to SMACNA for the pressure class shown in the specification.',
    'Duct sizes shown are clear internal dimensions. Where ducts are internally lined, increase the sheet-metal size by the lining thickness.',
    'All supply and return ducts in unconditioned spaces, and all outdoor-air ducts, shall be thermally insulated per the specification.',
    'Provide flexible connections at every fan and air-handling unit connection.',
    'Flexible duct runs to diffusers shall not exceed 1.5 m in length and shall be installed without sharp bends or sag.',
    'Provide volume control dampers at every branch take-off and in each branch to a diffuser or grille, accessible for balancing.',
    'Provide fire / smoke dampers where ducts penetrate fire-rated walls and floors, with access panels for inspection and reset.',
    'Provide access doors in ceilings for all dampers, valves, filters and equipment requiring maintenance. Coordinate locations with the architect.',
    'Condensate drain from every cooling coil shall be trapped and run at a minimum slope of 1% to the nearest approved drain point.',
    'Refrigerant piping shall be ACR-grade copper, insulated, sized and installed per the equipment manufacturer\'s instructions.',
    'Equipment shall be mounted on vibration isolators. Provide clear access space for maintenance per the manufacturer.',
    'Outdoor-air intakes shall be located at least 3 m from any exhaust outlet, plumbing vent or other contaminant source.',
    'All diffusers, grilles and louvres to be coordinated with the reflected ceiling plan before ordering.',
    'The system shall be tested, adjusted and balanced (TAB) by an approved agency, and the final report submitted before handover.',
    'Shop drawings, material submittals and equipment selections shall be approved by the engineer before fabrication or ordering.'
  ],
  fire: [
    'All dimensions are in millimetres and all levels in metres unless noted otherwise.',
    'Drawings are diagrammatic. Coordinate the routing with architectural, structural and other MEP services before installation.',
    'The contractor shall submit hydraulic calculations and shop drawings for approval by the engineer and the authority having jurisdiction before installation.',
    'Fire-fighting pipes 50 mm and below shall be black steel Schedule 40, screwed. Pipes 65 mm and above shall be black steel Schedule 40 grooved or welded, unless noted otherwise in the specification.',
    'All piping, valves, fittings, sprinklers and equipment shall be UL listed / FM approved for fire protection service.',
    'Pipe hangers and supports shall be per NFPA 13. Provide seismic bracing where required by the code.',
    'Sprinkler spacing, coverage and distance from walls shall be per NFPA 13 for the hazard classification shown.',
    'Sprinklers shall be installed below obstructions wider than 1.2 m (ducts, cable trays) where they obstruct the spray pattern.',
    'Each floor / zone shall be provided with a zone control valve assembly: supervised isolating valve, flow switch, test and drain valve, and pressure gauge.',
    'Provide inspector\'s test connection at the hydraulically most remote point of each zone, piped to a drain.',
    'Provide auxiliary drains at all trapped sections of piping.',
    'All supervisory and flow devices shall be connected to the fire alarm system. Coordinate with the electrical / fire alarm contractor.',
    'Fire pump set (electric, diesel and jockey) shall be per NFPA 20, with its controllers, test header and flow meter.',
    'Fire department connection shall be located on the building façade facing the access road, at a location approved by the civil defense.',
    'Fire-rated penetrations shall be sealed with an approved firestop system matching the rating of the wall or floor.',
    'All piping shall be hydrostatically tested at 13.8 bar (200 psi) for 2 hours, or at 3.5 bar above the maximum working pressure where that is greater.',
    'Pipes shall be painted red or identified with red bands and flow-direction labels per the specification.',
    'Portable fire extinguishers shall be provided per NFPA 10, type and distance as shown on the plans.'
  ],
  plumbing: [
    'All dimensions are in millimetres and all levels in metres unless noted otherwise.',
    'Drawings are diagrammatic. Coordinate the routing with architectural, structural and other MEP services before installation.',
    'Domestic cold and hot water pipes shall be PPR PN20 (or as specified), insulated where required by the specification.',
    'Drainage, waste and vent pipes shall be uPVC (DWV) per the specification, with solvent-cemented joints.',
    'Minimum slope of horizontal drainage pipes: 2% for pipes 65 mm and smaller, and 1% for pipes 80 mm to 150 mm, unless noted otherwise.',
    'Provide cleanouts at the base of every stack, at every change of direction greater than 45°, and at intervals not exceeding 15 m on horizontal runs.',
    'Every fixture shall be trapped and vented. Vent pipes shall terminate at least 300 mm above the roof and 3 m away from any air intake.',
    'Provide isolating valves on every branch serving a group of fixtures and on each fixture connection.',
    'Provide water hammer arrestors at quick-closing valves and at the ends of long branches.',
    'Provide pipe sleeves where pipes pass through walls and slabs. Seal fire-rated penetrations with an approved firestop system.',
    'Floor drains shall be provided with trap primers or deep-seal traps where they are not used regularly.',
    'Hot water system shall maintain a storage temperature of at least 60°C. Provide thermostatic mixing valves where outlet temperature must be limited.',
    'Water supply pipes shall be pressure tested at 1.5 times the working pressure (minimum 10 bar) for 2 hours with no pressure drop.',
    'Drainage pipes shall be tested with a water column of 3 m (or air test) for 15 minutes with no leakage.',
    'The complete water system shall be flushed and disinfected before handover per the specification.',
    'Provide manholes and inspection chambers at junctions, changes of direction and at maximum 30 m spacing on external networks.'
  ]
};

const BY_CODE: Record<Sys, Record<Code, string[]>> = {
  hvac: {
    sbc: ['Outdoor-air rates and exhaust rates shall be per SBC 501 and ASHRAE 62.1.', 'Equipment efficiency (EER / COP / IPLV) shall meet the minimum values of the Saudi Energy Conservation Code and SASO requirements.', 'Smoke control and smoke exhaust systems shall be per SBC 801 and approved by the Civil Defense.'],
    ecp: ['Outdoor-air rates and exhaust rates shall be per the Egyptian Code for Air Conditioning and ASHRAE 62.1.', 'Equipment efficiency shall meet the Egyptian energy efficiency code and labelling requirements.', 'Smoke control systems shall be per the Egyptian Fire Protection Code and approved by the Civil Protection Authority.'],
    intl: ['Outdoor-air rates shall be per ASHRAE 62.1 and exhaust rates per IMC.', 'Equipment efficiency shall meet ASHRAE 90.1 minimum values.', 'Smoke control systems shall be per NFPA 92 and the local authority.']
  },
  fire: {
    sbc: ['The complete fire protection system shall be approved by the Saudi Civil Defense before operation.', 'Water storage for fire fighting shall be sized per SBC 801 and NFPA for the required duration of the most demanding system.'],
    ecp: ['The complete fire protection system shall be approved by the Civil Protection Authority before operation.', 'Water storage for fire fighting shall be sized per the Egyptian Fire Protection Code for the required duration.'],
    intl: ['The complete fire protection system shall be approved by the authority having jurisdiction before operation.', 'Water supply duration and storage shall be per NFPA 13 / NFPA 14 for the hazard classification.']
  },
  plumbing: {
    sbc: ['Fixture units, pipe sizing and venting shall be per SBC 701.', 'Water conservation fixtures (flow rates) shall meet the Saudi water conservation requirements.'],
    ecp: ['Fixture units, pipe sizing and venting shall be per the Egyptian Code for Sanitary Installations.', 'Connection to the public network shall be per the requirements of the local water and wastewater company.'],
    intl: ['Fixture units, pipe sizing and venting shall be per IPC.', 'Backflow prevention shall be provided per IPC at every cross-connection risk.']
  }
};

const BY_TYPE: Record<Sys, Partial<Record<PType, string[]>>> = {
  hvac: {
    residential: ['Kitchens and toilets shall be provided with mechanical exhaust. Toilet exhaust fans shall be ducted to outside.', 'Split / VRF indoor units shall have condensate drains connected to the nearest floor drain or drain line, not to rainwater pipes.'],
    office: ['Meeting rooms and high-occupancy areas shall be provided with demand-controlled ventilation where shown.', 'Server / IT rooms shall be provided with dedicated 24/7 cooling with N+1 redundancy where shown.'],
    mall: ['Food-court kitchens shall be provided with grease exhaust per NFPA 96, with dedicated make-up air.', 'Atrium smoke exhaust shall be per the approved smoke-control strategy.', 'Each tenant unit shall be provided with a capped supply, return and exhaust connection and energy metering.'],
    hospital: ['Ventilation, filtration, pressure relationships and air-change rates shall be per ASHRAE 170 for each space type.', 'Operating theatres shall be provided with laminar-flow ceilings and HEPA filtration, maintained at positive pressure.', 'Isolation rooms shall be maintained at negative pressure with 100% exhaust and HEPA-filtered exhaust where required.', 'Hospital ductwork shall be cleaned and sealed before commissioning.'],
    hotel: ['Guest-room fan coil units shall be selected for a noise level of NC 30 or lower.', 'Guest-room bathrooms shall be exhausted continuously and corridors pressurised with treated fresh air.'],
    warehouse: ['Storage areas shall be ventilated or cooled to the temperature required by the stored goods.', 'Battery-charging areas shall be provided with continuous exhaust to remove hydrogen.']
  },
  fire: {
    residential: ['Residential sprinklers (quick response) shall be used in dwelling units where required by the code.', 'Landing valves shall be provided in every protected stair per the standpipe class.'],
    office: ['Office areas are classified Light Hazard; plant rooms and archives Ordinary Hazard Group 1 or 2 unless noted.', 'Server / IT rooms shall be protected by a clean-agent system where shown.'],
    mall: ['Retail areas are classified Ordinary Hazard Group 2 unless noted otherwise.', 'Kitchen hoods shall be protected by a wet-chemical suppression system interlocked with the gas supply.', 'Each tenant unit shall be provided with a capped sprinkler connection for the tenant fit-out.'],
    hospital: ['Patient areas shall use quick-response sprinklers.', 'Medical gas, MRI and electrical rooms shall be protected per the specification and code requirements.'],
    hotel: ['Guest rooms and corridors shall use quick-response sprinklers.', 'Kitchen hoods shall be protected by a wet-chemical suppression system interlocked with the gas supply.'],
    warehouse: ['Storage areas shall be protected per NFPA 13 for the commodity class and storage height. ESFR or in-rack sprinklers shall be used where shown.', 'Fire hydrants shall be provided around the building on the external fire main per NFPA 24.']
  },
  plumbing: {
    residential: ['Each apartment shall be provided with a water meter and an isolating valve at the entry.'],
    office: ['Pantry sinks shall be connected through a grease interceptor where required by the authority.'],
    mall: ['Food-court and restaurant drains shall discharge through a grease interceptor before joining the main drain.', 'Each tenant unit shall be provided with capped water and drainage connections with a sub-meter.'],
    hospital: ['Laboratory and chemical waste shall be collected separately and neutralised before discharge.', 'Hot water system shall be designed for legionella control, with circulation and anti-scald mixing at patient outlets.'],
    hotel: ['Hot water shall be circulated so that hot water reaches every guest-room outlet within 10 seconds.', 'Kitchen drainage shall pass through a grease interceptor before joining the main drain.'],
    warehouse: ['Loading-bay and vehicle-wash drains shall pass through an oil / sand interceptor before discharge.']
  }
};

export function buildNotes(sys: Sys, type: PType, code: Code) {
  const sections = [
    { title: 'GENERAL', items: BASE[sys] },
    { title: 'CODES AND STANDARDS', items: [`The installation shall comply with the latest edition of the following codes and standards:`, ...REFS[sys][code].map((r) => `— ${r}`), ...BY_CODE[sys][code]] },
    ...(BY_TYPE[sys][type]?.length ? [{ title: `${TYPES.find((t) => t.id === type)!.en.toUpperCase()} REQUIREMENTS`, items: BY_TYPE[sys][type]! }] : [])
  ];
  const sysName = { hvac: 'HVAC', fire: 'FIRE FIGHTING', plumbing: 'PLUMBING & DRAINAGE' }[sys];
  return { title: `${sysName} — GENERAL NOTES`, sections };
}
