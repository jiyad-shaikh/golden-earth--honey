import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { CART_KEY, addLine, hydrate, isPurchasable, readCart, removeLine, setLineQty, totals, writeCart } from '../services/cartService.js';
import { lookup } from '../services/productService.js';

const CartContext = createContext(null);

function reducer(lines, a) {
  switch (a.type) {
    case 'add': return addLine(lines, a.id, a.qty);
    case 'addMany': return a.ids.reduce((s, id) => addLine(s, id, 1), lines);
    case 'qty': return setLineQty(lines, a.id, a.qty);
    case 'remove': return removeLine(lines, a.id);
    case 'clear': return [];
    case 'replace': return a.lines;
    default: return lines;
  }
}

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(reducer, undefined, readCart);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => { writeCart(lines); }, [lines]);
  useEffect(() => {
    const onStorage = (e) => { if (e.key === CART_KEY || e.key === null) dispatch({ type: 'replace', lines: readCart() }); };
    window.addEventListener('storage', onStorage); // keep other tabs in sync
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const items = useMemo(() => hydrate(lines), [lines]);
  const { count, subtotal } = useMemo(() => totals(items), [items]);

  /** Returns false (and changes nothing) when the product is unknown or unavailable. */
  const add = useCallback((id, qty = 1) => {
    if (!isPurchasable(lookup(id))) return false;
    dispatch({ type: 'add', id, qty });
    return true;
  }, []);
  const addMany = useCallback((ids) => {
    const ok = ids.filter((id) => isPurchasable(lookup(id)));
    if (ok.length) dispatch({ type: 'addMany', ids: ok });
    return ok.length;
  }, []);
  const setQty = useCallback((id, qty) => dispatch({ type: 'qty', id, qty }), []);
  const remove = useCallback((id) => dispatch({ type: 'remove', id }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ items, count, subtotal, add, addMany, setQty, remove, clear, isOpen, openCart, closeCart }),
    [items, count, subtotal, add, addMany, setQty, remove, clear, isOpen, openCart, closeCart]
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
