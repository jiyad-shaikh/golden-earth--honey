import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts.js';
import useAddToBasket from '../../hooks/useAddToBasket.js';
import { formatPrice } from '../../utils/currency.js';
import ProductVisual from './ProductVisual.jsx';

const SLOTS = 3;

export default function TastingCollectionBuilder() {
  const { items } = useProducts({ limit: 50 });
  const { addSet } = useAddToBasket();
  const [picked, setPicked] = useState([]); // product ids, in pick order
  const [done, setDone] = useState(false);
  const btn = useRef(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const byId = useMemo(() => Object.fromEntries(items.map((p) => [p.id, p])), [items]);
  const chosen = picked.map((id) => byId[id]).filter(Boolean);
  const total = chosen.reduce((s, p) => s + p.price, 0);
  const full = chosen.length === SLOTS;

  const toggle = (p) => {
    if (p.availability !== 'in_stock') return;
    setDone(false);
    setPicked((cur) => (cur.includes(p.id) ? cur.filter((i) => i !== p.id) : cur.length < SLOTS ? [...cur, p.id] : cur));
  };
  const add = () => {
    if (!full || done) return;
    if (addSet(chosen, { from: btn.current, name: 'Golden Collection' })) {
      setDone(true);
      timer.current = setTimeout(() => { setDone(false); setPicked([]); }, 1600);
    }
  };

  return (
    <section id="tasting" className="relative scroll-mt-20 bg-sand px-6 py-24 md:px-10 md:py-32">
      <div className="relative z-[2] mx-auto max-w-[1200px]">
        <p className="label mb-5 text-amber">Tasting collection</p>
        <h2 className="font-display text-5xl leading-[0.95] text-choc md:text-8xl">Create Your <span className="italic">Golden Collection.</span></h2>
        <p className="mt-5 max-w-lg text-lg text-brown/85">Choose any three varieties. You pay the sum of the individual prices.</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Available honeys">
            {items.map((p) => {
              const on = picked.includes(p.id);
              const out = p.availability !== 'in_stock';
              const locked = !on && picked.length >= SLOTS;
              return (
                <li key={p.id}>
                  <motion.button
                    type="button" onClick={() => toggle(p)} disabled={out || locked} aria-pressed={on} whileTap={out || locked ? undefined : { scale: 0.97 }}
                    className={`relative block w-full border bg-ivory text-left transition-[border-color,opacity] duration-300 ${on ? 'border-choc' : 'border-choc/15 hover:border-champagne'} ${out || locked ? 'opacity-45' : ''}`}
                  >
                    <div className="aspect-square overflow-hidden" style={{ background: `linear-gradient(160deg, ${p.accentColor}26, #F7F0E4 72%)` }}>
                      <ProductVisual product={p} compact className="p-3" />
                    </div>
                    <div className="p-3">
                      <p className="font-display text-xl leading-tight text-choc">{p.name.replace(' Honey', '')}</p>
                      <p className="text-xs text-brown/70">{out ? 'Sold out' : `${p.weight} · ${formatPrice(p.price)}`}</p>
                    </div>
                    <AnimatePresence>
                      {on && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                          className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-choc text-champagne">
                          <Check size={15} aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit border border-choc/20 bg-ivory p-6">
            <p className="label text-brown/70">{chosen.length} of {SLOTS} chosen</p>
            <ul className="mt-4 grid grid-cols-3 gap-3" aria-label="Your selection">
              {Array.from({ length: SLOTS }, (_, i) => {
                const p = chosen[i];
                return (
                  <li key={i} className="aspect-square border border-dashed border-choc/30 bg-cream/60">
                    <AnimatePresence mode="popLayout">
                      {p && (
                        <motion.div key={p.id} className="h-full w-full" initial={{ scale: 0.6, opacity: 0, y: 12 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 26 }}>
                          <ProductVisual product={p} compact className="p-2" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex items-baseline justify-between">
              <span className="label text-brown/70">Combined price</span>
              <span className="font-display text-4xl text-choc">{formatPrice(total)}</span>
            </p>
            <button
              ref={btn} onClick={add} disabled={!full}
              className={`mt-5 inline-flex h-12 w-full items-center justify-center gap-2 font-sans text-[12px] font-medium uppercase tracking-label transition-colors duration-300 ${done ? 'bg-amber text-ivory' : 'bg-choc text-champagne hover:bg-brown disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-choc'}`}
            >
              {done ? <><Check size={15} aria-hidden="true" /> Added to Basket</> : full ? 'Add collection to basket' : `Choose ${SLOTS - chosen.length} more`}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
