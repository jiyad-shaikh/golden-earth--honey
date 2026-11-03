import { memo, useRef } from 'react';
import { Plus } from 'lucide-react';
import { formatPrice } from '../../data/flavours.js';
import { useCart } from '../../context/CartContext.jsx';

/**
 * One bottle on the shelf. Renders into two explicit rows of the parent grid:
 * row 1 = the bottle standing on the shelf, row 2 = the caption beneath it.
 * The glow lives in row 1 so it sits under exactly this section of the shelf.
 */
function ShelfItem({ f, column, hidden, onOpen }) {
  const { add } = useCart();
  const imgRef = useRef(null);
  const btnRef = useRef(null);

  return (
    <>
      <div
        id={f.id}
        style={{ gridColumn: column, gridRow: 1 }}
        className="shelf-zone group relative z-10 flex scroll-mt-28 items-end justify-center"
      >
        <span className="shelf-feet" aria-hidden="true" />
        <span className="shelf-glow group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true" />
        <span className="shelf-spill group-hover:opacity-100 group-focus-within:opacity-100" aria-hidden="true" />
        <button
          ref={btnRef}
          onClick={() => onOpen(f, imgRef.current, btnRef.current)}
          aria-label={`View ${f.name} up close`}
          className="relative z-[2] cursor-zoom-in transition-transform duration-500 ease-out group-hover:-translate-y-2 group-focus-within:-translate-y-2"
        >
          <img
            ref={imgRef}
            src={f.image.sm}
            width={f.image.w}
            height={f.image.h}
            alt={`${f.name}, ${f.weight}`}
            loading="lazy"
            decoding="async"
            className={`shelf-img ${hidden ? 'invisible' : ''}`}
            style={{ '--s': f.scale }}
          />
        </button>
      </div>

      <div style={{ gridColumn: column, gridRow: 2 }} className="mt-8 flex flex-col items-center px-1 text-center md:mt-12">
        <h3 className="font-display text-xl leading-tight text-choc md:text-3xl">{f.name}</h3>
        <p className="mt-1 text-xs text-brown/70 md:mt-2 md:text-sm">{f.weight} · {formatPrice(f.price)}</p>
        <button
          onClick={() => add(f.id)}
          aria-label={`Add ${f.name} to bag`}
          className="mt-3 inline-flex h-10 items-center gap-1.5 border border-choc px-3 text-[11px] font-medium uppercase tracking-label text-choc transition-colors duration-300 hover:bg-choc hover:text-champagne md:px-5"
        >
          <Plus size={14} strokeWidth={1.75} aria-hidden="true" /> Add
        </button>
      </div>
    </>
  );
}

export default memo(ShelfItem);
