import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '../../config/shop.js';

export default function QuantityStepper({ value, onChange, label = 'Quantity', min = 1 }) {
  const btn = 'grid h-10 w-10 place-items-center text-choc transition-colors hover:bg-choc hover:text-champagne disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-choc';
  return (
    <div className="inline-flex items-center border border-choc/30" role="group" aria-label={label}>
      <button type="button" className={btn} aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus size={15} strokeWidth={1.75} />
      </button>
      <output className="w-10 text-center text-sm font-medium text-choc" aria-live="polite">{value}</output>
      <button type="button" className={btn} aria-label="Increase quantity" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <Plus size={15} strokeWidth={1.75} />
      </button>
    </div>
  );
}
