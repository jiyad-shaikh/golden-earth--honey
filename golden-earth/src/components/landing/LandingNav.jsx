import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext.jsx';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', href: '/#story' },
  { label: 'Contact', href: '/#contact' },
];

export default function LandingNav() {
  const [solid, setSolid] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const item =
    'label relative py-2 text-cream/90 transition-colors hover:text-champagne after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-champagne after:transition-transform after:duration-300 hover:after:scale-x-100';
  const icon = 'p-1.5 text-cream/90 transition-colors hover:text-champagne';

  return (
    <header
      className={`rise fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-300 ${
        solid ? 'bg-choc/75 backdrop-blur-md' : 'bg-transparent'
      }`}
      style={{ animationDelay: '0.3s' }}
    >
      <nav
        className={`mx-auto grid h-16 max-w-[1500px] grid-cols-[1fr_auto] items-center px-5 md:h-20 md:grid-cols-[1fr_auto_1fr] md:px-10 ${
          solid ? '' : 'border-b border-champagne/15'
        }`}
        aria-label="Primary"
      >
        <Link to="/landing" className="font-display text-2xl font-semibold tracking-wide text-champagne md:text-3xl">
          Golden <span className="font-normal italic">Earth</span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              {l.to ? <Link to={l.to} className={item}>{l.label}</Link> : <a href={l.href} className={item}>{l.label}</a>}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-1.5 md:gap-3">
          <button aria-label="Search" className={icon}><Search size={20} strokeWidth={1.5} /></button>
          <button aria-label="Account" className={icon}><User size={20} strokeWidth={1.5} /></button>
          <Link to="/shop" aria-label={`Shopping bag, ${count} items`} className={`relative ${icon}`}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-champagne px-1 text-[10px] font-semibold text-choc">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile links */}
      <ul className="flex justify-center gap-6 px-4 pb-3 md:hidden">
        {links.map((l) => (
          <li key={l.label}>
            {l.to ? <Link to={l.to} className="label text-cream/80">{l.label}</Link> : <a href={l.href} className="label text-cream/80">{l.label}</a>}
          </li>
        ))}
      </ul>
    </header>
  );
}