import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/currency.js';
import AddToBasketButton from './AddToBasketButton.jsx';
import ProductVisual from './ProductVisual.jsx';

/**
 * Desktop hover: a barely-there image lift (scale 1.02), golden light sweep, name/price lift,
 * stronger Add button, border + shadow shift. All hover effects are gated to hover-capable
 * devices (tailwind `hoverOnlyWhenSupported`); on touch everything essential is always visible.
 */
function ProductCard({ product }) {
  const hasPhoto = (product.photos?.length ?? 0) > 0 || product.images.length > 0;
  const isFullBleed = (product.photos?.length ?? 0) > 0; // jar photos fill the frame; cut-outs get padding + shadow
  const soldOut = product.availability !== 'in_stock';
  const href = `/product/${product.slug}`;

  return (
    <article
      id={product.id}
      className="group relative flex h-full scroll-mt-28 flex-col border border-choc/10 bg-ivory transition-[border-color,box-shadow] duration-500 hover:border-champagne hover:shadow-[0_26px_50px_-28px_rgba(56,35,22,.6)]"
    >
      <Link
        to={href}
        aria-label={`View ${product.name}`}
        className="relative block aspect-[4/5] overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${product.accentColor}26 0%, #F7F0E4 72%)` }}
      >
        <div className={`absolute inset-0 transition duration-700 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02] ${hasPhoto && !isFullBleed ? 'p-7' : ''}`}>
          <ProductVisual product={product} className={hasPhoto && !isFullBleed ? 'drop-shadow-[0_18px_20px_rgba(56,35,22,.35)]' : ''} />
        </div>
        <span className="sweep" aria-hidden="true" />
        <span className="label absolute left-4 top-4 flex items-center gap-2 text-brown/70">
          <span className="h-2 w-2 rounded-full" style={{ background: product.accentColor }} aria-hidden="true" />
          {product.flavourNotes[0]}
        </span>
        {soldOut && <span className="label absolute right-4 top-4 bg-choc px-2.5 py-1 text-champagne">Sold out</span>}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <h3 className="font-display text-3xl leading-none text-choc">
            <Link to={href} className="hover:text-amber">{product.name}</Link>
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-brown/75">{product.description}</p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3 text-sm text-brown/70">
            <span>{product.weight}</span>
            <span className="font-display text-2xl text-choc">{formatPrice(product.price)}</span>
            {product.originalPrice && <s className="text-brown/50">{formatPrice(product.originalPrice)}</s>}
          </p>
        </div>
        <div className="mt-5 pt-1 md:mt-auto"><AddToBasketButton product={product} /></div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
