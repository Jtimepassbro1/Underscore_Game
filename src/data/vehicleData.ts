export type PaintId = 'cobalt' | 'ember' | 'emerald' | 'pearl';

export interface PaintFinish {
  id: PaintId;
  name: string;
  hex: string;
  accentHex: string;
  accentHoverHex: string;
  caliperNote: string;
  description: string;
  swatchStyle: string;
}

export interface KeyStat {
  value: string;
  unit: string;
  label: string;
  note: string;
}

export interface HighlightItem {
  number: string;
  title: string;
  summary: string;
  specs: string[];
  span: 'wide' | 'narrow';
}

export interface SpecRow {
  label: string;
  value: string;
  source: 'Est.' | 'Visible' | 'Guess';
}

export interface ColorSwatchSpec {
  zone: string;
  name: string;
  hex: string;
}

export const REFERENCE_PHOTO = '/assets/aistudio/image_e15a7158.png';

export const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'cobalt',
    name: 'Electric Cobalt Metallic',
    hex: '#0B5FFF',
    accentHex: '#0B5FFF',
    accentHoverHex: '#084AD1',
    caliperNote: 'Signal Red calipers & tow hooks (#EF261C)',
    description:
      'Deep cobalt metallic clearcoat with sky-blue specular sheen contrasted against obsidian widebody flares.',
    swatchStyle: 'linear-gradient(135deg, #2b86ff, #0642c7)',
  },
  {
    id: 'ember',
    name: 'Volcanic Ember Orange',
    hex: '#F24212',
    accentHex: '#D9380C',
    accentHoverHex: '#B82D08',
    caliperNote: 'Satin Graphite calipers & tow hooks (#1F252E)',
    description:
      'High-visibility thermal orange built for alpine snowfields, paired with dark stealth recovery hardware.',
    swatchStyle: 'linear-gradient(135deg, #ff7a2f, #d92d0d)',
  },
  {
    id: 'emerald',
    name: 'Signal Emerald Metallic',
    hex: '#04A873',
    accentHex: '#047857',
    accentHoverHex: '#065F46',
    caliperNote: 'Signal Red calipers & tow hooks (#EF261C)',
    description:
      'Rich glacier emerald metallic finish tuned to reflect cool winter daylight across faceted side planes.',
    swatchStyle: 'linear-gradient(135deg, #16d99c, #047857)',
  },
  {
    id: 'pearl',
    name: 'Pearl Gloss White',
    hex: '#F0F2F5',
    accentHex: '#1D4ED8',
    accentHoverHex: '#1E40AF',
    caliperNote: 'Anodized Signal Red calipers & tow hooks (#D9231E)',
    description:
      'Original concept specification finish contrasting crisp gloss white panels against jet black armor.',
    swatchStyle: 'linear-gradient(135deg, #ffffff, #dce1e8)',
  },
];

export const KEY_STATS: KeyStat[] = [
  {
    value: '5.20 m',
    unit: '17.1 ft',
    label: 'Overall Length',
    note: 'Short overhang wedge stance',
  },
  {
    value: '2.22 m',
    unit: '7.3 ft',
    label: 'Widebody Width',
    note: '2.44 m incl. dual-tone mirrors',
  },
  {
    value: '1.90 m',
    unit: '6.2 ft',
    label: 'Overall Height',
    note: 'Incl. roof rack & LED brow pods',
  },
  {
    value: '35 in',
    unit: '26 in rim',
    label: 'All-Terrain Wheel Set',
    note: 'Knobby M/T on forged Y-spokes',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    number: '01.',
    title: 'Faceted Widebody Armor',
    summary:
      'Flat planar doors, steeply raked glass, and thick angular C-pillars flow into wide trapezoidal obsidian fender flares engineered around oversized off-road tires.',
    specs: ['Flush door handles', 'Recessed side steps', 'Dual outer hood vents'],
    span: 'wide',
  },
  {
    number: '02.',
    title: '12-Diode Roof Light Array',
    summary:
      'Twin aerodynamic roof pods house six white LED emitters each, paired with a full-width DRL brow and stacked triple corner headlamps.',
    specs: ['6 LEDs per pod', 'Triple bar headlamps', 'Illuminated front emblem'],
    span: 'narrow',
  },
  {
    number: '03.',
    title: 'Independent Off-Road Suspension',
    summary:
      'Four-wheel spring-damped travel keeps every 35-inch tire planted across snow moguls and uneven rock ledges, backed by large red brake calipers.',
    specs: ['10.5 in clearance', '3.10 m wheelbase', 'Stationary steering calipers'],
    span: 'narrow',
  },
  {
    number: '04.',
    title: 'Cold-Weather EV Architecture',
    summary:
      'Designed around a flat skid-armored underbody battery enclosure, honeycomb front cooling intakes, and twin anodized recovery shackles at both bumpers.',
    specs: ['Zero exhaust diffuser', 'Dual red tow hooks', 'Est. dual/tri-motor AWD'],
    span: 'wide',
  },
];

export const BUILD_SPEC_ROWS: SpecRow[] = [
  {label: 'Overall Length', value: '17.1 ft / 5.20 m', source: 'Est.'},
  {label: 'Width (excl. mirrors)', value: '7.3 ft / 2.22 m', source: 'Est.'},
  {label: 'Width (incl. mirrors)', value: '8.0 ft / 2.44 m', source: 'Est.'},
  {label: 'Height (incl. rack)', value: '6.2 ft / 1.90 m', source: 'Est.'},
  {label: 'Wheelbase', value: '10.2 ft / 3.10 m', source: 'Est.'},
  {label: 'Ground Clearance', value: '10.5 in / 0.27 m', source: 'Est.'},
  {label: 'Wheels & Axles', value: '4 wheels / 2 axles', source: 'Visible'},
  {label: 'Tire & Rim Size', value: '35 in M/T · 26 in rim (325/35R26)', source: 'Est.'},
  {label: 'Lighting', value: 'DRL bar, triple pods, twin 6-LED roof array', source: 'Visible'},
  {label: 'Roof Hardware', value: 'Slotted gloss-black rails & brow fairing', source: 'Visible'},
  {label: 'Antenna', value: 'Flush rear shark-fin / hidden glass', source: 'Guess'},
  {label: 'Powertrain', value: 'Dual/tri-motor AWD EV (~800–1,000 hp)', source: 'Guess'},
];

export const MATERIAL_PALETTE: ColorSwatchSpec[] = [
  {zone: 'Hero Body Finish', name: 'Electric Cobalt Metallic', hex: '#0B5FFF'},
  {zone: 'Original Spec Body', name: 'Pearl Gloss White', hex: '#F0F2F5'},
  {zone: 'Flares, Fascia & Rack', name: 'Deep Obsidian Black', hex: '#0C0F14'},
  {zone: 'Spokes & Skid Trim', name: 'Machined Alloy Silver', hex: '#C2C8D1'},
  {zone: 'Tow Hooks & Calipers', name: 'Anodized Signal Red', hex: '#EF261C'},
  {zone: 'Glass & Pillars', name: 'Deep Smoked Tint', hex: '#141B24'},
];
