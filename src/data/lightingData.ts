import collectionBrassChandelierImg from '../assets/images/collection_brass_chandelier_1797255029950.jpg';
import collectionMinimalSconceImg from '../assets/images/collection_minimal_sconce_1797255031112.jpg';
import collectionSculpturalPendantImg from '../assets/images/collection_sculptural_pendant_1797255030438.jpg';
import craftAtelierMaterialsImg from '../assets/images/craft_atelier_materials_1797255032856.jpg';
import electricalSmartPanelImg from '../assets/images/electrical_smart_panel_1797255031052.jpg';
import heroChandelierAtriumImg from '../assets/images/hero_chandelier_atrium_1797255030486.jpg';

export type CollectionCategory = 'all' | 'chandeliers' | 'pendants' | 'electrical';

export const SITE_IMAGES = {
  heroAtrium: heroChandelierAtriumImg,
  brassChandelier: collectionBrassChandelierImg,
  sculpturalPendant: collectionSculpturalPendantImg,
  minimalSconce: collectionMinimalSconceImg,
  electricalSmartPanel: electricalSmartPanelImg,
  craftMaterials: craftAtelierMaterialsImg,
} as const;

export interface LightingPiece {
  id: string;
  name: string;
  category: Exclude<CollectionCategory, 'all'>;
  categoryLabel: string;
  material: string;
  kelvin: string;
  lumens: string;
  dimensions: string;
  powerRating: string;
  cri: string;
  leadTime: string;
  image?: string;
  imageAlt: string;
  summary: string;
  applications: string[];
}

export const WHATSAPP_NUMBER_DISPLAY = '0803 304 3089';
export const WHATSAPP_NUMBER_INTL = '2348033043089';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;
}

