import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { formatPrice } from '../../data/flavours.js';
import { useCart } from '../../context/CartContext.jsx';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js';

const EASE = 'cubic-bezier(.2,.7,.2,1)';

/** Distance + scale needed to make `el` look like it sits where `from` is. */
function flipFrom(el, from) {
  const to = el.getBoundingClientRect();
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${from.height / to.height})`;
}

/**
 * Full-screen close-up of one bottle. The bottle flies from its shelf position
 * to centre stage (FLIP, transform only) and back again on close.
 */
export default function ProductModal({ flavour: f, originEl, returnFocusEl, onClose }) {
  const reduced = usePrefersReducedMotion();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const overlay = useRef(null);
  const img = useRef(null);
  const info = useRef(null);
  const closeBtn = useRef(null);
  const closing = useRef(false);

  // Open: fly in
  useLayoutEffect(() => {
    if (reduced) return;
    const from = originEl.getBoundingClientRect();
    overlay.current.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
    img.current.animate([{ transform: flipFrom(img.current, from) }, { transform: 'none' }], { duration: 750, easing: EASE });
    info.current.animate(
      [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, delay: 280, easing: EASE, fill: 'backwards' }
    );
  }, [reduced, originEl]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (reduced) return onClose();
    const from = originEl.getBoundingClientRect();
    info.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' });
    overlay.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: 150, fill: 'forwards' });
    img.current
      .animate([{ transform: 'none' }, { transform: flipFrom(img.current, from) }], { duration: 550, easing: EASE, fill: 'forwards' })
      .finished.then(onClose, onClose);
  };

  // Scroll lock, Esc, focus handling
  useEffect(() => {
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const prev = { o: document.body.style.overflow, p: document.body.style.paddingRight };
    document.body.style.overflow = 'hidden';
    if (gap) document.body.style.paddingRight = `${gap}px`;
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev.o;
      document.body.style.paddingRight = prev.p;
      returnFocusEl?.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onAdd = () => {
    add(f.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      ref={overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`${f.name} details`}
      className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain text-ivory"
      style={{ background: f.bg }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <button
        ref={closeBtn}
        onClick={close}
        aria-label="Close"
        className="fixed right-4 top-4 z-10 grid h-12 w-12 place-items-center border border-cream/40 text-cream transition-colors hover:bg-cream hover:text-choc md:right-8 md:top-8"
      >
        <X size={22} strokeWidth={1.5} />
      </button>

      <div className="mx-auto grid min-h-full max-w-[1300px] items-center gap-6 px-6 pb-12 pt-20 md:grid-cols-[1.1fr_1fr] md:gap-10 md:px-12 md:py-10"
        onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="grid place-items-center">
          <img
            ref={img}
            src={f.image.lg}
            width={f.image.w}
            height={f.image.h}
            alt={`${f.name}, ${f.weight}`}
            className="h-[42svh] w-auto drop-shadow-[0_40px_45px_rgba(10,4,0,.55)] md:h-[82svh]"
            style={{ transformOrigin: '50% 50%', scale: f.scale < 1 ? 0.96 : 1 }}
          />
        </div>

        <div ref={info} className="text-center md:text-left">
          <p className="label mb-4 text-champagne">{f.weight}</p>
          <h2 className="font-display text-[clamp(3rem,6.5vw,6.5rem)] font-medium leading-[0.92]">
            {f.short}
            <span className="block italic text-champagne">Honey</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream/80 md:mx-0">{f.description}</p>

          <ul className="mx-auto mt-7 max-w-md divide-y divide-cream/15 border-y border-cream/15 text-left md:mx-0">
            {f.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 py-3 text-sm text-cream/90">
                <span className="h-1.5 w-1.5 rotate-45 bg-champagne" aria-hidden="true" /> {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:justify-start">
            <p className="font-display text-4xl text-champagne">{formatPrice(f.price)}</p>
            <button onClick={onAdd} className="btn btn-light min-w-44">
              {added ? <><Check size={16} aria-hidden="true" /> Added</> : <><Plus size={16} aria-hidden="true" /> Add to bag</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
