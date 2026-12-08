import { useCallback, useState } from 'react';
import { available, comingSoon } from '../../data/flavours.js';
import ShelfItem from './ShelfItem.jsx';
import ProductModal from './ProductModal.jsx';

export default function Collection({ heading = true }) {
  const [open, setOpen] = useState(null); // { flavour, originEl, returnFocusEl }
  const onOpen = useCallback(
    (flavour, originEl, returnFocusEl) => setOpen({ flavour, originEl, returnFocusEl }),
    []
  );

  return (
    <section className="overflow-hidden bg-cream px-4 py-24 md:px-10 md:py-36"
      style={{ backgroundImage: 'radial-gradient(ellipse 70% 55% at 50% 38%, #FFF9EF 0%, transparent 70%)' }}>
      <div className="mx-auto max-w-6xl">
        {heading && (
          <div className="mb-16 flex flex-col justify-between gap-4 px-2 md:mb-24 md:flex-row md:items-end">
            <h2 className="font-display text-5xl leading-[0.95] text-choc md:text-8xl">
              Shop by <span className="italic text-amber">collection</span>
            </h2>
            <p className="max-w-xs text-brown/75">Hover a bottle to light it up. Tap or click for a closer look.</p>
          </div>
        )}

        {/* Row 1: bottles on the shelf · Row 2: captions beneath it */}
        <div className="shelf-scene grid grid-cols-3 grid-rows-[auto_auto]">
          <div
            className="shelf self-end"
            style={{ gridColumn: '1 / -1', gridRow: 1 }}
            aria-hidden="true"
          >
            <div className="shelf-top" />
            <div className="shelf-front" />
          </div>
          {available.map((f, i) => (
            <ShelfItem key={f.id} f={f} column={i + 1} hidden={open?.flavour.id === f.id} onOpen={onOpen} />
          ))}
        </div>

        {comingSoon.length > 0 && (
          <div className="mt-24 border-t border-choc/15 px-2 pt-8">
            <p className="label mb-5 text-brown/60">Coming soon</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-3">
              {comingSoon.map((f) => (
                <li key={f.id} id={f.id} className="flex items-center gap-3 font-display text-3xl text-choc/80 md:text-4xl">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: f.accent }} aria-hidden="true" />
                  {f.name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {open && <ProductModal {...open} onClose={() => setOpen(null)} />}
    </section>
  );
}
