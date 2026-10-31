import { Link } from 'react-router-dom';
import { flavours } from '../../data/flavours.js';

const [jamun, shilajit, saffron] = ['jamun', 'shilajit', 'saffron'].map((id) => flavours.find((f) => f.id === id));
const delay = (s) => ({ animationDelay: `${s}s` });

export default function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 md:pt-0"
      style={{ background: 'radial-gradient(ellipse at 72% 42%, #D9B574 0%, #B98236 36%, #A96825 72%, #6f3f12 100%)' }}
    >
      {/* Slow breathing light behind the bottles (opacity/transform only) */}
      <div aria-hidden="true" className="glow absolute right-[-10%] top-[8%] -z-10 h-[75vmin] w-[75vmin] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,249,239,.55) 0%, transparent 62%)' }} />
      <div aria-hidden="true" className="absolute right-[6%] top-1/2 -z-10 hidden h-[88vmin] w-[88vmin] -translate-y-1/2 rounded-full border border-choc/15 md:block" />

      <div className="mx-auto grid w-full max-w-[1500px] items-center gap-4 px-5 pb-10 md:grid-cols-12 md:px-10 md:pb-0">
        <div className="relative z-20 md:col-span-7">
          <p className="label rise mb-6 text-choc/80" style={delay(0.1)}>Raw · Unfiltered · Single origin</p>
          <h1 className="rise font-display text-[clamp(3.4rem,9.2vw,9.5rem)] font-medium leading-[0.88] tracking-tight text-choc" style={delay(0.2)}>
            Nature’s Finest.
            <span className="block italic text-brown md:ml-[0.6em]">A Golden Experience.</span>
          </h1>
          <p className="rise mt-7 max-w-md text-base leading-relaxed text-choc/85 md:text-lg" style={delay(0.45)}>
            Discover the richness of nature, bottled with care.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={delay(0.6)}>
            <Link to="/shop" className="btn btn-dark">Explore Our Honey</Link>
            <a href="#story" className="btn btn-line text-choc">Discover Our Story</a>
          </div>
        </div>

        {/* Bottle trio: saffron in front, jamun + shilajit flanking */}
        <div className="rise relative h-[52svh] md:col-span-5 md:-ml-24 md:h-[80svh]" style={delay(0.35)}>
          <img src={jamun.image.sm} width={jamun.image.w} height={jamun.image.h} alt={jamun.name}
            className="absolute bottom-[6%] left-[-4%] h-[58%] w-auto -rotate-6 drop-shadow-[0_25px_30px_rgba(40,15,0,.45)]" />
          <img src={shilajit.image.sm} width={shilajit.image.w} height={shilajit.image.h} alt={shilajit.name}
            className="absolute bottom-[8%] right-[-6%] h-[62%] w-auto rotate-6 drop-shadow-[0_25px_30px_rgba(40,15,0,.45)]" />
          <img src={saffron.image.lg} width={saffron.image.w} height={saffron.image.h} alt={saffron.name}
            fetchpriority="high"
            className="absolute bottom-0 left-1/2 z-10 h-[94%] w-auto -translate-x-1/2 drop-shadow-[0_35px_40px_rgba(40,15,0,.5)]" />
        </div>
      </div>
    </section>
  );
}
