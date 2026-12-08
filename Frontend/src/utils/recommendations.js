import { formatPrice } from './currency.js';

export const QUIZ = [
  {
    id: 'profile', question: 'Which flavour profile interests you?',
    options: [
      { id: 'mild', label: 'Mild and delicate', phrase: 'a mild, delicate honey' },
      { id: 'rich', label: 'Rich and distinctive', phrase: 'a rich, distinctive honey' },
      { id: 'floral', label: 'Aromatic and floral', phrase: 'an aromatic, floral honey' },
      { id: 'earthy', label: 'Earthy and bold', phrase: 'an earthy, bold honey' },
    ],
  },
  {
    id: 'purpose', question: 'What matters most to you?',
    options: [
      { id: 'everyday', label: 'Everyday use', phrase: 'everyday use' },
      { id: 'exploration', label: 'Taste exploration', phrase: 'exploring new tastes' },
      { id: 'gifting', label: 'Gifting', phrase: 'gifting' },
      { id: 'unique', label: 'Trying something different', phrase: 'trying something different' },
    ],
  },
  {
    id: 'budget', question: 'What is your approximate budget?',
    options: [
      { id: 'low', label: `Up to ${formatPrice(800)}`, max: 800 },
      { id: 'mid', label: `${formatPrice(800)} – ${formatPrice(1300)}`, min: 800, max: 1300 },
      { id: 'high', label: `${formatPrice(1300)} and above`, min: 1300 },
      { id: 'any', label: 'No fixed budget' },
    ],
  },
];

const inBudget = (price, o) => !o || (price >= (o.min ?? 0) && price <= (o.max ?? Infinity));

/**
 * Scores in-stock products against quiz answers ({profile, purpose, budget} option ids).
 * Returns up to `count` results: { product, score, reasons[] }.
 */
export function recommend(products, answers, count = 3) {
  const opt = (qid) => QUIZ.find((q) => q.id === qid).options.find((o) => o.id === answers[qid]);
  const profile = opt('profile'), purpose = opt('purpose'), budget = opt('budget');

  const scored = products
    .filter((p) => p.availability === 'in_stock')
    .map((product) => {
      const reasons = [];
      let score = 0;
      if (profile && product.tags.includes(profile.id)) { score += 3; reasons.push(`You asked for ${profile.phrase}.`); }
      if (purpose && product.tags.includes(purpose.id)) { score += 2; reasons.push(`Suited to ${purpose.phrase}.`); }
      if (budget && budget.id !== 'any') {
        if (inBudget(product.price, budget)) { score += 1; reasons.push(`${formatPrice(product.price)} fits your budget.`); }
        else score -= 2;
      }
      return { product, score, reasons };
    })
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price);

  return scored.slice(0, count).map((r) => (r.reasons.length ? r : { ...r, reasons: ['A different direction worth tasting.'] }));
}
