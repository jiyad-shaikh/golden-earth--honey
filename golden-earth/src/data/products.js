import jamunLg from '../assets/bottles/jamun-lg.webp';
import jamunLabel from '../assets/bottles/jamun-label.webp';
import jamunSm from '../assets/bottles/jamun-sm.webp';
import shilajitLg from '../assets/bottles/shilajit-lg.webp';
import shilajitLabel from '../assets/bottles/shilajit-label.webp';
import shilajitSm from '../assets/bottles/shilajit-sm.webp';
import pahadiLg from '../assets/bottles/pahadi-lg.webp';
import pahadiLabel from '../assets/bottles/pahadi-label.webp';
import pahadiSm from '../assets/bottles/pahadi-sm.webp';

// Honey Heaven product photography (jar + label close-up) used across the shop
import jamunPhoto from '../assets/bottles/jamun-honey.jpeg';
import jamunPhotoLabel from '../assets/bottles/jamun-honey-label.webp';
import pahadiPhoto from '../assets/bottles/pahadi-forest.jpeg';
import pahadiPhotoLabel from '../assets/bottles/pahadi-forest-label.webp';
import shilajitPhoto from '../assets/bottles/shilajit-honey.jpeg';
import shilajitPhotoLabel from '../assets/bottles/shilajit-honey-label.webp';
import neemPhoto from '../assets/bottles/neem-honey.jpeg';
import neemPhotoLabel from '../assets/bottles/neem-honey-label.webp';
import ajwainPhoto from '../assets/bottles/ajwain-honey.jpeg';
import ajwainPhotoLabel from '../assets/bottles/ajwain-honey-label.webp';
import multifloraPhoto from '../assets/bottles/multiflora-honey.jpeg';
import multifloraPhotoLabel from '../assets/bottles/multiflora-honey-label.webp';
import sidrBerPhoto from '../assets/bottles/sidrber-honey.jpeg';
import sidrBerPhotoLabel from '../assets/bottles/sidrber-honey-label.webp';
import mangoPhoto from '../assets/bottles/mango-honey.jpeg';
import mangoPhotoLabel from '../assets/bottles/mango-honey-label.webp';

