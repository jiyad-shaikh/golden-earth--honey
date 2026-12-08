import { reviews } from '../../data/reviews.js';

export default function Testimonials() {
  const [lead, ...rest] = reviews;
  return (
    <section className="bg-ivory px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <p className="label mb-6 text-amber">Customer reviews</p>
        {lead ? (
          <div className="grid gap-14 md:grid-cols-12">
            <blockquote className="md:col-span-7">
              <p className="font-display text-4xl italic leading-tight text-choc md:text-6xl">“{lead.quote}”</p>
              <footer className="label mt-8 text-brown/70">{lead.name} · {lead.location} · {lead.product}</footer>
            </blockquote>
            <div className="space-y-10 md:col-span-4 md:col-start-9">
              {rest.map((r) => (
                <blockquote key={r.id} className="border-t border-choc/15 pt-6">
                  <p className="text-lg leading-relaxed text-brown">“{r.quote}”</p>
                  <footer className="label mt-4 text-brown/60">{r.name} · {r.product}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        ) : (
          <p className="max-w-3xl font-display text-4xl italic leading-tight text-choc/80 md:text-6xl">
            Verified customer reviews will appear here.
          </p>
        )}
      </div>
    </section>
  );
}
