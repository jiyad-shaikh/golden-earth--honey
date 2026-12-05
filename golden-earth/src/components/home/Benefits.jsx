// Claims below come straight from the product labels. Add lab-test or
// certification claims ONLY after you hold the verified reports.
const items = [
  ['100% pure & natural', 'Honey in its natural state, with nothing added to the base.'],
  ['Raw & unfiltered', 'Left unfiltered, so the honey keeps its true colour and texture.'],
  ['Single origin', 'Each variety is sourced from one origin, never blended for sameness.'],
  ['Genuine infusions', 'Shilajit is infused into raw honey, and Pahadi honey comes straight from the Himalayas — nothing flavoured.'],
];

export default function Benefits() {
  return (
    <section className="bg-choc px-6 py-24 text-cream md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-14 md:grid-cols-12">
        <h2 className="font-display text-5xl leading-[0.95] text-champagne md:col-span-5 md:text-7xl">
          Why choose <span className="italic">Golden Earth</span>
        </h2>
        <ol className="md:col-span-6 md:col-start-7">
          {items.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-champagne/20 py-8 first:border-t-0 first:pt-0">
              <span className="font-display text-2xl italic text-amber">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-3xl text-ivory md:text-4xl">{title}</h3>
                <p className="mt-2 max-w-md text-cream/70">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
