import { memo } from 'react';
import { Plus } from 'lucide-react';
import { available, comingSoon, formatPrice } from '../../data/flavours.js';
import { useCart } from '../../context/CartContext.jsx';

const ProductCard = memo(function ProductCard({ f, offset }) {
  const { add } = useCart();
  return (
    <article id={f.id} className={`group scroll-mt-28 ${offset}`}>
      <div
        className="relative grid aspect-[4/5] place-items-center overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${f.accent}26 0%, #F7F0E4 70%)` }}
      >
        <img
          src={f.image.sm}
          width={f.image.w}
          height={f.image.h}
          alt={`${f.name}, ${f.weight}`}
          loading="lazy"
          decoding="async"
          className="h-[78%] w-auto drop-shadow-[0_20px_22px_rgba(56,35,22,.35)] transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 h-2.5 w-2.5 rounded-full" style={{ background: f.accent }} aria-hidden="true" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl leading-none text-choc">{f.name}</h3>
          <p className="mt-2 text-sm text-brown/70">{f.weight} · {formatPrice(f.price)}</p>
        </div>
        <button
          onClick={() => add(f.id)}
          aria-label={`Add ${f.name} to bag`}
          className="grid h-11 w-11 shrink-0 place-items-center border border-choc text-choc transition-colors duration-300 hover:bg-choc hover:text-champagne"
        >
          <Plus size={18} strokeWidth={1.5} />
        </button>
      </div>
    </article>
  );
});

export default function Collection({ heading = true }) {
  const offsets = ['', 'md:mt-20', 'md:mt-8'];
  return (
    <section className="bg-cream px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        {heading && (
          <div className="mb-14 flex flex-col justify-between gap-4 md:mb-20 md:flex-row md:items-end">
            <h2 className="font-display text-5xl leading-[0.95] text-choc md:text-8xl">
              Shop by <span className="italic text-amber">collection</span>
            </h2>
            <p className="max-w-xs text-brown/75">Every jar and bottle, 500 g, from raw honey to rare infusions.</p>
          </div>
        )}
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((f, i) => <ProductCard key={f.id} f={f} offset={offsets[i % 3]} />)}
        </div>

        {comingSoon.length > 0 && (
          <div className="mt-24 border-t border-choc/15 pt-8">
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
    </section>
  );
}
