import { Search, X } from 'lucide-react';

export default function ProductSearch({ value, onChange }) {
  return (
    <div className="relative min-w-0 flex-1">
      <label htmlFor="shop-search" className="sr-only">Search honey</label>
      <Search size={18} strokeWidth={1.5} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-brown/60" aria-hidden="true" />
      <input
        id="shop-search" type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search honey, notes, tags…"
        className="h-12 w-full border-b border-choc/30 bg-transparent pl-8 pr-8 text-choc placeholder:text-brown/50 focus:border-choc focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button onClick={() => onChange('')} aria-label="Clear search" className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-brown/60 hover:text-choc">
          <X size={16} />
        </button>
      )}
    </div>
  );
}
