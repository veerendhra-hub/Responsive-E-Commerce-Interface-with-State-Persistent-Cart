export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export const PRICE_RANGES = [
  { id: 'all', label: 'All prices', min: 0, max: Infinity },
  { id: 'under-500', label: 'Under $500', min: 0, max: 499.99 },
  { id: '500-1000', label: '$500 – $1,000', min: 500, max: 1000 },
  { id: 'over-1000', label: 'Over $1,000', min: 1000.01, max: Infinity },
]

export function matchesPriceRange(price, rangeId) {
  const r = PRICE_RANGES.find((x) => x.id === rangeId) || PRICE_RANGES[0]
  return price >= r.min && price <= r.max
}