export const LIGHTING_COLLECTION: LightingPiece[] = [
  {
    id: 'aurelia-tier-ring',
    name: 'Aurelia Tiered Ring Chandelier',
    category: 'chandeliers',
    categoryLabel: 'Chandeliers',
    material: 'Brushed Solid Brass · Honed Alabaster',
    kelvin: '2700K Warm',
    lumens: '4,800 lm',
    dimensions: 'Ø 1200 mm × H 2400 mm (Adjustable)',
    powerRating: '64W · 220–240V AC · DALI Dimmable',
    cri: 'CRI 96',
    leadTime: 'In Stock · Custom Drops 14 Days',
    image: SITE_IMAGES.heroAtrium,
    imageAlt: 'Aurelia tiered brushed brass and alabaster ring chandelier suspended in a double-height atrium',
    summary:
      'Concentric hand-turned brass rings diffused through translucent Spanish alabaster segments for glare-free double-volume illumination.',
    applications: ['Double-height living rooms', 'Hotel atriums', 'Executive foyers'],
  },
  {
    id: 'solis-linear-opal',
    name: 'Solis Linear Suspension',
    category: 'chandeliers',
    categoryLabel: 'Chandeliers',
    material: 'Brushed Brass · Mouth-Blown Opal Glass',
    kelvin: '2700K Warm',
    lumens: '2,400 lm',
    dimensions: 'L 1650 mm × Ø 180 mm Globes',
    powerRating: '32W · Triac / 0–10V Dimmable',
    cri: 'CRI 95',
    leadTime: 'Ready for Dispatch',
    image: SITE_IMAGES.brassChandelier,
    imageAlt: 'Solis linear brushed brass suspension chandelier with four opal glass globes over a travertine dining table',
    summary:
      'Balanced horizontal brass beam carrying four hand-blown frosted glass spheres engineered for dining tables and boardrooms.',
    applications: ['Dining rooms', 'Kitchen islands', 'Private meeting tables'],
  },
  {
    id: 'vesper-fluted-cascade',
    name: 'Vesper 12-Drop Fluted Cascade',
    category: 'pendants',
    categoryLabel: 'Pendants & Sconces',
    material: 'Aged Bronze · Fluted Borosilicate Crystal',
    kelvin: '3000K Neutral Warm',
    lumens: '3,600 lm',
    dimensions: 'Canopy Ø 600 mm × Drop up to 4200 mm',
    powerRating: '48W · Constant-Current Driver',
    cri: 'CRI 95',
    leadTime: 'Custom Rigging Included',
    image: SITE_IMAGES.sculpturalPendant,
    imageAlt: 'Vesper cascading cluster of fluted crystal and dark bronze pendant lights in a stone stairwell',
    summary:
      'Vertical stair-well composition pairing ribbed optical glass cylinders with weighted aged-bronze collars and braided textile cord.',
    applications: ['Spiral staircases', 'Void landings', 'Boutique lobbies'],
  },
  {
    id: 'monolith-alabaster-sconce',
    name: 'Monolith Alabaster Wall Sconce',
    category: 'pendants',
    categoryLabel: 'Pendants & Sconces',
    material: 'Veined Alabaster · Champagne Brass',
    kelvin: '2700K Warm',
    lumens: '780 lm',
    dimensions: 'H 280 mm × W 140 mm × D 95 mm',
    powerRating: '12W · IP44 Rated',
    cri: 'CRI 94',
    leadTime: 'In Stock',
    image: SITE_IMAGES.minimalSconce,
    imageAlt: 'Monolith geometric honed alabaster and brushed brass wall sconce casting upward and downward warm light',
    summary:
      'Architectural stone block belted in brushed brass that projects warm bidirectional wash patterns across plaster or stone walls.',
    applications: ['Corridors', 'Bedside reading alcoves', 'Powder rooms'],
  },
  {
    id: 'atelier-scene-keypad',
    name: 'Atelier Brass Scene Keypad & Dimming',
    category: 'electrical',
    categoryLabel: 'Electrical Systems',
    material: 'Anodised Charcoal Aluminium · Solid Brass Bezel',
    kelvin: 'Supports 2200K–4000K',
    lumens: 'Up to 1,200W per Channel',
    dimensions: '146 mm × 86 mm Standard Concealed Box',
    powerRating: '230V AC · Surge-Protected Relay Bus',
    cri: 'Zero-Flicker PWM',
    leadTime: 'Supplied & Programmed',
    image: SITE_IMAGES.electricalSmartPanel,
    imageAlt: 'Atelier matte charcoal and hairline brass smart lighting dimmer keypad beside trimless ceiling spotlights',
    summary:
      'Tactile four-scene architectural wall controller with trailing-edge dimming, gentle fade transitions, and inverter-safe surge suppression.',
    applications: ['Whole-home lighting scenes', 'Lounges', 'Hospitality suites'],
  },
  {
    id: 'kinetix-trimless-downlight',
    name: 'Kinetix Trimless Recessed Array',
    category: 'electrical',
    categoryLabel: 'Electrical Systems',
    material: 'Die-Cast Aluminium · Deep Anti-Glare Baffle',
    kelvin: '2700K / 3000K Selectable',
    lumens: '1,150 lm per Aperture',
    dimensions: 'Cutout 75 mm × Depth 92 mm',
    powerRating: '14W · Isolated Flicker-Free Driver',
    cri: 'CRI 97',
    leadTime: 'Bulk Project Stock Available',
    image: SITE_IMAGES.craftMaterials,
    imageAlt: 'Precision machined brass rods, frosted glass diffuser, anodized aluminum heat sink, and optical lens components',
    summary:
      'Plaster-in architectural downlight featuring a deep recessed optical lens that eliminates ceiling glare while preserving crisp beam focus.',
    applications: ['Galleries', 'Minimalist ceilings', 'Retail showrooms'],
  },
];

export interface ElectricalCapability {
  index: string;
  title: string;
  summary: string;
  specs: string;
}

export const ELECTRICAL_CAPABILITIES: ElectricalCapability[] = [
  {
    index: '01',
    title: 'Architectural Conduit & Three-Phase Distribution',
    summary:
      'Full first-fix wiring, balanced distribution boards, RCBO earth-leakage protection, and labelled breaker schedules engineered for multi-floor residences and commercial buildings.',
    specs: 'IEC 60364 Compliant · Flame-Retardant XLPE Cabling · Clean Phase Balancing',
  },
  {
    index: '02',
    title: 'Scene Dimming & Architectural Lighting Control',
    summary:
      'Zone-programmed wall keypads and DALI dimming drivers calibrated so ambient, task, and chandelier layers transition smoothly without buzz or LED flicker.',
    specs: 'DALI-2 & Trailing-Edge · Preset Evening & Hosting Scenes · App Optional',
  },
  {
    index: '03',
    title: 'Inverter, Solar & Voltage Surge Protection',
    summary:
      'Dedicated essential-lighting sub-circuits isolated cleanly from heavy HVAC loads, protected by multi-stage SPD arresters and zero-transfer-lag changeover gear.',
    specs: 'Type 1+2 Surge Arresters · Hybrid Inverter Ready · Zero-Drop Switchover',
  },
  {
    index: '04',
    title: 'Chandelier Structural Rigging & Motorized Hoists',
    summary:
      'Concealed steel ceiling anchors rated up to 250 kg for double-volume voids, paired with optional recessed maintenance winches for effortless high-ceiling cleaning.',
    specs: 'Load-Tested Anchors · 250 kg Structural Rating · Concealed Canopy Plates',
  },
];

