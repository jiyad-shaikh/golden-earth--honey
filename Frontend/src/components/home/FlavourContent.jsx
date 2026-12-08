import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function FlavourBlock({ flavour, index, total, ...rest }) {
  return (
    <div {...rest} className="col-start-1 row-start-1 text-center md:text-left">
      <p className="label mb-3 text-champagne md:mb-6">
        {String(index + 1).padStart(2, '0')} — {String(total).padStart(2, '0')} · {flavour.weight}
      </p>
      <h2 className="font-display text-[clamp(2.75rem,7.5vw,7rem)] font-medium leading-[0.92] text-ivory">
        {flavour.short}
        <span className="block italic text-champagne">Honey</span>
      </h2>
      <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-cream/80 md:mx-0 md:mt-7 md:text-base">
        {flavour.description}
      </p>
      <Link to={`/shop#${flavour.id}`} className="btn btn-light mt-5 md:mt-9">
        Explore flavour <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}

/** Stacked copy blocks (same grid cell) so the container height never shifts. */
function FlavourContent({ flavours }) {
  return (
    <div className="grid content-start items-center px-6 md:content-center md:pl-4 md:pr-12 lg:pr-20">
      {flavours.map((f, i) => (
        <FlavourBlock key={f.id} flavour={f} index={i} total={flavours.length} data-content />
      ))}
    </div>
  );
}

export default memo(FlavourContent);
