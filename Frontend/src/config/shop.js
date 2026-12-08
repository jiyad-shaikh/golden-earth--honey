export const PAGE_SIZE = 6;
export const MAX_QTY = 10;

export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A to Z' },
];

// min inclusive, max exclusive (INR)
export const PRICE_RANGES = [
  { id: 'any', label: 'Any price', min: 0, max: Infinity },
  { id: 'under-800', label: 'Under ₹800', min: 0, max: 800 },
  { id: '800-1300', label: '₹800 – ₹1,300', min: 800, max: 1300 },
  { id: 'over-1300', label: '₹1,300 and above', min: 1300, max: Infinity },
];