/**
 * SAMPLE DATA — every price, weight, tag and flavour note below is a placeholder
 * to be replaced. Shape mirrors what a future MongoDB `products` document would hold.
 *
 * - `photos` = Honey Heaven jar photography shown across the shop (cards, product page, cart, quiz).
 *   The second photo is a label close-up. `images` = transparent bottle cut-outs, only used by the
 *   shop hero's 3D showcase (featured products). A product with neither renders a typographic placeholder.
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
  { id: 'neem', label: 'Neem', accent: '#6F8A45' },
  { id: 'ajwain', label: 'Ajwain', accent: '#B87B32' },
  { id: 'multiflora', label: 'Multiflora', accent: '#C18A43' },
  { id: 'sidr-ber', label: 'Sidr Ber', accent: '#7B4E35' },
  { id: 'mango', label: 'Mango', accent: '#D99A28' },
];

export const products = [
  {
    id: 'jamun', slug: 'jamun-honey', name: 'Jamun Honey', category: 'jamun',
    description: 'Raw, unfiltered and single origin — a deep mahogany honey with the rich, unmistakable character of jamun.',
    price: 800, weight: '1000 g', weightGrams: 1000,
    images: [img(jamunLg, 1324, 1734, 'Jamun Honey jar, 1000 g'), img(jamunLabel, 900, 900, 'Jamun Honey label close-up')],
    thumbnail: jamunSm, accentColor: '#59345F', flavourNotes: ['Deep', 'Rich', 'Dark'],
    photos: [img(jamunPhoto, 896, 1200, 'Jamun Honey by Honey Heaven, 1000 g jar'), img(jamunPhotoLabel, 620, 620, 'Jamun Honey label close-up')],
    availability: 'in_stock', featured: true, tags: ['rich', 'exploration', 'everyday'], sample: true,
  },
  {
    id: 'pahadi', slug: 'pahadi-honey', name: 'Pahadi Honey', category: 'pahadi',
    description: '100% natural raw honey from the Himalayan wilderness — warm amber, floral and pure, bottled with care.',
    price: 899, weight: '1000 g', weightGrams: 1000,
    images: [img(pahadiLg, 568, 1300, 'Pahadi Honey bottle, 1000 g'), img(pahadiLabel, 900, 900, 'Pahadi Honey label close-up')],
    thumbnail: pahadiSm, accentColor: '#2F6B4F', flavourNotes: ['Pure', 'Floral', 'Wild'],
    photos: [img(pahadiPhoto, 896, 1200, 'Pahadi Honey by Honey Heaven, 1000 g jar'), img(pahadiPhotoLabel, 620, 620, 'Pahadi Honey label close-up')],
    availability: 'in_stock', featured: true, tags: ['floral', 'rich', 'gifting', 'unique'], sample: true,
  },
  {
    id: 'shilajit', slug: 'shilajit-honey', name: 'Shilajit Honey', category: 'shilajit',
    description: 'Natural honey infused with genuine Himalayan shilajit — dark, resinous and earthy, finished in black and gold.',
    price: 2000, weight: '1000 g', weightGrams: 1000,
    images: [img(shilajitLg, 1037, 1728, 'Shilajit Honey jar, 1000 g'), img(shilajitLabel, 900, 900, 'Shilajit Honey label close-up')],
    thumbnail: shilajitSm, accentColor: '#30251D', flavourNotes: ['Earthy', 'Bold', 'Resinous'],
    photos: [img(shilajitPhoto, 896, 1200, 'Shilajit Honey by Honey Heaven, 1000 g jar'), img(shilajitPhotoLabel, 620, 620, 'Shilajit Honey label close-up')],
    availability: 'in_stock', featured: true, tags: ['earthy', 'exploration', 'unique'], sample: true,
  },
  {
    id: 'neem', slug: 'neem-honey', name: 'Neem Honey', category: 'neem',
    description: 'A light, clear honey with a delicate character. Sample description — replace with final copy.',
    price: 999, originalPrice: 999, weight: '1000 g', weightGrams: 1000,
    images: [], thumbnail: null, accentColor: '#6F8A45', flavourNotes: ['Light', 'Delicate', 'Clean'],
    photos: [img(neemPhoto, 896, 1200, 'Neem Honey by Honey Heaven, 1000 g jar'), img(neemPhotoLabel, 620, 620, 'Neem Honey label close-up')],
    availability: 'in_stock', featured: false, tags: ['mild', 'everyday', 'gifting'], sample: true,
  },
  {
    id: 'ajwain', slug: 'ajwain-honey', name: 'Ajwain Honey', category: 'ajwain',
    description: 'Honey infused with the warm spices of ajwain. Sample description — replace with final copy.',
    price: 999, weight: '1000 g', weightGrams: 1000,
    images: [], thumbnail: null, accentColor: '#B87B32', flavourNotes: ['Spicy', 'Warm', 'Aromatic'],
    photos: [img(ajwainPhoto, 896, 1200, 'Ajwain Honey by Honey Heaven, 1000 g jar'), img(ajwainPhotoLabel, 620, 620, 'Ajwain Honey label close-up')],
    availability: 'in_stock', featured: false, tags: ['spicy', 'mild', 'everyday', 'exploration'], sample: true,
  },
  {
    id: 'multiflora', slug: 'multiflora-honey', name: 'Multiflora Honey', category: 'multiflora',
    description: 'A balanced, golden honey with a floral character. Sample description — replace with final copy.',
    price: 799, weight: '1000 g', weightGrams: 1000,
    images: [], thumbnail: null, accentColor: '#C18A43', flavourNotes: ['Floral', 'Balanced', 'Golden'],
    photos: [img(multifloraPhoto, 896, 1200, 'Multiflora Honey by Honey Heaven, 1000 g jar'), img(multifloraPhotoLabel, 620, 620, 'Multiflora Honey label close-up')],
    availability: 'in_stock', featured: false, tags: ['mild', 'floral', 'everyday', 'gifting'], sample: true,
  },
  {
    id: 'sidr-ber', slug: 'sidr-ber-honey', name: 'Sidr Ber Honey', category: 'sidr-ber',
    description: 'A rare honey with a unique character. Sample description — replace with final copy.',
    price: 999, weight: '1000 g', weightGrams: 1000,
    images: [], thumbnail: null, accentColor: '#7B4E35', flavourNotes: ['Unique', 'Rare', 'Distinctive'],
    photos: [img(sidrBerPhoto, 896, 1200, 'Sidr Ber Honey by Honey Heaven, 1000 g jar'), img(sidrBerPhotoLabel, 620, 620, 'Sidr Ber Honey label close-up')],
    availability: 'in_stock', featured: false, tags: ['unique', 'exploration', 'gifting'], sample: true,
  },
  {
    id: 'mango', slug: 'mango-honey', name: 'Mango Honey', category: 'mango',
    description: 'Honey infused with the tropical sweetness of mango. Sample description — replace with final copy.',
    price: 799, weight: '1000 g', weightGrams: 1000,
    images: [], thumbnail: null, accentColor: '#D99A28', flavourNotes: ['Tropical', 'Sweet', 'Aromatic'],
    photos: [img(mangoPhoto, 896, 1200, 'Mango Honey by Honey Heaven, 1000 g jar'), img(mangoPhotoLabel, 620, 620, 'Mango Honey label close-up')],
    availability: 'in_stock', featured: false, tags: ['tropical', 'sweet', 'everyday', 'gifting'], sample: true,
  },
];
