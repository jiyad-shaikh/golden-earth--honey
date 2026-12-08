import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import useAddToBasket from '../../hooks/useAddToBasket.js';

/** Add to Basket with press compression, "Added" state and a guard against rapid double-clicks. */
export default function AddToBasketButton({ product, qty = 1, variant = 'outline', className = '' }) {
  const { addOne } = useAddToBasket();
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const soldOut = product.availability !== 'in_stock';
  const onClick = () => {
    if (busy || soldOut) return; // ignore clicks during the "Added" window
    if (addOne(product, { qty, from: ref.current })) {
      setBusy(true);
      timer.current = setTimeout(() => setBusy(false), 1100);
    }
  };

  const look = soldOut
    ? 'cursor-not-allowed border border-choc/20 text-brown/50'
    : busy
      ? 'bg-amber text-ivory'
      : variant === 'solid'
        ? 'bg-choc text-champagne hover:bg-brown'
        : 'border border-choc text-choc hover:bg-choc hover:text-champagne group-hover:bg-choc group-hover:text-champagne';

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={soldOut}
      whileTap={soldOut ? undefined : { scale: 0.97 }}
      className={`inline-flex h-12 w-full items-center justify-center gap-2 px-5 font-sans text-[12px] font-medium uppercase tracking-label transition-colors duration-300 ${look} ${className}`}
    >
      {soldOut ? 'Sold out' : busy ? <><Check size={15} aria-hidden="true" /> Added to Basket</> : 'Add to Basket'}
    </motion.button>
  );
}
