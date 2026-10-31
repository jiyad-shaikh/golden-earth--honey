import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';

const Shop = lazy(() => import('./pages/Shop.jsx'));
const Landing = lazy(() => import('./pages/Landing.jsx')); // pulls in Three.js only when visited

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const hasOwnNav = pathname === '/landing'; // the landing page ships its own floating nav

  return (
    <>
      <ScrollManager />
      {!hasOwnNav && <Navbar />}
      <main>
        <Suspense fallback={<div className="min-h-screen bg-choc" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      {!hasOwnNav && <Footer />}
    </>
  );
}