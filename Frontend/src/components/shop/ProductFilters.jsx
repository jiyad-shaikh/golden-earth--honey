import { PRICE_RANGES, SORT_OPTIONS } from '../../config/shop.js';

const selectCls = 'h-12 w-full appearance-none border-b border-choc/30 bg-transparent pr-6 text-sm text-choc focus:border-choc focus:outline-none';

function Field({ id, label, children }) {
  return (
    <div className="relative min-w-[9.5rem] flex-1">
      <label htmlFor={id} className="label absolute -top-1 left-0 text-[10px] text-brown/55">{label}</label>
      <div className="pt-3">{children}</div>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-1 text-xs text-brown/60">▾</span>
    </div>
  );
}

export default function ProductFilters({ sort, price, weight, weights, onSort, onPrice, onWeight, onReset, dirty }) {
  return (
    <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
      <Field id="f-sort" label="Sort by">
        <select id="f-sort" className={selectCls} value={sort} onChange={(e) => onSort(e.target.value)}>
          {SORT_OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </Field>
      <Field id="f-price" label="Price">
        <select id="f-price" className={selectCls} value={price} onChange={(e) => onPrice(e.target.value)}>
          {PRICE_RANGES.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </Field>
      <Field id="f-weight" label="Weight">
        <select id="f-weight" className={selectCls} value={weight} onChange={(e) => onWeight(e.target.value)}>
          <option value="any">Any weight</option>
          {weights.map((w) => <option key={w} value={w}>{w} g</option>)}
        </select>
      </Field>
      {dirty && <button onClick={onReset} className="label h-12 text-amber underline underline-offset-4 hover:text-choc">Reset</button>}
    </div>
  );
}
