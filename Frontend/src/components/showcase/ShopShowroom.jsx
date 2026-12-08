import { Suspense, lazy, useMemo } from 'react';
import { useProducts } from '../../hooks/useProducts.js';

const BottleShowcase = lazy(() => import('./BottleShowcase.jsx'));

/** Fetches the featured, photographed products and hands them to the reusable showcase. */
export default function ShopShowroom() {
  const { items } = useProducts({ sort: 'featured', limit: 12 });
  const featured = useMemo(() => items.filter((p) => p.featured && p.images.length), [items]);
  if (!featured.length) return null;
  return (
    <Suspense fallback={<div className="min-h-[80svh] bg-choc" aria-busy="true" />}>
      <BottleShowcase products={featured} />
    </Suspense>
  );
}
