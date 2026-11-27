import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import CartIcon from '../cart/CartIcon.jsx';

const links = [
  { label: 'Home', to: '/home' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', href: '/#story' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onDarkHero = pathname === '/shop'; // the shop hero is dark chocolate

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const tone = solid || open ? 'bg-choc/95 text-champagne backdrop-blur-sm' : `bg-transparent ${onDarkHero ? 'text-champagne' : 'text-choc'}`;
  const item =
    'label relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${tone}`}>
      <nav className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:h-20 md:px-10" aria-label="Primary">
        <Link to="/home" className="font-display text-2xl font-semibold tracking-wide md:text-3xl">
          Golden <span className="italic font-normal">Earth</span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.label}>
              {l.to ? <Link to={l.to} className={item}>{l.label}</Link> : <a href={l.href} className={item}>{l.label}</a>}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <button aria-label="Search" className="p-1.5 transition-opacity hover:opacity-70"><Search size={20} strokeWidth={1.5} /></button>
          <CartIcon className="p-1.5 transition-opacity hover:opacity-70" />
          <button className="p-1.5 md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 px-5 pb-6 md:hidden">
          {links.map((l) => (
            <li key={l.label} className="border-t border-champagne/20">
              {l.to ? (
                <Link to={l.to} className="font-display block py-3 text-3xl">{l.label}</Link>
              ) : (
                <a href={l.href} onClick={() => setOpen(false)} className="font-display block py-3 text-3xl">{l.label}</a>
              )}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
