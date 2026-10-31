import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

/** Front-end only cart state. Swap for a real store / API later. */
export function CartProvider({ children }) {
  const [items, setItems] = useState({});
  const add = useCallback((id) => setItems((c) => ({ ...c, [id]: (c[id] || 0) + 1 })), []);
  const count = useMemo(() => Object.values(items).reduce((a, b) => a + b, 0), [items]);
  const value = useMemo(() => ({ items, add, count }), [items, add, count]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
