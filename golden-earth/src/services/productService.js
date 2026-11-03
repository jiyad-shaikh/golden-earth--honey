/**
 * Single access point for product data. UI code never imports the sample arrays.
 * Backend swap: when VITE_API_URL is set, every method below calls the REST API
 * (expected: GET /products, /products/:slug, /categories) instead of local data.
 */
import { products as local, categories as localCategories } from '../data/products.js';
import { API_BASE_URL, USE_LOCAL_DATA } from '../config/api.js';
import { PAGE_SIZE, PRICE_RANGES } from '../config/shop.js';

async function request(path, params) {
  const qs = params ? `?${new URLSearchParams(params)}` : '';
  const res = await fetch(`${API_BASE_URL}${path}${qs}`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

/** @returns {Promise<{items:object[], total:number, hasMore:boolean}>} */
export async function getProducts({ category = 'all', search = '', sort = 'featured', price = 'any', weight = 'any', limit = PAGE_SIZE } = {}) {
  if (!USE_LOCAL_DATA) return request('/products', { category, search, sort, price, weight, limit });
  const q = search.trim().toLowerCase();
  const range = PRICE_RANGES.find((r) => r.id === price) ?? PRICE_RANGES[0];
  const matches = local
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => !q || [p.name, p.description, ...p.flavourNotes, ...p.tags].join(' ').toLowerCase().includes(q))
    .filter((p) => p.price >= range.min && p.price < range.max)
    .filter((p) => weight === 'any' || p.weightGrams === Number(weight))
    .sort(sorters[sort] ?? sorters.featured);
  return { items: matches.slice(0, limit), total: matches.length, hasMore: matches.length > limit };
}

export async function getProduct(slug) {
  if (!USE_LOCAL_DATA) return request(`/products/${encodeURIComponent(slug)}`);
  return local.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(product, count = 3) {
  const all = USE_LOCAL_DATA ? local : (await request('/products', { limit: 50 })).items;
  return all.filter((p) => p.id !== product.id).sort((a, b) => Number(b.availability === 'in_stock') - Number(a.availability === 'in_stock')).slice(0, count);
}

export async function getCategories() {
  const base = USE_LOCAL_DATA ? localCategories : await request('/categories');
  return base.map((c) => ({ ...c, count: c.id === 'all' ? local.length : local.filter((p) => p.category === c.id).length }));
}

export async function getFacets() {
  const weights = [...new Set(local.map((p) => p.weightGrams))].sort((a, b) => a - b);
  return { weights };
}

/**
 * Synchronous lookup used ONLY by the cart to hydrate stored {id, qty} lines.
 * With a backend, replace the body with a read from a catalogue cache that is
 * filled when the app loads.
 */
export function lookup(id) {
  return local.find((p) => p.id === id) ?? null;
}
