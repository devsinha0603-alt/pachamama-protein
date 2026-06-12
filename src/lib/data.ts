import brandsData from '../../public/data/brands.json';
import metricsData from '../../public/data/metrics.json';
import type { Brand, Metrics, Opportunity } from './types';

export const brands: Brand[] = brandsData as Brand[];
export const metrics: Metrics = metricsData as Metrics;

export const getBrand = (id: string): Brand | undefined =>
  brands.find((b) => b.id === id);

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (path: string) => `${basePath}${path.startsWith('/') ? path : '/' + path}`;

// Three gaps — Pachamama-specific
export const gaps = [
  {
    metric: '0 / 10',
    title: 'Moong dal protein',
    detail: 'No brand in the analysed set uses moong dal as a primary source. Pea protein appears in nine. Moong dal is the most familiar pulse in an Indian kitchen — and entirely absent from the protein shelf.',
  },
  {
    metric: '0 / 10',
    title: 'Compostable packaging',
    detail: 'Every brand ships in conventional plastic or mylar pouches. Not one has a sustainability packaging story. Compostable packaging requires supply chain commitment no performance brand will make.',
  },
  {
    metric: '0 / 10',
    title: 'Taste-first positioning',
    detail: 'Every brand leads with grams, macros, or functional claims. None positions taste as the primary reason to buy. The category optimised for protein-obsessed customers and forgot about everyone else.',
  },
];

// Why the gap is still open
export const whyOpen = [
  {
    title: 'Moong dal sourcing isn\'t on anyone\'s radar',
    detail: 'The dominant brands import pea protein isolate from Roquette, Bioenergy, and Cosucra. Their supply chains, formulation teams, and taste profiles are all built around pea. Switching to moong dal means rebuilding from the ingredient up — not a line extension.',
  },
  {
    title: 'Compostable packaging requires conviction, not capability',
    detail: 'Any brand could switch to compostable packaging technically. None will, because their existing customers buy on protein content and price — not sustainability. The packaging shift only makes sense for a brand whose customer already cares. That customer isn\'t in the gym aisle.',
  },
  {
    title: 'Taste-first is incompatible with existing positioning',
    detail: 'Every brand has invested in being taken seriously as a performance or wellness product. Leading with "this tastes great" undermines that positioning. Only a new brand — unburdened by existing customer expectations — can credibly lead with flavour.',
  },
];

// Pachamama playbook
export const playbook = [
  { label: 'Protein source', value: 'Moong dal protein', why: 'Zero competitors. Culturally resonant. Familiar to every Indian household.' },
  { label: 'Packaging', value: 'Fully compostable', why: 'The brand story, not a footnote. Zero brands in the set have this.' },
  { label: 'Sweetener', value: 'Monk fruit or jaggery', why: 'Clean-label signal. Avoids sucralose entirely. Jaggery adds an Indian-origin angle.' },
  { label: 'Flavours', value: '3 at launch', why: 'Disciplined. Whole Truth has 2. Only What\'s Needed has 1. Quality over range.' },
  { label: 'Ingredient count', value: '7–9 ingredients', why: 'Functional but clean. Matches the premium clean tier in the dataset.' },
  { label: 'Certifications', value: 'Informed Choice + per-batch heavy metals testing', why: 'Only 1 brand has Informed Choice. 5 brands show no certs at all. Easy moat.' },
  { label: 'Pricing', value: '₹2,200–₹2,400 per kg', why: 'Premium tier. Defensible via moong dal sourcing and compostable packaging cost.' },
  { label: 'Positioning', value: 'Protein for people who care what they put in — and what they throw out', why: 'Not gendered. Not performance. Conscious-first.' },
];

export const timeline = [
  { phase: 'Month 1–3', title: 'Lock the product', items: [
    'Finalise moong dal protein formulation with 3 flavour SKUs',
    'Source compostable packaging partner — lead time is the binding constraint',
    'Begin Informed Choice certification application (3–6 month process)',
    'Commission NABL-accredited lab for per-batch testing from batch one',
  ]},
  { phase: 'Month 3–6', title: 'Build the story', items: [
    'Single-page launch site that out-discloses every competitor: ingredient percentages, test reports, sourcing',
    'Content strategy around the founder\'s food platform — recipes using the protein, not gym content',
    'Seed product with 50–100 people from the existing 160k following for taste validation',
    'On-pack: ingredient percentages, batch test URL, compostable packaging certification mark',
  ]},
  { phase: 'Month 6–18', title: 'Earn the position', items: [
    'Expand to 4–5 flavours maximum based on seed feedback',
    'Publish every batch test report at a permanent URL — build the transparency moat',
    'Pursue retail (organic stores, premium grocery) with the packaging story as the lead',
    'Build earned media around "India\'s first compostable protein packaging" — that headline is unclaimed',
  ]},
];

export const mistakes = [
  { do_not: 'Lead with protein grams on the front of pack', why: 'Every brand does this. It puts Pachamama in their frame. Lead with taste and packaging instead.' },
  { do_not: 'Use sucralose or any artificial sweetener', why: 'Disqualifies the brand from the clean-label and conscious-consumer conversation instantly.' },
  { do_not: 'Launch with more than 3 flavours', why: 'Signals indecision, not range. The brands with the strongest positioning have the fewest SKUs.' },
  { do_not: 'Skip certifications assuming consumers don\'t care', why: '5 of 10 brands display none. The ones that do (Origin, Fast&Up) use it as their primary credibility lever.' },
  { do_not: 'Position exclusively for women', why: 'The founder and audience skew female naturally. Making it explicit narrows the market. Let the brand voice signal the audience without naming it.' },
];
