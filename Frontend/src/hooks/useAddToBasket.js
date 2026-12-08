import { useCallback } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useHoneyDrop } from '../components/shop/HoneyDropAnimation.jsx';

/**
 * Adds to the cart IMMEDIATELY (state update first), then plays the honey drop and
 * confirmation panel. The animation never delays or gates the cart update.
 */
export default function useAddToBasket() {
  const { add, addMany } = useCart();
  const { fire } = useHoneyDrop();

  const addOne = useCallback((product, { qty = 1, from } = {}) => {
    if (!add(product.id, qty)) return false;
    fire(from, { product, name: product.name, qty, price: product.price * qty });
    return true;
  }, [add, fire]);

  const addSet = useCallback((products, { from, name = 'Golden Collection' } = {}) => {
    if (!addMany(products.map((p) => p.id))) return false;
    fire(from, { product: products[0], name: `${name} · ${products.length} honeys`, qty: 1, price: products.reduce((s, p) => s + p.price, 0) });
    return true;
  }, [addMany, fire]);

  return { addOne, addSet };
}
