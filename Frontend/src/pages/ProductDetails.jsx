import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProduct, useRelated } from '../hooks/useProducts.js';
import { formatPrice } from '../utils/currency.js';
import ProductImageGallery from '../components/shop/ProductImageGallery.jsx';
import ProductCard from '../components/shop/ProductCard.jsx';
import AddToBasketButton from '../components/shop/AddToBasketButton.jsx';
import QuantityStepper from '../components/cart/QuantityStepper.jsx';

export default function ProductDetails() {
  const { slug } = useParams();
  const { product, loading } = useProduct(slug);
  const related = useRelated(product);
  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [slug]);

  if (loading) return <div className="min-h-[80svh] bg-cream" aria-busy="true" />;
  if (!product) {
    return (
      <div className="min-h-[70svh] bg-cream px-6 pt-40 text-center">
        <h1 className="font-display text-6xl text-choc">Honey not found.</h1>
        <Link to="/shop" className="btn btn-dark mt-8">Back to the collection</Link>
      </div>
    );
  }
  const inStock = product.availability === 'in_stock';

  return (
    <div className="bg-cream pb-24 pt-28 md:pt-36">
      <div className="mx-auto max-w-[1300px] px-6 md:px-10">
        <nav aria-label="Breadcrumb" className="label mb-8 text-brown/65">
          <Link to="/shop" className="hover:text-choc">Shop</Link> <span aria-hidden="true">/</span> <span className="text-choc">{product.name}</span>
        </nav>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <ProductImageGallery key={product.id} product={product} />

          <div className="md:pt-6">
            <p className="label flex items-center gap-2.5 text-brown/70">
              <span className="h-2 w-2 rounded-full" style={{ background: product.accentColor }} aria-hidden="true" />
              {product.category}
            </p>
            <h1 className="mt-4 font-display text-6xl leading-[0.92] text-choc md:text-8xl">{product.name}</h1>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-4">
              <span className="font-display text-5xl text-choc">{formatPrice(product.price)}</span>
              {product.originalPrice && <s className="text-lg text-brown/50">{formatPrice(product.originalPrice)}</s>}
              <span className="text-sm text-brown/70">{product.weight}</span>
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-brown/85">{product.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Flavour notes">
              {product.flavourNotes.map((n) => <li key={n} className="border border-choc/25 px-3 py-1.5 text-sm text-choc">{n}</li>)}
            </ul>

            <dl className="mt-8 grid max-w-sm grid-cols-2 gap-y-2 border-y border-choc/15 py-5 text-sm">
              <dt className="text-brown/65">Weight</dt><dd className="text-choc">{product.weight}</dd>
              <dt className="text-brown/65">Availability</dt><dd className="text-choc">{inStock ? 'In stock' : 'Currently unavailable'}</dd>
            </dl>

            <div className="mt-8 flex max-w-md flex-wrap items-center gap-4">
              {inStock && <QuantityStepper value={qty} onChange={setQty} />}
              <div className="min-w-[12rem] flex-1"><AddToBasketButton product={product} qty={qty} variant="solid" /></div>
            </div>
            {product.sample && <p className="mt-6 text-xs text-brown/55">Price, weight and description are placeholder sample content.</p>}
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-28" aria-labelledby="related">
            <h2 id="related" className="font-display text-5xl text-choc md:text-6xl">You may also like</h2>
            <ul className="mt-10 grid gap-x-6 gap-y-10 min-[520px]:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
