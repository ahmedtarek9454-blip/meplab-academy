/**
 * General Notes generator (Hamada approved, Nov 2026): the engineer picks the system (HVAC, fire, water supply, drainage, condensate, electrical, medical gases),
 * internal or external works, the project type and the code,
 * and downloads the drawing's general notes as Word. Notes are in English, as they go on the drawings.
 *
 * Built from: a base set per system + the code's references and code-specific notes + notes for the project type.
 * Values are typical defaults; the engineer must check them against the project specification.
 */

type OldSys = 'hvac' | 'fire' | 'plumbing';
export type Sys = 'hvac' | 'fire' | 'ws' | 'drainage' | 'condensate' | 'elec' | 'medgas';
export type Scope = 'internal' | 'external';
export type PType = 'residential' | 'office' | 'mall' | 'hospital' | 'hotel' | 'warehouse';
export type Code = 'sbc' | 'ecp' | 'intl';

export const SYSTEMS: { id: Sys; ar: string; en: string }[] = [
  { id: 'hvac', ar: 'تكييف وتهوية (HVAC)', en: 'HVAC' },
  { id: 'fire', ar: 'مكافحة حريق', en: 'Fire fighting' },
  { id: 'ws', ar: 'تغذية مياه (Water Supply)', en: 'Water supply' },
  { id: 'drainage', ar: 'صرف (Drainage)', en: 'Drainage' },
  { id: 'condensate', ar: 'صرف التكييف (Condensate)', en: 'Condensate drain' },
  { id: 'elec', ar: 'كهرباء', en: 'Electrical' },
  { id: 'medgas', ar: 'غازات طبية', en: 'Medical gases' }
];
export const SCOPES: { id: Scope; ar: string; en: string }[] = [
  { id: 'internal', ar: 'داخلي (جوه المبنى)', en: 'Internal (inside the building)' },
  { id: 'external', ar: 'خارجي (الموقع العام والشبكات)', en: 'External (site and networks)' }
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
  { id: 'intl', ar: 'دولي (NFPA / ASHRAE / IPC / IEC)', en: 'International (NFPA / ASHRAE / IPC / IEC)' }
];

