import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';

/** Bag button for the navs. `data-cart-icon` is the honey droplet's destination. */
export default function CartIcon({ className = '' }) {
  const { count, openCart } = useCart();
  const controls = useAnimationControls();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    controls.start({ scale: [1, 1.22, 1], transition: { duration: 0.45, delay: 0.55 } }); // lands as the droplet arrives
  }, [count, controls]);

  return (
    <button data-cart-icon onClick={openCart} aria-label={`Open basket, ${count} ${count === 1 ? 'item' : 'items'}`} className={`relative ${className}`}>
      <motion.span animate={controls} className="block">
        <ShoppingBag size={20} strokeWidth={1.5} />
      </motion.span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-champagne px-1 text-[10px] font-semibold text-choc"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
