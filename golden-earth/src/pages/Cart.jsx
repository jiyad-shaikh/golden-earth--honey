import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import CartItem from '../components/cart/CartItem.jsx';
import { formatPrice } from '../utils/currency.js';

export default function Cart() {
  const { items, count, subtotal, clear } = useCart();
  const [notice, setNotice] = useState(false);

  return (
    <div className="min-h-[70svh] bg-cream px-6 pb-24 pt-32 md:px-10 md:pt-40">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-6xl text-choc md:text-8xl">Your <span className="italic text-amber">Basket</span></h1>
        {items.length === 0 ? (
          <div className="mt-12">
            <p className="text-lg text-brown/80">Nothing here yet.</p>
            <Link to="/shop" className="btn btn-dark mt-6">Explore the collection</Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_20rem]">
            <ul className="border-t border-choc/10">
              {items.map((it) => <CartItem key={it.id} item={it} large />)}
            </ul>
            <aside className="h-fit border border-choc/15 bg-ivory p-6">
              <p className="flex items-baseline justify-between">
                <span className="label text-brown/70">Subtotal · {count} {count === 1 ? 'item' : 'items'}</span>
              </p>
              <p className="mt-2 font-display text-5xl text-choc">{formatPrice(subtotal)}</p>
              <p className="mt-2 text-xs text-brown/60">Shipping and taxes are calculated at checkout.</p>
              <button onClick={() => setNotice(true)} className="btn btn-dark mt-6 w-full">Checkout</button>
              {notice && (
                <p role="status" className="mt-4 border-l-2 border-amber pl-3 text-sm text-brown/85">
                  Checkout isn’t connected yet — payments arrive with the backend. Your basket is saved on this device.
                </p>
              )}
              <div className="mt-4 flex justify-between text-sm">
                <Link to="/shop" className="underline underline-offset-4 hover:text-amber">Continue shopping</Link>
                <button onClick={clear} className="underline underline-offset-4 hover:text-amber">Clear basket</button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