const REFS: Record<OldSys, Record<Code, string[]>> = {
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

const BASE: Record<OldSys, string[]> = {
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
    'Fire department connection shall be located on the building facade facing the access road, at a location approved by the civil defense.',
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

const BY_CODE: Record<OldSys, Record<Code, string[]>> = {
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

const BY_TYPE: Record<OldSys, Partial<Record<PType, string[]>>> = {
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

const DIMS = 'All dimensions are in millimetres and all levels in metres unless noted otherwise.';
const COORD = 'Drawings are diagrammatic. Coordinate the routing with architectural, structural and other MEP services before installation.';
const SUBMIT = 'Shop drawings and material submittals shall be approved by the engineer before ordering or installation.';
const SLEEVES = 'Provide pipe sleeves where pipes pass through walls and slabs. Seal fire-rated penetrations with an approved firestop system.';
const EXIST = 'Before excavation, locate and protect all existing underground services. Hand-dig trial pits where services are expected.';
const ASBUILT = 'Record the as-built routes, levels and depths of all buried services before backfilling and submit as-built drawings.';

/** notes for work inside the building */
const INTERNAL: Record<Sys, string[]> = {
  hvac: BASE.hvac,
  fire: BASE.fire,
  ws: [
    DIMS, COORD,
    'Cold and hot water pipes shall be PPR PN20 (or as specified). Hot water and hot water return pipes shall be insulated per the specification.',
    'Pipe sizes are based on fixture units and a maximum velocity of 2.0 m/s. Do not reduce sizes without the engineer\'s approval.',
    'Provide an isolating valve on every riser, on every branch serving a group of fixtures and at each fixture connection.',
    'Provide pressure reducing valves where the static pressure at fixtures exceeds 5.5 bar.',
    'Provide water hammer arrestors at quick-closing valves and at the ends of long branches.',
    'Provide backflow prevention at every connection that presents a cross-connection risk (hose bibbs, irrigation, equipment make-up).',
    'Hot water shall be stored at not less than 60°C. Provide thermostatic mixing valves where the outlet temperature must be limited.',
    'Provide automatic air vents at the high points of risers and drain valves at the low points.',
    'Pipes shall be supported at the spacing recommended by the manufacturer, with allowance for thermal expansion of hot water pipes.',
    SLEEVES,
    'Water pipes shall not be routed above electrical panels, switchgear or transformer rooms.',
    'Piping shall be pressure tested at 1.5 times the working pressure (minimum 10 bar) for 2 hours with no pressure drop, before concealment.',
    'The complete system shall be flushed and disinfected before handover per the specification, and water samples tested.',
    'Pipes shall be identified by colour bands and flow-direction labels per the specification.',
    SUBMIT
  ],
  drainage: [
    DIMS, COORD,
    'Soil, waste and vent pipes shall be uPVC (DWV) per the specification, with solvent-cemented joints.',
    'Minimum slope of horizontal drainage pipes: 2% for pipes 65 mm and smaller, and 1% for pipes 80 mm to 150 mm, unless noted otherwise.',
    'Changes of direction shall be made with 45° bends and Y-branches. 90° short-radius bends and T-branches shall not be used on horizontal drains.',
    'Provide cleanouts at the base of every stack, at every change of direction greater than 45°, and at intervals not exceeding 15 m on horizontal runs.',
    'Every fixture shall be trapped and vented. Trap seal depth shall be not less than 50 mm.',
    'Vent pipes shall terminate at least 300 mm above the roof and 3 m away from any air intake or openable window.',
    'Floor drains shall be provided with trap primers or deep-seal traps where they are not used regularly.',
    'Soil and waste stacks shall be separate where shown, and connected only at the manhole or as shown on the riser diagram.',
    'Drainage pipes shall not be routed above electrical rooms, food preparation areas or operating rooms.',
    'Provide expansion joints on uPVC stacks at every floor, and firestop collars at fire-rated slabs and walls.',
    SLEEVES,
    'Roof drains and rainwater pipes shall be separate from the soil and waste system.',
    'Drainage pipes shall be tested with a water head of 3 m (or by air test) for 15 minutes with no leakage, before concealment.',
    SUBMIT
  ],
  condensate: [
    DIMS, COORD,
    'Condensate drain pipes shall be uPVC (or as specified), with solvent-cemented joints.',
    'Condensate pipes shall be insulated with closed-cell elastomeric insulation, minimum 13 mm thick, to prevent sweating.',
    'Minimum slope of condensate pipes is 1% in the direction of flow. Pipes shall not sag between supports.',
    'Minimum pipe size is 25 mm for a single unit. Common headers shall be sized for the number of units connected, as shown.',
    'Provide a trap at every air-handling unit and fan coil unit, with a seal depth suited to the fan static pressure.',
    'Provide a cleanout at the upstream end of every header and at every change of direction.',
    'Condensate shall discharge to the nearest floor drain or drainage stack through an air gap. Direct connection to soil or waste pipes is not allowed.',
    'Where gravity drainage is not possible, provide a condensate pump with a high-level switch interlocked to stop the unit.',
    'Units installed above ceilings shall be provided with a secondary drain pan, or a float switch that stops the unit on high level.',
    'Condensate pipes shall not be routed above electrical panels.',
    'Every condensate line shall be tested by pouring water into the drain pan and checking for free flow and leaks, before the ceiling is closed.',
    SUBMIT
  ],
  elec: [
    DIMS,
    'Drawings are diagrammatic. Coordinate the exact position of outlets, luminaires and equipment with architectural, interior and MEP drawings before installation.',
    'All wiring shall be copper conductors, PVC insulated (or LSZH where specified), drawn in concealed conduits or laid on cable trays as shown.',
    'Minimum conductor size is 1.5 mm2 for lighting circuits and 2.5 mm2 for socket circuits, unless a larger size is shown or required by the authority.',
    'Every circuit shall include a separate protective earth conductor. Conduits and trays shall not be used as the only earth path.',
    'Socket outlets and all circuits in wet areas shall be protected by 30 mA residual current devices.',
    'Mounting heights to centre from finished floor, unless noted: switches 1.20 m, socket outlets 0.40 m, worktop sockets 1.10 m, distribution boards 1.80 m to top.',
    'Power, lighting, low-current and fire alarm circuits shall be run in separate conduits and trunking compartments.',
    'Cables for fire alarm, emergency lighting and life-safety equipment shall be fire-rated as specified.',
    'Voltage drop from the main board to the farthest point shall stay within the limit of the code.',
    'Distribution boards shall be labelled, with a typed circuit schedule fixed inside the door, and with 20% spare ways.',
    'All exposed metalwork, cable trays, pipes and equipment frames shall be bonded to the earthing system.',
    'Equipment in wet areas shall be minimum IP44. Maintain the bathroom zones of the code for outlets and switches.',
    'Emergency and exit luminaires shall be provided along all escape routes, with the battery duration required by the code.',
    'Fire-rated penetrations shall be sealed with an approved firestop system.',
    'The installation shall be tested for continuity, insulation resistance, earth fault loop impedance and RCD operation, and test certificates submitted before energising.',
    SUBMIT
  ],
  medgas: [
    DIMS, COORD,
    'Medical gas pipes shall be seamless, degreased, medical-grade copper tubes, delivered capped and marked by the manufacturer.',
    'Joints shall be brazed with a silver brazing alloy without flux, with a continuous purge of oil-free dry nitrogen inside the pipe.',
    'Pipes and fittings shall be kept capped and clean at all times. Any pipe found open or contaminated shall be rejected.',
    'Provide a zone valve box for each department or zone, in an accessible position in the corridor, with a pressure gauge for each gas.',
    'Provide area alarm panels at the nurse stations and a master alarm panel at a continuously attended location, as shown.',
    'Terminal units shall be gas-specific and non-interchangeable, of the standard shown, mounted at 1.40 m to centre unless noted otherwise.',
    'Pipes shall be identified with the gas name, colour code and flow direction at intervals not exceeding 6 m, at every valve and on both sides of walls.',
    'Medical gas pipes shall be supported with copper-compatible supports at the spacing required by the standard, and separated from electrical services.',
    'Pipes passing through walls and slabs shall be sleeved. Seal fire-rated penetrations with an approved firestop system.',
    'Medical vacuum and anaesthetic gas scavenging pipes shall be sized as shown and terminated outside away from air intakes.',
    'Each section shall be pressure tested at 1.5 times the working pressure (not less than 10 bar for pressure gases), followed by a 24-hour standing pressure test.',
    'Cross-connection, flow, pressure drop, alarm, purity and gas identity tests shall be carried out on the complete system.',
    'The system shall be verified and certified by an approved independent verifier before use on patients.',
    SUBMIT
  ]
};

/** notes for external works: site networks, buried services, outdoor plant */
const EXTERNAL: Record<Sys, string[]> = {
  hvac: [
    DIMS,
    'Coordinate the position of outdoor equipment with structural drawings for plinths, loads and roof waterproofing.',
    'Outdoor units, chillers and air-handling units shall be installed on concrete plinths with vibration isolators, with the maintenance and airflow clearances of the manufacturer.',
    'External ductwork shall be weatherproof: sealed joints, insulation protected by aluminium cladding, and tops sloped to shed water.',
    'External pipe insulation shall be protected by aluminium cladding or a UV-resistant finish, with joints sealed against water.',
    'Buried chilled water pipes shall be factory pre-insulated with an HDPE jacket, laid on a sand bed with warning tape above.',
    'Provide expansion loops or compensators on external pipe runs as shown.',
    'Louvres and outdoor air intakes shall have bird screens, and be at least 3 m from exhaust outlets and plumbing vents.',
    'Roof penetrations shall be made with curbs and flashed and sealed by the waterproofing contractor.',
    'Equipment on roofs shall be bonded to the lightning protection and earthing system.',
    'Condensate and drain connections from outdoor equipment shall be piped to the nearest roof drain.',
    SUBMIT
  ],
  fire: [
    DIMS, EXIST,
    'The underground fire main shall be installed per NFPA 24, with pipes and fittings listed for fire service (ductile iron or HDPE as specified).',
    'Minimum cover over the fire main is 0.80 m, and 0.90 m under roads and driveways.',
    'Pipes shall be laid on a 150 mm sand bed, surrounded with sand, and marked with warning tape 300 mm above the pipe.',
    'Provide concrete thrust blocks or restrained joints at every bend, tee, end cap and hydrant.',
    'Fire hydrants shall be located as shown, not less than 12 m from the building where space allows, with outlets facing the road.',
    'Provide an isolating valve on every hydrant branch, and sectional valves on the ring main as shown, with post indicators or valve chambers.',
    'The fire department connection shall be on the street side of the building, visible and accessible to the fire service.',
    'The underground main shall be flushed at the flow rate required by NFPA 24 before connection to the building systems.',
    'The underground main shall be hydrostatically tested at 13.8 bar, or 3.5 bar above the working pressure where greater, for 2 hours.',
    ASBUILT, SUBMIT
  ],
  ws: [
    DIMS, EXIST,
    'External water pipes shall be HDPE PE100 PN16 (or ductile iron as specified), suitable for potable water.',
    'Minimum cover over water pipes is 0.90 m, and 1.00 m under roads.',
    'Pipes shall be laid on a 150 mm sand bed, surrounded with sand, and marked with blue warning tape 300 mm above the pipe.',
    'Water pipes shall be laid at least 3.0 m horizontally from sewers. Where they cross, the water pipe shall be above the sewer with at least 0.50 m clear.',
    'Provide concrete thrust blocks at every bend, tee and end cap on pressure pipes.',
    'Isolating valves, air valves and washouts shall be installed in chambers with heavy-duty covers, as shown.',
    'Provide a water meter and backflow preventer at the connection to the public network, per the water authority.',
    'A tracer wire shall be laid with non-metallic pipes.',
    'The network shall be pressure tested at 1.5 times the working pressure for 2 hours, then flushed and disinfected before use.',
    'Connection to the public network shall be made only with the approval of the water authority.',
    ASBUILT, SUBMIT
  ],
  drainage: [
    DIMS, EXIST,
    'External sewer pipes shall be uPVC SN8 (or as specified), with rubber ring joints.',
    'Pipes shall be laid to the gradients and invert levels shown, giving a self-cleansing velocity of not less than 0.75 m/s.',
    'Pipes shall be laid on granular bedding and surround per the specification. Pipes with less than 0.90 m cover under roads shall be encased in concrete.',
    'Provide manholes at every junction, change of direction, change of gradient or size, and at spacing not exceeding 30 m.',
    'Manhole covers shall be class D400 in roads and B125 in pedestrian and landscaped areas.',
    'Verify the invert level of the existing public sewer on site before starting any pipe laying, and report any difference to the engineer.',
    'Kitchen drains shall pass through a grease interceptor, and car park drains through an oil and sand interceptor, before the last manhole.',
    'Storm water shall not be connected to the foul sewer.',
    'Sewers shall be tested by water or air test, and manholes tested for watertightness, before backfilling.',
    'Connection to the public sewer shall be made only with the approval of the sewerage authority.',
    ASBUILT, SUBMIT
  ],
  condensate: [
    DIMS,
    'Condensate from outdoor and roof-mounted units shall be piped to the nearest roof drain or rainwater outlet. It shall not discharge onto walkways, facades or neighbouring property.',
    'External condensate pipes shall be UV-resistant or painted, and fixed to walls with brackets at the spacing of the manufacturer.',
    'Minimum slope of condensate pipes is 1% in the direction of flow.',
    'Where condensate is collected for reuse, pipe it to the collection tank shown, with an overflow to the storm drain.',
    'Vertical condensate drops on facades shall be coordinated with the architect and concealed where shown.',
    'Provide a trap at each unit as required by the manufacturer.',
    SUBMIT
  ],
  elec: [
    DIMS, EXIST,
    'Low voltage cables shall be buried at a depth of not less than 0.80 m, and medium voltage cables at not less than 1.00 m, to the top of the cable.',
    'Buried cables shall be laid on a 100 mm sand bed, covered with sand and cable protection tiles, with yellow warning tape 300 mm above.',
    'Cables crossing roads shall be drawn in uPVC ducts encased in concrete, with at least 25% spare ducts.',
    'Provide handholes or manholes at every change of direction, at road crossings and at spacing suitable for cable pulling.',
    'Keep at least 300 mm between power cables and other services, and separate power from low-current cables.',
    'External luminaires, junction boxes and equipment shall be minimum IP65, corrosion-resistant and suitable for the site ambient temperature.',
    'Lighting poles shall be installed on concrete foundations with anchor bolts, each with a fused cut-out and an earth connection.',
    'Provide earth pits with inspection covers as shown. The measured earth resistance shall meet the value required by the code and the utility.',
    'Transformers, ring main units and generators shall be installed with the clearances required by the utility and the manufacturer.',
    'Cables shall be tested for insulation resistance and continuity before and after laying.',
    ASBUILT, SUBMIT
  ],
  medgas: [
    DIMS, EXIST,
    'The bulk liquid oxygen system shall be located outdoors, with the separation distances required by the standard from buildings, openings, roads and combustible materials.',
    'The bulk oxygen compound shall be on a non-combustible concrete base, fenced, lit and accessible to the delivery tanker.',
    'Manifold rooms and plant rooms shall be ventilated, kept free of oil and grease, and used for medical gases only.',
    'Buried medical gas pipes shall be protected against corrosion and laid in a continuous duct or sleeve, with warning tape above.',
    'Minimum cover over buried medical gas pipes is 0.90 m. No joints shall be made inside road crossings.',
    'Provide an emergency oxygen inlet on the outside of the building where required by the standard.',
    'Medical air intakes shall be located outdoors, above roof level, away from exhausts, vents and vehicle fumes.',
    'Vacuum and scavenging exhausts shall discharge outdoors, away from air intakes, doors and openable windows.',
    'External pipes shall be identified with the gas name, colour code and flow direction.',
    ASBUILT, SUBMIT
  ]
};

const REFS2: Record<Sys, Record<Code, string[]>> = {
  hvac: REFS.hvac,
  fire: REFS.fire,
  ws: {
    sbc: ['SBC 701 Saudi Plumbing Code', 'SBC 601 / 602 Saudi Energy Conservation Code (water heating)', 'National Water Company requirements'],
    ecp: ['Egyptian Code for Sanitary Installations in Buildings', 'Egyptian Code for Water and Wastewater Networks', 'Local water company requirements'],
    intl: ['IPC International Plumbing Code', 'ASPE Plumbing Engineering Design Handbook', 'NSF / ANSI 61 Drinking Water System Components']
  },
  drainage: {
    sbc: ['SBC 701 Saudi Plumbing Code', 'SBC 702 Saudi Private Sewage Code', 'National Water Company requirements'],
    ecp: ['Egyptian Code for Sanitary Installations in Buildings', 'Egyptian Code for Water and Wastewater Networks', 'Local wastewater company requirements'],
    intl: ['IPC International Plumbing Code', 'ASPE Plumbing Engineering Design Handbook', 'EN 12056 Gravity Drainage Systems Inside Buildings (where specified)']
  },
  condensate: {
    sbc: ['SBC 501 Saudi Mechanical Code', 'SBC 701 Saudi Plumbing Code'],
    ecp: ['Egyptian Code for Air Conditioning and Refrigeration', 'Egyptian Code for Sanitary Installations in Buildings'],
    intl: ['IMC International Mechanical Code', 'IPC International Plumbing Code', 'Equipment manufacturer\'s installation instructions']
  },
  elec: {
    sbc: ['SBC 401 Saudi Electrical Code', 'Saudi Electricity Company (SEC) distribution standards', 'SASO / IEC product standards', 'SBC 801 Saudi Fire Code (emergency systems)'],
    ecp: ['Egyptian Code for Electrical Installations in Buildings', 'Electricity distribution company requirements', 'IEC product standards', 'Egyptian Fire Protection Code (emergency systems)'],
    intl: ['IEC 60364 Low-Voltage Electrical Installations', 'NFPA 70 National Electrical Code (where specified)', 'NFPA 101 Life Safety Code (emergency systems)', 'IEC product standards']
  },
  medgas: {
    sbc: ['NFPA 99 Health Care Facilities Code', 'HTM 02-01 Medical Gas Pipeline Systems', 'ISO 7396-1 Medical Gas Pipeline Systems', 'Ministry of Health and CBAHI requirements', 'SBC 801 Saudi Fire Code'],
    ecp: ['HTM 02-01 Medical Gas Pipeline Systems', 'ISO 7396-1 Medical Gas Pipeline Systems', 'NFPA 99 Health Care Facilities Code', 'Ministry of Health requirements'],
    intl: ['NFPA 99 Health Care Facilities Code', 'ISO 7396-1 Medical Gas Pipeline Systems', 'HTM 02-01 Medical Gas Pipeline Systems', 'NFPA 55 Compressed Gases and Cryogenic Fluids Code']
  }
};

const BY_CODE2: Record<Sys, Record<Code, string[]>> = {
  hvac: BY_CODE.hvac,
  fire: BY_CODE.fire,
  ws: {
    sbc: ['Fixture units and pipe sizing shall be per SBC 701.', 'Fixtures and fittings shall meet the Saudi water conservation flow rates.'],
    ecp: ['Fixture units and pipe sizing shall be per the Egyptian Code for Sanitary Installations.', 'Connection to the public network shall follow the local water company requirements.'],
    intl: ['Fixture units and pipe sizing shall be per IPC.', 'Backflow prevention shall be provided per IPC at every cross-connection risk.']
  },
  drainage: {
    sbc: ['Drainage fixture units, pipe sizing and venting shall be per SBC 701.'],
    ecp: ['Drainage fixture units, pipe sizing and venting shall be per the Egyptian Code for Sanitary Installations.'],
    intl: ['Drainage fixture units, pipe sizing and venting shall be per IPC.']
  },
  condensate: {
    sbc: ['Condensate disposal shall be per SBC 501.'],
    ecp: ['Condensate disposal shall be per the Egyptian Code for Air Conditioning.'],
    intl: ['Condensate disposal shall be per IMC.']
  },
  elec: {
    sbc: ['The installation shall be approved by the Saudi Electricity Company before connection.', 'Cable colours, earthing arrangement and metering shall be per SBC 401 and SEC.'],
    ecp: ['The installation shall be approved by the electricity distribution company before connection.', 'Cable colours, earthing arrangement and metering shall be per the Egyptian code and the distribution company.'],
    intl: ['The installation shall be approved by the local utility before connection.', 'Cable colours and the earthing arrangement shall be per the adopted code.']
  },
  medgas: {
    sbc: ['The standard governing terminal units, colour coding and testing shall be the one named in the project specification; standards shall not be mixed.', 'The system shall be accepted by the Ministry of Health requirements before use.'],
    ecp: ['The standard governing terminal units, colour coding and testing shall be the one named in the project specification; standards shall not be mixed.', 'The system shall be accepted by the Ministry of Health requirements before use.'],
    intl: ['The standard governing terminal units, colour coding and testing shall be the one named in the project specification; standards shall not be mixed.']
  }
};

const BY_TYPE2: Record<Sys, Partial<Record<PType, string[]>>> = {
  hvac: BY_TYPE.hvac,
  fire: BY_TYPE.fire,
  ws: {
    residential: ['Each apartment shall be provided with a water meter and an isolating valve at the entry.'],
    mall: ['Each tenant unit shall be provided with a capped, valved and sub-metered water connection.'],
    hospital: ['The hot water system shall be designed for legionella control, with circulation and anti-scald mixing at patient outlets.', 'Provide separate treated water systems (RO, dialysis, laboratory) where shown.'],
    hotel: ['Hot water shall be circulated so that it reaches every guest-room outlet within 10 seconds.']
  },
  drainage: {
    office: ['Pantry sinks shall be connected through a grease interceptor where required by the authority.'],
    mall: ['Food-court and restaurant drains shall discharge through a grease interceptor before joining the main drain.', 'Each tenant unit shall be provided with a capped drainage connection.'],
    hospital: ['Laboratory and chemical waste shall be collected separately and neutralised before discharge.', 'Drainage from isolation rooms and radioactive areas shall be treated as specified.'],
    hotel: ['Kitchen drainage shall pass through a grease interceptor before joining the main drain.'],
    warehouse: ['Loading-bay and vehicle-wash drains shall pass through an oil and sand interceptor before discharge.']
  },
  condensate: {
    hospital: ['Condensate from units serving operating rooms and clean areas shall not discharge to floor drains inside those rooms.'],
    hotel: ['Guest-room fan coil units shall each have a float switch that stops the unit on high condensate level.']
  },
  elec: {
    residential: ['Each apartment shall have its own distribution board and kWh meter.'],
    office: ['Provide underfloor or dado trunking for workstations as shown, with separate compartments for power and data.', 'Server rooms shall be fed from UPS with a dedicated earthing bar.'],
    mall: ['Each tenant unit shall be provided with an isolator and a kWh meter, with capacity as shown in the load schedule.'],
    hospital: ['Medical locations shall be wired per the group classification, with isolated power (IT) systems in operating rooms and intensive care.', 'Essential loads shall be fed from the emergency supply with the changeover time required by the code.'],
    hotel: ['Guest rooms shall have key-card energy-saving control, with sockets for the minibar and safe kept live.'],
    warehouse: ['Luminaires and equipment in hazardous or dusty areas shall be suitably rated for the classification of the area.']
  },
  medgas: {
    hospital: ['The number and type of terminal units in each room shall be per the room data sheets.', 'Operating rooms and intensive care units shall each have their own zone valve box and area alarm.', 'Gas sources shall have the primary, secondary and reserve supplies required by the standard.']
  }
};

const SYS_NAME: Record<Sys, string> = { hvac: 'HVAC', fire: 'FIRE FIGHTING', ws: 'WATER SUPPLY', drainage: 'DRAINAGE', condensate: 'CONDENSATE DRAIN', elec: 'ELECTRICAL', medgas: 'MEDICAL GASES' };

export function buildNotes(sys: Sys, type: PType, code: Code, scope: Scope = 'internal') {
  const base = scope === 'external' ? EXTERNAL[sys] : INTERNAL[sys];
  const byType = scope === 'internal' ? BY_TYPE2[sys][type] : undefined;
  const sections = [
    { title: scope === 'external' ? 'GENERAL - EXTERNAL WORKS' : 'GENERAL', items: base },
    { title: 'CODES AND STANDARDS', items: [`The installation shall comply with the latest edition of the following codes and standards:`, ...REFS2[sys][code].map((r) => `— ${r}`), ...BY_CODE2[sys][code]] },
    ...(byType?.length ? [{ title: `${TYPES.find((t) => t.id === type)!.en.toUpperCase()} REQUIREMENTS`, items: byType }] : [])
  ];
  return { title: `${SYS_NAME[sys]} — GENERAL NOTES${scope === 'external' ? ' (EXTERNAL WORKS)' : ''}`, sections };
}
