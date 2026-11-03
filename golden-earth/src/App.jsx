import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';
import { HoneyDropProvider } from './components/shop/HoneyDropAnimation.jsx';
import Home from './pages/Home.jsx';

const Shop = lazy(() => import('./pages/Shop.jsx'));
const ProductDetails = lazy(() => import('./pages/ProductDetails.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Landing = lazy(() => import('./pages/Landing.jsx')); // pulls in Three.js only when visited

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    let tries = 0; // lazy routes / async data may not have rendered the target yet
    const t = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); clearInterval(t); } else if (++tries > 12) clearInterval(t);
    }, 100);
    return () => clearInterval(t);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const hasOwnNav = pathname === '/landing'; // the landing page ships its own floating nav

  return (
    <HoneyDropProvider>
      <ScrollManager />
      {!hasOwnNav && <Navbar />}
      <main>
        <Suspense fallback={<div className="min-h-screen bg-choc" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:slug" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      {!hasOwnNav && <Footer />}
      <CartDrawer />
    </HoneyDropProvider>
  );
}