export interface ElectricalProfileTab {
  id: 'residential' | 'hospitality' | 'commercial';
  label: string;
  headline: string;
  description: string;
  deliverables: { label: string; value: string }[];
}

export const ELECTRICAL_PROFILES: ElectricalProfileTab[] = [
  {
    id: 'residential',
    label: 'Residential Estates',
    headline: 'Silent reliability across living, void, and exterior circuits.',
    description:
      'We separate sensitive architectural LED drivers from inductive appliance loads, preventing premature burnout during grid-to-inverter transitions.',
    deliverables: [
      { label: 'Typical Load Architecture', value: '3-Phase 60A–100A' },
      { label: 'Dimming Architecture', value: '4-Scene Room Keypads' },
      { label: 'Backup Integration', value: 'Dedicated Lighting Sub-Board' },
      { label: 'Commissioning Warranty', value: '36 Months Parts & Labor' },
    ],
  },
  {
    id: 'hospitality',
    label: 'Hospitality & Dining',
    headline: 'Programmed circadian transitions from brunch daylight to evening warmth.',
    description:
      'Automated astronomic time-clocks shift lobby chandeliers and dining pendants from crisp 3000K welcome scenes to intimate 2200K dusk ambiance.',
    deliverables: [
      { label: 'Control Protocol', value: 'DALI-2 + DMX Architectural' },
      { label: 'Emergency Compliance', value: '3-Hour Self-Test Battery' },
      { label: 'Glare Rating', value: 'UGR < 16 Darklight Optics' },
      { label: 'Maintenance SLA', value: '24-Hour Priority Response' },
    ],
  },
  {
    id: 'commercial',
    label: 'Corporate & Retail',
    headline: 'High-CRI task uniformity paired with verifiable power-draw savings.',
    description:
      'Presence-linked daylight harvesting and high-efficacy optical luminaires lower cooling and power overhead while rendering finishes true to color.',
    deliverables: [
      { label: 'Color Accuracy', value: 'CRI 95+ / R9 > 80' },
      { label: 'Power Density', value: '< 6.5 W/m² Target' },
      { label: 'Surge Defense', value: '40 kA Panel Protection' },
      { label: 'Documentation', value: 'CAD As-Built Drawings' },
    ],
  },
];

export interface MaterialSpec {
  id: string;
  name: string;
  origin: string;
  finishDetail: string;
  thermalRating: string;
  description: string;
}

export const CRAFT_MATERIALS: MaterialSpec[] = [
  {
    id: 'brass',
    name: 'Machined Solid Brass',
    origin: 'CNC-Turned C36000 Alloy',
    finishDetail: 'Hand-brushed hairline satin with micro-wax seal',
    thermalRating: 'High thermal conductivity · Zero flaking',
    description:
      'Unlike electroplated steel that pits in humid coastal climates, our solid brass armatures age gracefully and resist oxidation indefinitely.',
  },
  {
    id: 'alabaster',
    name: 'Honed Spanish Alabaster',
    origin: 'Natural Quarried Gypsum Stone',
    finishDetail: '10 mm calibrated wall thickness, matte honed',
    thermalRating: 'Diffuses 2700K LEDs with zero hotspot glare',
    description:
      'Each stone segment carries organic mineral veining, turning every illuminated chandelier ring into an unrepeatable architectural sculpture.',
  },
  {
    id: 'glass',
    name: 'Mouth-Blown Opal & Fluted Glass',
    origin: 'Borosilicate Optical Formulation',
    finishDetail: 'Acid-etched interior, polished outer flute',
    thermalRating: 'Yellowing-free up to 180°C continuous',
    description:
      'Optical-grade glass distributes light evenly across 360 degrees while concealing internal LED emitters completely from direct sightlines.',
  },
  {
    id: 'drivers',
    name: 'Isolated Flicker-Free Drivers',
    origin: 'Constant-Current European Spec',
    finishDetail: 'Potted moisture-resistant aluminum housing',
    thermalRating: '50,000-hour L80 rating · 4 kV surge immunity',
    description:
      'Every fixture ships with replaceable high-PF drivers engineered to protect against unstable grid voltage and camera banding.',
  },
];

