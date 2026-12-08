import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useProducts } from '../../hooks/useProducts.js';
import { QUIZ, recommend } from '../../utils/recommendations.js';
import { formatPrice } from '../../utils/currency.js';
import AddToBasketButton from './AddToBasketButton.jsx';
import ProductVisual from './ProductVisual.jsx';

const fade = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 }, transition: { duration: 0.3 } };

export default function HoneyDiscoveryQuiz() {
  const { items } = useProducts({ limit: 50 });
  const [phase, setPhase] = useState('intro'); // intro | ask | result | skipped
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const results = useMemo(() => (phase === 'result' ? recommend(items, answers) : []), [phase, items, answers]);

  const restart = () => { setAnswers({}); setStep(0); setPhase('intro'); };
  const pick = (qid, oid) => {
    const next = { ...answers, [qid]: oid };
    setAnswers(next);
    if (step < QUIZ.length - 1) setStep(step + 1); else setPhase('result');
  };
  const q = QUIZ[step];

  return (
    <section id="quiz" className="relative scroll-mt-20 bg-choc px-6 py-24 text-cream md:px-10 md:py-32">
      <div className="relative z-[2] mx-auto max-w-[1100px]">
        <p className="label mb-5 text-champagne/80">Discovery</p>
        <h2 className="font-display text-5xl leading-[0.95] text-ivory md:text-8xl">Not Sure Where to Start?</h2>
        <p className="mt-5 max-w-md text-lg text-cream/75">Find a variety that matches your taste.</p>

        <div className="mt-12 min-h-[18rem] border-t border-champagne/20 pt-10" aria-live="polite">
          <AnimatePresence mode="wait">
            {phase === 'skipped' && (
              <motion.div key="skipped" {...fade} className="flex flex-wrap items-center gap-5">
                <p className="text-cream/75">No problem — the full collection is above.</p>
                <button onClick={restart} className="btn border border-champagne/50 text-champagne hover:bg-champagne hover:text-choc">Take the quiz</button>
              </motion.div>
            )}

            {phase === 'intro' && (
              <motion.div key="intro" {...fade} className="flex flex-wrap items-center gap-4">
                <button onClick={() => setPhase('ask')} className="btn btn-light">Start — 3 quick questions</button>
                <button onClick={() => setPhase('skipped')} className="label px-3 py-3 text-champagne/80 underline underline-offset-4 hover:text-champagne">Skip</button>
              </motion.div>
            )}

            {phase === 'ask' && (
              <motion.div key={`q${step}`} {...fade}>
                <p className="label mb-4 text-champagne/70">Question {step + 1} of {QUIZ.length}</p>
                <h3 className="font-display text-4xl text-ivory md:text-5xl">{q.question}</h3>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {q.options.map((o) => (
                    <button
                      key={o.id} onClick={() => pick(q.id, o.id)}
                      className={`border px-6 py-5 text-left text-lg transition-colors hover:border-champagne hover:bg-champagne/10 ${answers[q.id] === o.id ? 'border-champagne bg-champagne/10' : 'border-champagne/25'}`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex gap-6">
                  {step > 0 && <button onClick={() => setStep(step - 1)} className="label text-champagne/80 underline underline-offset-4 hover:text-champagne">Back</button>}
                  <button onClick={() => setPhase('skipped')} className="label text-champagne/80 underline underline-offset-4 hover:text-champagne">Skip quiz</button>
                </div>
              </motion.div>
            )}

            {phase === 'result' && (
              <motion.div key="result" {...fade}>
                <p className="label mb-6 text-champagne/70">Your matches</p>
                <ul className="grid gap-6 md:grid-cols-3">
                  {results.map(({ product, reasons }) => (
                    <li key={product.id} className="flex flex-col bg-ivory text-brown">
                      <Link to={`/product/${product.slug}`} className="block aspect-square overflow-hidden" style={{ background: `linear-gradient(160deg, ${product.accentColor}26, #F7F0E4 72%)` }} aria-label={`View ${product.name}`}>
                        <ProductVisual product={product} className="p-5" />
                      </Link>
                      <div className="flex flex-1 flex-col p-5">
                        <h4 className="font-display text-3xl text-choc">{product.name}</h4>
                        <p className="mt-1 text-sm text-brown/70">{product.weight} · {formatPrice(product.price)}</p>
                        <ul className="mt-4 space-y-1.5 text-sm">
                          {reasons.map((r) => (
                            <li key={r} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-amber" aria-hidden="true" />{r}</li>
                          ))}
                        </ul>
                        <div className="mt-5 grid gap-2 pt-1 md:mt-auto">
                          <Link to={`/product/${product.slug}`} className="btn btn-line px-3 py-3 text-choc">View Product</Link>
                          <AddToBasketButton product={product} variant="solid" />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <button onClick={restart} className="label mt-8 text-champagne underline underline-offset-4 hover:text-ivory">Restart quiz</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
