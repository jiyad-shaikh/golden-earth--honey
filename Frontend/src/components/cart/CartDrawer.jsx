import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import useScrollLock from '../../hooks/useScrollLock.js';
import { formatPrice } from '../../utils/currency.js';
import CartItem from './CartItem.jsx';

/** Mini-cart: slides in from the right on desktop, rises from the bottom on mobile. */
export default function CartDrawer() {
  const { isOpen, closeCart, items, count, subtotal } = useCart();
  const desktop = useMediaQuery('(min-width: 768px)');
  const closeBtn = useRef(null);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.activeElement;
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && closeCart();
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.({ preventScroll: true }); };
  }, [isOpen, closeCart]);

  const from = desktop ? { x: '100%', y: 0 } : { x: 0, y: '100%' };
  return (
    <AnimatePresence>
      {isOpen && [
        <motion.div key="scrim" className="fixed inset-0 z-[80] bg-choc/55" onClick={closeCart}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />,
        <motion.aside key="panel" role="dialog" aria-modal="true" aria-label="Your basket"
          className="fixed inset-x-0 bottom-0 z-[81] flex max-h-[88svh] flex-col bg-ivory text-brown shadow-2xl md:inset-x-auto md:right-0 md:top-0 md:h-full md:max-h-none md:w-[440px]"
          initial={from} animate={{ x: 0, y: 0 }} exit={from} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}>
          <div className="flex items-center justify-between border-b border-choc/10 px-6 py-5">
            <h2 className="font-display text-3xl text-choc">Your Basket <span className="text-lg text-brown/60">({count})</span></h2>
            <button ref={closeBtn} onClick={closeCart} aria-label="Close basket" className="p-1.5 text-choc transition-colors hover:text-amber">
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-16 text-center">
              <p className="font-display text-3xl italic text-choc">Your basket is empty.</p>
              <Link to="/shop" onClick={closeCart} className="btn btn-dark">Explore the collection</Link>
            </div>
          ) : (
            <>
              <ul className="flex-1 overflow-y-auto overscroll-contain px-6">
                {items.map((it) => <CartItem key={it.id} item={it} onNavigate={closeCart} />)}
              </ul>
              <div className="border-t border-choc/10 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
                <p className="flex items-baseline justify-between">
                  <span className="label text-brown/70">Subtotal</span>
                  <span className="font-display text-3xl text-choc">{formatPrice(subtotal)}</span>
                </p>
                <p className="mt-1 text-xs text-brown/60">Shipping and taxes are calculated at checkout.</p>
                <div className="mt-4 grid gap-2">
                  <Link to="/cart" onClick={closeCart} className="btn btn-dark">Checkout</Link>
                  <button onClick={closeCart} className="btn btn-line text-choc">Continue Shopping</button>
                </div>
              </div>
            </>
          )}
        </motion.aside>,
      ]}
    </AnimatePresence>
  );
}