export interface CaseStudy {
  id: string;
  location: string;
  sector: string;
  title: string;
  scope: string;
  metrics: { label: string; value: string }[];
  notes: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ikoyi-atrium',
    location: 'Old Ikoyi, Lagos',
    sector: 'Private Residence',
    title: 'Double-Volume Limestone Atrium & Full Electrical Fit-Out',
    scope: 'Custom 2.6 m Aurelia chandelier rigging, 94 trimless apertures, 3-phase concealed distribution & solar-inverter sub-board.',
    metrics: [
      { label: 'Lighting Power Reduction', value: '-38%' },
      { label: 'Installed Fixtures', value: '118 Units' },
      { label: 'Turnkey Delivery', value: '18 Days' },
    ],
    notes:
      'Engineered a concealed steel truss beam inside the 6.8 m ceiling slab before plastering so the suspended brass rings float with zero visible canopy hardware.',
  },
  {
    id: 'vi-boutique-hotel',
    location: 'Victoria Island, Lagos',
    sector: 'Hospitality Lobby & Suites',
    title: '28-Key Boutique Hotel Lighting & Automated Dimming',
    scope: 'Cascading stairwell crystal pendants, bedside alabaster sconces, and astronomic DALI scene scheduling across public lounges.',
    metrics: [
      { label: 'Color Fidelity', value: 'CRI 96' },
      { label: 'Programmed Scenes', value: '12 Zones' },
      { label: 'Switchover Lag', value: '0 ms' },
    ],
    notes:
      'Isolated lobby lighting onto a conditioned UPS bus so evening chandelier scenes remain completely steady during generator transfer.',
  },
  {
    id: 'maitama-headquarters',
    location: 'Maitama, Abuja',
    sector: 'Executive Workspace',
    title: 'Architectural Boardroom & Gallery Corridor Illumination',
    scope: 'Linear brass suspensions, acoustic linear profiles, surge-hardened distribution panels, and occupancy-based daylight dimming.',
    metrics: [
      { label: 'Floor Area Lit', value: '1,450 m²' },
      { label: 'Glare Control', value: 'UGR < 16' },
      { label: 'Driver Lifespan', value: '50,000 hrs' },
    ],
    notes:
      'Supplied complete as-built electrical schematics alongside custom-length brass drops aligned precisely to the walnut boardroom joinery.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Spatial & Electrical Audit',
    duration: 'Day 1–2',
    detail:
      'We review architectural drawings or visit your site to measure ceiling heights, void load capacities, and existing breaker panel health.',
  },
  {
    number: '02',
    title: 'Photometric Plan & Load Schedule',
    duration: 'Day 3–6',
    detail:
      'You receive a clear fixture schedule, Kelvin temperature map, switch-zone layout, and itemized electrical bill of quantities.',
  },
  {
    number: '03',
    title: 'Fixture Supply & Certified Conduit Work',
    duration: 'Day 7–16',
    detail:
      'Our licensed electricians run flame-retardant cabling, mount structural ceiling anchors, and install surge-protected distribution gear.',
  },
  {
    number: '04',
    title: 'Chandelier Rigging & Scene Calibration',
    duration: 'Final 48 Hours',
    detail:
      'White-glove assembly of every glass and brass element, laser leveling, scene programming, and full load testing under warranty.',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'adebayo',
    quote:
      'Before Lamps & Lot joined our Ikoyi build, our previous electrical contractor left uneven ceiling cutouts and flickering drivers. They re-balanced the lighting sub-board, fabricated our double-height brass ring chandelier, and delivered silent dimming across every floor.',
    author: 'Arc. Tunde Adebayo',
    role: 'Principal Architect',
    organization: 'Adebayo & Studio, Lagos',
    outcome: 'Delivered 118 fixtures on schedule with zero post-handover snags.',
  },
  {
    id: 'okafor',
    quote:
      'Most lighting vendors only sell fixtures and leave you to find an electrician. Having one team handle both the concealed three-phase wiring and the sculptural stairwell cascade saved us three weeks on our Victoria Island launch.',
    author: 'Chidinma Okafor',
    role: 'Managing Director',
    organization: 'Sable Hospitality Group',
    outcome: 'Cut lobby lighting wattage by 38% while elevating evening guest warmth.',
  },
  {
    id: 'bello',
    quote:
      'Their WhatsApp consultation made specifying replacements for our Abuja residence effortless. Within 48 hours of sending ceiling heights, we had a full quote, brass finish samples, and a certified installer on site.',
    author: 'Engr. Ibrahim Bello',
    role: 'Private Homeowner',
    organization: 'Maitama Residence',
    outcome: '4-day supply and installation with full 3-year warranty documentation.',
  },
];
