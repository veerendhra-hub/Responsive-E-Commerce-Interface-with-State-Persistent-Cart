import { FunnelIcon } from '@heroicons/react/24/outline'
import { PRICE_RANGES } from '../utils/format'

const CATEGORIES = [
  { id: 'all', label: 'All categories' },
  { id: 'phones', label: 'Phones' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'audio', label: 'Audio' },
  { id: 'tablets', label: 'Tablets' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'drones', label: 'Drones' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'monitors', label: 'Monitors' },
]

export function SearchAndFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
}) {
  return (
    <div className="glass flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:flex-wrap sm:items-end">
      <div className="min-w-0 flex-1">
        <label htmlFor="catalog-search" className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
          Search
        </label>
        <input
          id="catalog-search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name…"
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
        />
      </div>
      <div className="sm:w-44">
        <label htmlFor="catalog-category" className="mb-1 flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <FunnelIcon className="h-3.5 w-3.5" aria-hidden />
          Category
        </label>
        <select
          id="catalog-category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:w-48">
        <label htmlFor="catalog-price" className="mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
          Price
        </label>
        <select
          id="catalog-price"
          value={priceRange}
          onChange={(e) => onPriceRangeChange(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white"
        >
          {PRICE_RANGES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
