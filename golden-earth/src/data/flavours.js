import jamunLg from '../assets/bottles/jamun-lg.webp';
import jamunSm from '../assets/bottles/jamun-sm.webp';
import shilajitLg from '../assets/bottles/shilajit-lg.webp';
import shilajitSm from '../assets/bottles/shilajit-sm.webp';
import pahadiLg from '../assets/bottles/pahadi-lg.webp';
import pahadiSm from '../assets/bottles/pahadi-sm.webp';

/**
 * Single source of truth for every flavour.
 * - `image: null` → no photography yet; listed as "coming soon" and skipped
 *   by the pinned showcase. Add images + dimensions to activate a flavour.
 * - `price` values are PLACEHOLDERS (INR) — replace with real pricing.
 * - `scale` visually balances jars vs. bottles inside the showcase.
 */
export const flavours = [
  {
    id: 'jamun',
    highlights: ['100% pure & natural','Raw & unfiltered','Single origin'], // taken from the product label
    name: 'Jamun Honey',
    short: 'Jamun',
    description:
      'Raw, unfiltered and single origin — a deep mahogany honey with the rich, unmistakable character of jamun.',
    accent: '#59345F',
    bg: 'radial-gradient(ellipse at 70% 45%, #6e4276 0%, #59345F 40%, #2a1630 100%)',
    weight: '500 g',
    price: 799,
    scale: 0.9,
    image: { lg: jamunLg, sm: jamunSm, w: 1324, h: 1734 },
  },
  {
    id: 'shilajit',
    highlights: ['Natural & pure','Infused with genuine shilajit','Himalayan'], // taken from the product label
    name: 'Shilajit Honey',
    short: 'Shilajit',
    description:
      'Natural honey infused with genuine Himalayan shilajit — dark, resinous and earthy, finished in black and gold.',
    accent: '#30251D',
    bg: 'radial-gradient(ellipse at 70% 45%, #4a3a2c 0%, #30251D 45%, #150f0a 100%)',
    weight: '500 g',
    price: 1299,
    scale: 0.96,
    image: { lg: shilajitLg, sm: shilajitSm, w: 1037, h: 1728 },
  },
  {
    id: 'pahadi',
    highlights: ['100% natural raw honey','From the Himalayan wilderness','Premium quality'], // taken from the product label
    name: 'Pahadi Honey',
    short: 'Pahadi',
    description:
      '100% natural raw honey from the Himalayan wilderness — warm amber, floral and pure, bottled with care.',
    accent: '#2F6B4F',
    bg: 'radial-gradient(ellipse at 70% 45%, #D9B574 0%, #B98236 42%, #7a4713 100%)',
    weight: '500 g',
    price: 1499,
    scale: 1,
    image: { lg: pahadiLg, sm: pahadiSm, w: 568, h: 1300 },
  },
  { id: 'wildflower', name: 'Wildflower Honey', short: 'Wildflower', accent: '#D99A32', weight: '500 g', price: 599, image: null },
  { id: 'tulsi', name: 'Tulsi Honey', short: 'Tulsi', accent: '#66734A', weight: '500 g', price: 749, image: null },
  { id: 'acacia', name: 'Acacia Honey', short: 'Acacia', accent: '#E8C98F', weight: '500 g', price: 899, image: null },
  { id: 'multiflora', name: 'Multiflora Honey', short: 'Multiflora', accent: '#E8A928', weight: '500 g', price: 549, image: null },
];

export const available = flavours.filter((f) => f.image);
export const comingSoon = flavours.filter((f) => !f.image);
export const showcaseFlavours = available; // array order = scroll order

export const formatPrice = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
