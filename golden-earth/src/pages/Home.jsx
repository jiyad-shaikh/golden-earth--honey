import { useEffect } from 'react';
import Hero from '../components/home/Hero.jsx';
import BottleShowcase from '../components/home/BottleShowcase.jsx';
import Collection from '../components/home/Collection.jsx';
import OurStory from '../components/home/OurStory.jsx';
import Benefits from '../components/home/Benefits.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import { showcaseFlavours } from '../data/flavours.js';

export default function Home() {
  // Warm the cache for upcoming bottle images while the user is on the hero.
  useEffect(() => {
    const run = () => showcaseFlavours.forEach((f) => { new Image().src = f.image.lg; });
    const id = 'requestIdleCallback' in window ? window.requestIdleCallback(run) : setTimeout(run, 800);
    return () => ('cancelIdleCallback' in window ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  return (
    <>
      <Hero />
      <BottleShowcase />
      <Collection />
      <OurStory />
      <Benefits />
      <Testimonials />
    </>
  );
}
