import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProductVisual from './ProductVisual.jsx';

/**
 * Main image + thumbnails. Desktop: hover magnifies, following the cursor.
 * Touch: tap to zoom, tap again to reset. Keyboard: Enter/Space toggles zoom.
 * Images are contained (never cropped) in the main view.
 */
export default function ProductImageGallery({ product }) {
  const count = Math.max(product.images.length, 1);
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const inner = useRef(null);
  const pointer = useRef('mouse');

  const setOrigin = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (inner.current) inner.current.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };
  const select = (i) => { setActive(i); setZoom(false); };

  return (
    <div>
      <div
        role="button" tabIndex={0} aria-pressed={zoom} aria-label={zoom ? 'Zoom out' : 'Zoom in'}
        className={`relative aspect-[4/5] overflow-hidden ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
        style={{ background: `linear-gradient(160deg, ${product.accentColor}26, #F7F0E4 72%)` }}
        onPointerDown={(e) => { pointer.current = e.pointerType; }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') setZoom(true); }}
        onPointerMove={(e) => { if (zoom) setOrigin(e); }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setZoom(false); }}
        onClick={(e) => { if (pointer.current !== 'mouse') { setOrigin(e); setZoom((z) => !z); } }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoom((z) => !z); } }}
      >
        <div ref={inner} className="absolute inset-0 transition-transform duration-300 ease-out" style={{ transform: zoom ? 'scale(1.9)' : 'scale(1)' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <ProductVisual product={product} index={active} eager className={active === 0 ? 'p-8' : ''} />
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="label pointer-events-none absolute bottom-3 left-4 text-brown/55">{zoom ? 'Tap to reset' : 'Hover or tap to zoom'}</span>
      </div>

      {product.images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Product images">
          {Array.from({ length: count }, (_, i) => (
            <li key={i}>
              <button onClick={() => select(i)} aria-label={`Show image ${i + 1}`} aria-current={i === active}
                className={`block aspect-square w-full overflow-hidden border bg-cream transition-colors ${i === active ? 'border-choc' : 'border-choc/15 hover:border-champagne'}`}>
                <ProductVisual product={product} index={i} compact className={i === 0 ? 'p-1.5' : ''} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
