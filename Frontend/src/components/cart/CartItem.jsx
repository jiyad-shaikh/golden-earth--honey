import { memo } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/currency.js';
import ProductVisual from '../shop/ProductVisual.jsx';
import QuantityStepper from './QuantityStepper.jsx';

function CartItem({ item, onNavigate, large = false }) {
  const { setQty, remove } = useCart();
  const { product, qty, available, lineTotal } = item;
  return (
    <li className={`grid gap-4 border-b border-choc/10 py-5 ${large ? 'grid-cols-[6rem_1fr]' : 'grid-cols-[4.5rem_1fr]'}`}>
      <Link to={`/product/${product.slug}`} onClick={onNavigate} className="block overflow-hidden bg-cream" style={{ aspectRatio: '1 / 1' }}>
        <ProductVisual product={product} compact className="p-1.5" />
      </Link>
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link to={`/product/${product.slug}`} onClick={onNavigate} className="font-display text-2xl leading-tight text-choc hover:text-amber">
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-brown/65">{product.weight} · {formatPrice(product.price)}</p>
          </div>
          <button onClick={() => remove(product.id)} aria-label={`Remove ${product.name}`} className="p-1 text-brown/60 transition-colors hover:text-choc">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>
        {available ? (
          <div className="mt-3 flex items-center justify-between gap-3">
            <QuantityStepper value={qty} onChange={(n) => setQty(product.id, n)} label={`Quantity of ${product.name}`} />
            <p className="text-sm font-medium text-choc">{formatPrice(lineTotal)}</p>
          </div>
        ) : (
          <p className="mt-3 text-sm text-amber" role="status">Currently unavailable — not included in your total.</p>
        )}
      </div>
    </li>
  );
}

export default memo(CartItem);
