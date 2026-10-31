import { useState } from 'react';
import { Link } from 'react-router-dom';
import { flavours } from '../../data/flavours.js';

export default function Footer() {
  const [done, setDone] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault(); // TODO: connect to your email provider
    setDone(true);
  };

  return (
    <footer id="contact" className="bg-choc text-champagne">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-5">
          <h2 className="font-display text-5xl leading-[0.95] md:text-7xl">
            Stay in the <span className="italic">golden hour.</span>
          </h2>
          {done ? (
            <p className="mt-8 text-cream/80">Thank you — you're on the list.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 flex max-w-md border-b border-champagne/50 focus-within:border-champagne">
              <label htmlFor="nl" className="sr-only">Email address</label>
              <input id="nl" type="email" required placeholder="Your email address"
                className="w-full bg-transparent py-3 text-cream placeholder:text-champagne/50 focus:outline-none" />
              <button className="label px-2 hover:text-ivory">Subscribe</button>
            </form>
          )}
        </div>

        <div className="md:col-span-3 md:col-start-7">
          <h3 className="label mb-5 text-champagne/60">Shop</h3>
          <ul className="space-y-2 text-cream/85">
            {flavours.map((f) => (
              <li key={f.id}><Link to={`/shop#${f.id}`} className="transition-colors hover:text-champagne">{f.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="label mb-5 text-champagne/60">Contact</h3>
          {/* TODO: replace with real details */}
          <ul className="space-y-2 text-cream/85">
            <li>hello@yourdomain.com</li>
            <li>+91 00000 00000</li>
          </ul>
          <h3 className="label mb-3 mt-9 text-champagne/60">Follow</h3>
          <ul className="flex gap-5 text-cream/85">
            {['Instagram', 'Facebook', 'YouTube'].map((s) => (
              <li key={s}><a href="#" className="transition-colors hover:text-champagne">{s}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-champagne/15 px-6 py-6 text-center text-xs text-champagne/50">
        © {new Date().getFullYear()} Golden Earth. All rights reserved.
      </div>
    </footer>
  );
}
