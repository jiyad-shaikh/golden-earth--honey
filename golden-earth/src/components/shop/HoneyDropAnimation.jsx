import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import { formatPrice } from '../../utils/currency.js';
import ProductVisual from './ProductVisual.jsx';

const Ctx = createContext({ fire: () => {} });
export const useHoneyDrop = () => useContext(Ctx);

const center = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

function Droplet({ from, to, onDone }) {
  const midX = from.x + (to.x - from.x) * 0.5;
  const midY = Math.min(from.y, to.y) - 90; // arcs upward toward the bag
  return (
    <motion.svg
      width="22" height="26" viewBox="0 0 24 28" aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[95]"
      style={{ marginLeft: -11, marginTop: -13 }}
      initial={{ x: from.x, y: from.y, scale: 0, opacity: 0 }}
      animate={{
        x: [from.x, from.x, midX, to.x], y: [from.y, from.y + 8, midY, to.y],
        scale: [0, 1, 0.9, 0.45], opacity: [0, 1, 1, 0],
      }}
      transition={{ duration: 0.95, times: [0, 0.2, 0.62, 1], ease: 'easeInOut' }}
      onAnimationComplete={onDone}
    >
      <defs>
        <linearGradient id="gedrop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2D18B" /><stop offset="1" stopColor="#B98236" />
        </linearGradient>
      </defs>
      <path d="M12 1C12 1 3 12 3 18a9 9 0 0 0 18 0C21 12 12 1 12 1Z" fill="url(#gedrop)" />
      <ellipse cx="8.5" cy="17" rx="1.6" ry="2.6" fill="#fff" opacity=".45" />
    </motion.svg>
  );
}

function AddedPanel({ panel, onClose, onViewBasket }) {
  return (
    <motion.div
      key={panel.key} role="status" aria-live="polite"
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      className="fixed inset-x-4 bottom-4 z-[90] border border-choc/15 bg-ivory p-4 shadow-[0_20px_50px_-15px_rgba(56,35,22,.5)] sm:inset-x-auto sm:right-6 sm:w-[360px]"
    >
      <p className="label mb-3 text-amber">Added to Basket</p>
      <div className="flex gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden bg-cream"><ProductVisual product={panel.product} compact className="p-1" /></div>
        <div className="min-w-0">
          <p className="truncate font-display text-xl leading-tight text-choc">{panel.name}</p>
          <p className="mt-1 text-sm text-brown/75">Qty {panel.qty} · {formatPrice(panel.price)}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={onClose} className="btn btn-line px-3 py-3 text-choc">Continue Exploring</button>
        <button onClick={onViewBasket} className="btn btn-dark px-3 py-3">View Basket</button>
      </div>
    </motion.div>
  );
}

export function HoneyDropProvider({ children }) {
  const reduced = usePrefersReducedMotion();
  const { openCart, isOpen } = useCart();
  const [drops, setDrops] = useState([]);
  const [panel, setPanel] = useState(null);
  const seq = useRef(0);

  /** entry: { product (thumbnail), name, qty, price } — call AFTER the cart has been updated. */
  const fire = useCallback((fromEl, entry) => {
    const id = ++seq.current;
    setPanel({ key: id, ...entry });
    if (reduced || !fromEl) return;
    const target = [...document.querySelectorAll('[data-cart-icon]')].find((el) => el.getBoundingClientRect().width > 0);
    if (!target) return;
    setDrops((d) => [...d, { id, from: center(fromEl), to: center(target) }]);
  }, [reduced]);

  useEffect(() => { if (isOpen) setPanel(null); }, [isOpen]);
  useEffect(() => {
    if (!panel) return undefined;
    const t = setTimeout(() => setPanel(null), 6000);
    return () => clearTimeout(t);
  }, [panel]);

  const value = useMemo(() => ({ fire }), [fire]);
  return (
    <Ctx.Provider value={value}>
      {children}
      {drops.map((d) => <Droplet key={d.id} from={d.from} to={d.to} onDone={() => setDrops((x) => x.filter((i) => i.id !== d.id))} />)}
      <AnimatePresence>
        {panel && <AddedPanel panel={panel} onClose={() => setPanel(null)} onViewBasket={() => { setPanel(null); openCart(); }} />}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
