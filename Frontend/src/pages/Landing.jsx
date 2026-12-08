import LandingNav from '../components/landing/LandingNav.jsx';
import LandingHero from '../components/landing/LandingHero.jsx';

/** Cinematic 3D brand introduction. Lives at /landing — the existing homepage is untouched. */
export default function Landing() {
  return (
    <>
      <LandingNav />
      <LandingHero />
    </>
  );
}
