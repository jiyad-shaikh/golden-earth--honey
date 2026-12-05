import jamunLg from '../assets/bottles/jamun-lg.webp';
import jamunLabel from '../assets/bottles/jamun-label.webp';
import jamunSm from '../assets/bottles/jamun-sm.webp';
import shilajitLg from '../assets/bottles/shilajit-lg.webp';
import shilajitLabel from '../assets/bottles/shilajit-label.webp';
import shilajitSm from '../assets/bottles/shilajit-sm.webp';
import pahadiLg from '../assets/bottles/pahadi-lg.webp';
import pahadiLabel from '../assets/bottles/pahadi-label.webp';
import pahadiSm from '../assets/bottles/pahadi-sm.webp';

/**
 * SAMPLE DATA — every price, weight, tag and flavour note below is a placeholder
 * to be replaced. Shape mirrors what a future MongoDB `products` document would hold.
 *
 * - Real photography exists only for Jamun, Shilajit and Pahadi; the second image of
 *   each is a close-up crop of the same label photo. Products with `images: []`
 *   render a typographic placeholder (no invented packaging).
 * - `tags` feed the discovery quiz:
 *     profile: mild | rich | floral | earthy
 *     purpose: everyday | exploration | gifting | unique
 */
const img = (src, width, height, alt) => ({ src, width, height, alt });

export const categories = [
  { id: 'all', label: 'All Honey', accent: '#B98236' },
  { id: 'jamun', label: 'Jamun', accent: '#59345F' },
  { id: 'pahadi', label: 'Pahadi', accent: '#2F6B4F' },
  { id: 'shilajit', label: 'Shilajit', accent: '#30251D' },
  { id: 'acacia', label: 'Acacia', accent: '#E8C98F' },
  { id: 'tulsi', label: 'Tulsi', accent: '#66734A' },
  { id: 'wildflower', label: 'Wildflower', accent: '#E8A928' },
];

export const products = [
  {
    id: 'jamun', slug: 'jamun-honey', name: 'Jamun Honey', category: 'jamun',
    description: 'Raw, unfiltered and single origin — a deep mahogany honey with the rich, unmistakable character of jamun.',
    price: 799, weight: '500 g', weightGrams: 500,
    images: [img(jamunLg, 1324, 1734, 'Jamun Honey jar, 500 g'), img(jamunLabel, 900, 900, 'Jamun Honey label close-up')],
    thumbnail: jamunSm, accentColor: '#59345F', flavourNotes: ['Deep', 'Rich', 'Dark'],
    availability: 'in_stock', featured: true, tags: ['rich', 'exploration', 'everyday'], sample: true,
  },
  {
    id: 'pahadi', slug: 'pahadi-honey', name: 'Pahadi Honey', category: 'pahadi',
    description: '100% natural raw honey from the Himalayan wilderness — warm amber, floral and pure, bottled with care.',
    price: 1499, weight: '500 g', weightGrams: 500,
    images: [img(pahadiLg, 568, 1300, 'Pahadi Honey bottle, 500 g'), img(pahadiLabel, 900, 900, 'Pahadi Honey label close-up')],
    thumbnail: pahadiSm, accentColor: '#2F6B4F', flavourNotes: ['Pure', 'Floral', 'Wild'],
    availability: 'in_stock', featured: true, tags: ['floral', 'rich', 'gifting', 'unique'], sample: true,
  },
  {
    id: 'shilajit', slug: 'shilajit-honey', name: 'Shilajit Honey', category: 'shilajit',
    description: 'Natural honey infused with genuine Himalayan shilajit — dark, resinous and earthy, finished in black and gold.',
    price: 1299, weight: '500 g', weightGrams: 500,
    images: [img(shilajitLg, 1037, 1728, 'Shilajit Honey jar, 500 g'), img(shilajitLabel, 900, 900, 'Shilajit Honey label close-up')],
    thumbnail: shilajitSm, accentColor: '#30251D', flavourNotes: ['Earthy', 'Bold', 'Resinous'],
    availability: 'in_stock', featured: true, tags: ['earthy', 'exploration', 'unique'], sample: true,
  },
  {
    id: 'acacia', slug: 'acacia-honey', name: 'Acacia Honey', category: 'acacia',
    description: 'A light, clear honey with a delicate character. Sample description — replace with final copy.',
    price: 899, originalPrice: 999, weight: '250 g', weightGrams: 250,
    images: [], thumbnail: null, accentColor: '#E8C98F', flavourNotes: ['Light', 'Delicate', 'Clean'],
    availability: 'out_of_stock', featured: false, tags: ['mild', 'everyday', 'gifting'], sample: true,
  },
  {
    id: 'tulsi', slug: 'tulsi-honey', name: 'Tulsi Honey', category: 'tulsi',
    description: 'Honey paired with the herbal freshness of tulsi. Sample description — replace with final copy.',
    price: 749, weight: '250 g', weightGrams: 250,
    images: [], thumbnail: null, accentColor: '#66734A', flavourNotes: ['Herbal', 'Aromatic', 'Fresh'],
    availability: 'in_stock', featured: false, tags: ['floral', 'mild', 'everyday', 'exploration'], sample: true,
  },
  {
    id: 'wildflower', slug: 'wildflower-honey', name: 'Wildflower Honey', category: 'wildflower',
    description: 'A balanced, golden honey with a floral character. Sample description — replace with final copy.',
    price: 599, weight: '500 g', weightGrams: 500,
    images: [], thumbnail: null, accentColor: '#E8A928', flavourNotes: ['Floral', 'Balanced', 'Golden'],
    availability: 'in_stock', featured: false, tags: ['mild', 'floral', 'everyday', 'gifting'], sample: true,
  },
];
