import { useState, useEffect } from 'react';
import { PAGE_SIZE } from '../../config/shop.js';
import { useFacets, useProducts } from '../../hooks/useProducts.js';
import ProductFilters from './ProductFilters.jsx';
import ProductGrid from './ProductGrid.jsx';
import ProductSearch from './ProductSearch.jsx';

function useDebounced(value, ms) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}

export default function ProductCollection() {
  const { weights } = useFacets();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [price, setPrice] = useState('any');
  const [weight, setWeight] = useState('any');
  const [pages, setPages] = useState(1);
  const q = useDebounced(search, 200);

  const { items, total, hasMore, loading } = useProducts({ search: q, sort, price, weight, limit: pages * PAGE_SIZE });

  const wrap = (fn) => (v) => { fn(v); setPages(1); };
  const dirty = search || sort !== 'featured' || price !== 'any' || weight !== 'any';
  const reset = () => { setSearch(''); setSort('featured'); setPrice('any'); setWeight('any'); setPages(1); };

  return (
    <section id="collection" className="relative scroll-mt-20 bg-cream px-4 py-24 md:px-10 md:py-32">
      <div className="relative z-[2] mx-auto max-w-[1300px]">
        <p className="label mb-5 text-amber">Shop</p>
        <h2 className="font-display text-6xl leading-[0.92] text-choc md:text-8xl">The Collection</h2>
        <span className="mt-6 block h-[3px] w-24 bg-amber" />
        <p className="mt-6 max-w-sm text-lg text-brown/80">Explore the character of every variety.</p>
        <p className="mt-3 max-w-sm text-xs text-brown/55">Prices, weights and descriptions shown are placeholder sample content.</p>

        <div className="mt-14 flex flex-col gap-6 border-t border-choc/15 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <ProductSearch value={search} onChange={wrap(setSearch)} />
            <ProductFilters
              sort={sort} price={price} weight={weight} weights={weights}
              onSort={wrap(setSort)} onPrice={wrap(setPrice)} onWeight={wrap(setWeight)} onReset={reset} dirty={dirty}
            />
          </div>
          <p className="label text-brown/65" aria-live="polite">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-amber align-middle" aria-hidden="true" />
            {total} {total === 1 ? 'honey' : 'honeys'}{loading ? ' · updating' : ''}
          </p>
        </div>

        <div className="mt-8"><ProductGrid products={items} onReset={reset} /></div>

        {hasMore && (
          <div className="mt-14 text-center">
            <button onClick={() => setPages((p) => p + 1)} disabled={loading} className="btn btn-line text-choc">
              Show more ({total - items.length})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
