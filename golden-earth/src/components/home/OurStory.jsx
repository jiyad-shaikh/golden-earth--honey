import { flavours } from '../../data/flavours.js';

const jamun = flavours.find((f) => f.id === 'jamun');
const shilajit = flavours.find((f) => f.id === 'shilajit');

export default function OurStory() {
  return (
    <section id="story" className="scroll-mt-20 bg-sand px-6 py-24 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-[1500px] items-center gap-16 md:grid-cols-12">
        {/* Asymmetrical image composition (swap for lifestyle photography when available) */}
        <div className="relative h-[70svh] md:col-span-6 md:h-[88svh]">
          <div className="absolute inset-0 md:right-12" style={{ background: 'linear-gradient(160deg,#A96825,#493020)' }} />
          <img src={jamun.image.lg} width={jamun.image.w} height={jamun.image.h} alt="Jamun Honey jar" loading="lazy"
            className="absolute bottom-[8%] left-[6%] h-[68%] w-auto drop-shadow-[0_30px_35px_rgba(20,8,0,.5)]" />
          <img src={shilajit.image.lg} width={shilajit.image.w} height={shilajit.image.h} alt="Shilajit Honey jar" loading="lazy"
            className="absolute bottom-[-4%] right-[2%] h-[50%] w-auto drop-shadow-[0_30px_35px_rgba(20,8,0,.5)] md:right-[0%]" />
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="label mb-6 text-amber">Our story</p>
          <h2 className="font-display text-5xl leading-[0.95] text-choc md:text-7xl">
            Honey, left as <span className="italic">nature made it.</span>
          </h2>
          {/* TODO: replace with the real brand story, sourcing regions and production details */}
          <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-brown/85">
            <p>Golden Earth begins with a simple belief: the best honey needs the least interference. Raw, unfiltered and single origin, each variety is bottled to keep its colour, texture and character.</p>
            <p>From the dark, floral depth of jamun to Himalayan shilajit and wild Pahadi honey from the mountains, every jar is a distinct taste of place — presented as beautifully as it deserves.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
