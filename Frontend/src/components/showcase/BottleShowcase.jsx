import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import useBottleTilt from '../../hooks/useBottleTilt.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';
import { formatPrice } from '../../utils/currency.js';
import ImageBottleStage from './ImageBottleStage.jsx';

/**
 * Reusable showroom. Pass any products shaped like the shop data
 * ({ id, slug, name, description, weight, price, accentColor, images:[{src,width,height,alt}] }).
 * Swap `Stage` for a GLB-based viewport later — it receives the same props as ImageBottleStage.
 */
export default function BottleShowcase({ products, Stage = ImageBottleStage, eyebrow = 'The Showroom' }) {
  const reduced = usePrefersReducedMotion();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(!reduced); // off by default for reduced-motion users
  const { pose, handlers, held, dragging, reset } = useBottleTilt({ follow: fine && !reduced });

  const product = products[index];
  useEffect(() => { reset(); }, [index, reset]);
  if (!product) return null;

  const onKeyTabs = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    setIndex((i) => (i + (e.key === 'ArrowRight' ? 1 : -1) + products.length) % products.length);
  };

  return (
    <section aria-label="Bottle showroom" className="relative isolate overflow-hidden text-cream" style={{ background: '#1f120a' }}>
      {/* Accent wash — one layer per variety, cross-faded */}
      {products.map((p, i) => (
        <div
          key={p.id} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-[900ms]"
          style={{ opacity: i === index ? 1 : 0, background: `radial-gradient(ellipse 70% 80% at 32% 48%, ${p.accentColor}cc 0%, ${p.accentColor}66 38%, ${p.accentColor}00 80%)` }}
        />
      ))}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg, rgba(56,35,22,.55), rgba(31,18,10,.35) 50%, rgba(31,18,10,.85))' }} />

      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-6 py-20 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-28">
        {/* Stage */}
        <div>
          <div
            {...handlers} role="img" aria-label={`${product.name} — drag to tilt, double-click to reset`}
            className={`select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`} style={{ touchAction: 'pan-y' }}
          >
            <Stage product={product} products={products} pose={pose} sway={auto && !held && !dragging} reduced={reduced} />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button
              onClick={reset} disabled={!held}
              className="label inline-flex h-11 items-center gap-2 border border-champagne/40 px-4 text-champagne transition-colors hover:bg-champagne hover:text-choc disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-champagne"
            >
              <RotateCcw size={14} aria-hidden="true" /> Reset view
            </button>
            <button
              onClick={() => setAuto((a) => !a)} aria-pressed={auto}
              className={`label inline-flex h-11 items-center gap-2 border px-4 transition-colors ${auto ? 'border-champagne bg-champagne/15 text-champagne' : 'border-champagne/40 text-cream/70 hover:text-champagne'}`}
            >
              {auto ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />} Auto-rotate
            </button>
            <p className="label hidden text-cream/45 sm:block">Drag to tilt</p>
          </div>
        </div>

        {/* Copy + selector */}
        <div className="text-center lg:text-left">
          <p className="label mb-5 text-champagne">{eyebrow}</p>
          <div className="min-h-[15rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={product.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.22, 0.7, 0.2, 1] }}>
                <h2 className="font-display text-[clamp(3rem,6.5vw,6.5rem)] font-medium leading-[0.92] text-ivory">
                  {product.name.replace(' Honey', '')}
                  <span className="block italic text-champagne">Honey</span>
                </h2>
                <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream/80 lg:mx-0">{product.description}</p>
                <p className="mt-6 flex flex-wrap items-baseline justify-center gap-x-4 lg:justify-start">
                  <span className="font-display text-4xl text-champagne">{formatPrice(product.price)}</span>
                  <span className="label text-cream/60">{product.weight}</span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            <div role="tablist" aria-label="Choose a variety" onKeyDown={onKeyTabs} className="flex gap-1">
              {products.map((p, i) => (
                <button
                  key={p.id} role="tab" aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}
                  className={`label flex min-h-11 items-center gap-2.5 border-b-2 px-3 py-2 transition-colors ${i === index ? 'border-champagne text-champagne' : 'border-transparent text-cream/55 hover:text-cream'}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full ring-1 ring-champagne/60" style={{ background: p.accentColor }} aria-hidden="true" />
                  {p.name.replace(' Honey', '')}
                </button>
              ))}
            </div>
            <Link to={`/product/${product.slug}`} className="btn btn-light">View product</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
