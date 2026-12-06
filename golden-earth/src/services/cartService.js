/**
 * Cart logic with no React in it. Lines are stored as `{ id, qty }` only; product
 * details are re-hydrated from the catalogue so stale prices/images never persist.
 * Backend swap: replace readCart/writeCart with API calls (or sync them to one).
 */
import { MAX_QTY } from '../config/shop.js';
import { lookup } from './productService.js';

export const CART_KEY = 'honeyheaven.cart.v1';

export const clampQty = (n) => Math.min(MAX_QTY, Math.max(1, Math.floor(Number(n)) || 1));
export const isPurchasable = (p) => !!p && p.availability === 'in_stock';

export function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(data)) return [];
    return data.filter((l) => l && typeof l.id === 'string').map((l) => ({ id: l.id, qty: clampQty(l.qty) }));
  } catch {
    return [];
  }
}

export function writeCart(lines) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch { /* storage full/blocked */ }
}

export function addLine(lines, id, qty = 1) {
  if (!isPurchasable(lookup(id))) return lines;
  const i = lines.findIndex((l) => l.id === id);
  if (i < 0) return [...lines, { id, qty: clampQty(qty) }];
  const next = [...lines];
  next[i] = { id, qty: clampQty(next[i].qty + qty) };
  return next;
}

export const setLineQty = (lines, id, qty) => lines.map((l) => (l.id === id ? { ...l, qty: clampQty(qty) } : l));
export const removeLine = (lines, id) => lines.filter((l) => l.id !== id);

/** Adds product details; drops lines whose product no longer exists. */
export function hydrate(lines) {
  return lines
    .map((l) => {
      const product = lookup(l.id);
      const available = isPurchasable(product);
      return { ...l, product, available, lineTotal: available ? product.price * l.qty : 0 };
    })
    .filter((l) => l.product);
}

export function totals(items) {
  const live = items.filter((i) => i.available);
  return { count: live.reduce((a, i) => a + i.qty, 0), subtotal: live.reduce((a, i) => a + i.lineTotal, 0) };
}
