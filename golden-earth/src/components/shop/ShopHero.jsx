import { Suspense, lazy, useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts.js';

const BottleShowcase3D = lazy(() => import('./BottleShowcase3D.jsx'));

const rise = (s) => ({ className: 'rise', style: { animationDelay: `${s}s` } });

export default function ShopHero() {
  const { items } = useProducts({ sort: 'featured', limit: 12 });
  const featured = useMemo(() => items.filter((p) => p.featured && p.images.length), [items]);
  const [index, setIndex] = useState(0);
  const current = featured[index];
  const accent = current?.accentColor ?? '#A96825';

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-choc" style={{ background: 'radial-gradient(ellipse at 70% 48%, #5a3515 0%, #382316 55%, #1f120a 100%)' }}>
      {/* Honeycomb details */}
      <svg aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full opacity-[0.26]" style={{ maskImage: 'linear-gradient(90deg, rgba(0,0,0,.3) 8%, #000 65%)', WebkitMaskImage: 'linear-gradient(90deg, rgba(0,0,0,.3) 8%, #000 65%)' }}>
        <defs>
          <pattern id="hexp" width="52" height="90" patternUnits="userSpaceOnUse">
            <path d="M26 0 L52 15 L52 45 L26 60 L0 45 L0 15 Z M0 45 L26 60 M52 45 L26 60 M26 60 L26 90 M26 90 L0 105 M26 90 L52 105" fill="none" stroke="#D9B574" strokeWidth="1.3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexp)" />
      </svg>
      {/* Variety-tinted light: one soft layer per variety, cross-faded (gradients can't transition) */}
      {featured.map((p, i) => (
        <div
          key={p.id} aria-hidden="true"
          className="pointer-events-none absolute right-[-6%] top-1/2 -z-10 h-[95vmin] w-[95vmin] -translate-y-1/2 transition-opacity duration-700"
          style={{
            opacity: i === index ? 0.55 : 0, filter: 'blur(32px)',
            background: `radial-gradient(closest-side, ${p.accentColor} 0%, ${p.accentColor}aa 26%, ${p.accentColor}44 56%, ${p.accentColor}00 100%)`,
          }}
        />
      ))}
      <div
        aria-hidden="true" className="pointer-events-none absolute right-[4%] top-[4%] -z-10 h-[70vmin] w-[70vmin] opacity-50"
        style={{ filter: 'blur(30px)', background: 'radial-gradient(closest-side, rgba(217,181,116,.55), rgba(217,181,116,.2) 50%, rgba(217,181,116,0) 100%)' }}
      />

      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-6 px-6 pb-20 pt-28 md:grid-cols-[1.05fr_1fr] md:px-10 md:pt-24">
        <div>
          <p {...rise(0.1)} className={`label mb-6 text-champagne ${rise(0).className}`}>The Honey Heaven Collection</p>
          <h1 {...rise(0.2)} className="rise font-display text-[clamp(3.4rem,8vw,8.5rem)] font-medium leading-[0.9] tracking-tight text-ivory">
            Find Your <span className="block italic text-champagne">Golden.</span>
          </h1>
          <p {...rise(0.4)} className="rise mt-7 max-w-md text-lg leading-relaxed text-cream/80">
            Discover distinctive honey varieties, thoughtfully presented.
          </p>
          <div {...rise(0.55)} className="rise mt-9">
            <a href="#collection" className="btn btn-light">Explore Collection <ArrowDown size={15} aria-hidden="true" /></a>
          </div>

          {featured.length > 1 && (
            <div {...rise(0.7)} className="rise mt-12" role="tablist" aria-label="Featured varieties">
              <div className="flex flex-wrap gap-x-7 gap-y-2">
                {featured.map((p, i) => (
                  <button
                    key={p.id} role="tab" aria-selected={i === index} onClick={() => setIndex(i)}
                    className={`label flex items-center gap-2.5 border-b py-2 transition-colors ${i === index ? 'border-champagne text-champagne' : 'border-transparent text-cream/55 hover:text-cream'}`}
                  >
                    <span className="h-2 w-2 rounded-full ring-1 ring-champagne/50" style={{ background: p.accentColor }} aria-hidden="true" />
                    {p.name.replace(' Honey', '')}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="rise" style={{ animationDelay: '0.3s' }}>
          <Suspense fallback={current && <StaticBottle product={current} />}>
            {current ? <BottleShowcase3D products={featured} index={index} /> : <div className="h-[46svh] md:h-[66svh]" />}
          </Suspense>
        </div>
      </div>
    </section>
  );
}

/** Shown while the interactive showcase loads (and a safe fallback if it ever fails). */
function StaticBottle({ product }) {
  const img = product.images[0];
  return (
    <div className="grid place-items-center">
      <img src={img.src} width={img.width} height={img.height} alt={img.alt} className="h-[46svh] w-auto max-w-[80vw] object-contain drop-shadow-[0_40px_45px_rgba(10,4,0,.6)] md:h-[66svh]" />
    </div>
  );
}
