import { AnimatePresence, motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import ProductCard from './ProductCard.jsx';

/** Responsive product grid with animated filtering. */
export default function ProductGrid({ products, onReset }) {
  const reduced = usePrefersReducedMotion();
  return (
    <div className="relative">
      {products.length === 0 ? (
        <div className="border border-dashed border-choc/25 px-6 py-20 text-center">
          <p className="font-display text-4xl italic text-choc">No honey matches that.</p>
          <button onClick={onReset} className="btn btn-dark mt-6">Clear filters</button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-10 min-[520px]:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {products.map((p) => (
              <motion.li key={p.id} layout={!reduced} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}>
                <ProductCard product={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
