export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  span: 'wide' | 'narrow';
}

export type WorkCategory = 'All' | 'Editorial' | 'Product' | 'Hospitality';

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: Exclude<WorkCategory, 'All'>;
  year: string;
  image: string;
  imageAlt: string;
  metric: string;
  summary: string;
  challenge: string;
  approach: string;
  outcomes: string[];
  stack: string;
  fallbackLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  timeframe: string;
  description: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_web_studio_1797660859079.jpg';

export const PROOF_METRICS: MetricItem[] = [
  {
    value: '1.1s',
    label: 'Median Load Time',
    detail: 'Largest Contentful Paint on 4G mobile',
  },
  {
    value: '100%',
    label: 'Semantic HTML5',
    detail: 'Keyboard and screen-reader audited',
  },
  {
    value: '48',
    label: 'Sites Launched',
    detail: 'Delivered since 2021 for small teams',
  },
  {
    value: '14 days',
    label: 'Typical Turnaround',
    detail: 'From brief approval to production deploy',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Semantic HTML Architecture',
    summary:
      'Clean document structure built with native landmarks, accessible forms, and structured metadata so search engines and assistive tools read every page without friction.',
    deliverables: ['Landmark hierarchy', 'Schema.org markup', 'WCAG AA contrast & focus'],
    span: 'wide',
  },
  {
    number: '02.',
    title: 'Responsive CSS Systems',
    summary:
      'Flexible grid layouts, fluid type scales, and custom properties that adapt cleanly from 320px phones to wide desktop monitors.',
    deliverables: ['Fluid clamp() scale', 'Design tokens', 'Zero layout shift'],
    span: 'narrow',
  },
  {
    number: '03.',
    title: 'Vanilla JavaScript Interactions',
    summary:
      'Lightweight scripts for filtering, modals, form validation, and live state updates without shipping unnecessary framework overhead.',
    deliverables: ['Accessible dialogs', 'Client validation', 'Keyboard navigation'],
    span: 'narrow',
  },
  {
    number: '04.',
    title: 'Performance & Launch Engineering',
    summary:
      'Image compression, caching headers, font subsetting, and Core Web Vitals tuning to keep pages crisp and responsive under real network conditions.',
    deliverables: ['Responsive image sets', 'Core Web Vitals pass', 'Clean handoff docs'],
    span: 'wide',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'forest-folio',
    title: 'Field Index & Archive',
    client: 'Forest Folio Press',
    category: 'Editorial',
    year: '2026',
    image: '/src/assets/images/work_botanical_archive_1797660859872.jpg',
    imageAlt: 'Open botanical field guide beside a silver laptop and ceramic cup on a limestone desk',
    metric: '+62% longer reading sessions in 90 days',
    summary:
      'A searchable digital edition of regional botanical plates designed for long-form reading on tablets and desktops.',
    challenge:
      'Their previous catalog relied on heavy PDF downloads that took over nine seconds to open on mobile connections and could not be indexed by search engines.',
    approach:
      'We rebuilt the catalog as static HTML pages with progressive image loading, clean typographic margins, and an instant client-side taxonomy filter in vanilla JavaScript.',
    outcomes: [
      'Page weight dropped from 14.2 MB to 480 KB per plate view',
      'Organic search visits increased 3.1× over four months',
      'Average reading time climbed from 1m 48s to 2m 55s',
    ],
    stack: 'HTML5 · CSS Grid · Vanilla JS',
    fallbackLabel: 'Forest Folio Press',
  },
  {
    id: 'kilo-acoustics',
    title: 'Direct Hardware Storefront',
    client: 'Kilo Acoustics',
    category: 'Product',
    year: '2026',
    image: '/src/assets/images/work_audio_hardware_1797660857429.jpg',
    imageAlt: 'Brushed aluminum rotary dial next to a compact matte slate studio speaker on dark stone',
    metric: '+38% product inquiry rate in 60 days',
    summary:
      'A focused product showcase for machined desktop studio monitors with crisp spec tables and interactive finish comparisons.',
    challenge:
      'Prospective buyers struggled to compare acoustic dimensions and driver specifications across cramped brochure layouts.',
    approach:
      'We designed tabular specification sheets paired with large studio photography, instant finish switching, and a single-step dealer quote form.',
    outcomes: [
      'Mobile checkout and inquiry completion improved by 38%',
      'First Contentful Paint reduced to 0.7 seconds globally',
      'Support questions about dimensions fell by 44%',
    ],
    stack: 'HTML5 · Custom Properties · Fetch API',
    fallbackLabel: 'Kilo Acoustics',
  },
  {
    id: 'seawall-house',
    title: 'Coastal Guesthouse Booking Site',
    client: 'Seawall House',
    category: 'Hospitality',
    year: '2025',
    image: '/src/assets/images/work_coastal_inn_1797660858768.jpg',
    imageAlt: 'Coastal guesthouse lounge with floor-to-ceiling windows overlooking a calm misty blue ocean',
    metric: '+47% direct room bookings year over year',
    summary:
      'An understated reservation website for a six-room coastal inn built to replace third-party listing fees with direct guest inquiries.',
    challenge:
      'Over 70% of guests discovered the inn via booking aggregators that charged high commissions and obscured room availability.',
    approach:
      'We paired calm architectural photography with seasonal rate tables, an accessible room gallery modal, and a direct stay-request workflow with live date validation.',
    outcomes: [
      'Direct bookings grew 47% in the first summer season',
      'Aggregator commission spend decreased by $28,400 annually',
      'Earned a 100 Lighthouse Accessibility score across all pages',
    ],
    stack: 'HTML5 · Flexbox & Grid · ES Modules',
    fallbackLabel: 'Seawall House',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Scope & Content Outline',
    timeframe: 'Days 1–3',
    description:
      'We map your page hierarchy, core conversion goals, and exact copy blocks before opening a design canvas.',
  },
  {
    number: '02.',
    title: 'Layout & Visual System',
    timeframe: 'Days 4–7',
    description:
      'Typography, spacing ratios, color tokens, and responsive breakpoints are finalized in a live browser prototype.',
  },
  {
    number: '03.',
    title: 'Semantic Build & Interactions',
    timeframe: 'Days 8–12',
    description:
      'Every section is authored in clean HTML, CSS, and JavaScript with keyboard navigation, form validation, and fast asset loading.',
  },
  {
    number: '04.',
    title: 'Audit & Production Handoff',
    timeframe: 'Days 13–14',
    description:
      'We verify contrast, mobile layouts, and page speed, then deploy your site and hand over maintainable source files.',
  },
];
