import { useQuery } from '@tanstack/react-query'
import productsData from '../data/products.json'

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

export async function fetchProducts() {
  await delay(400)
  return productsData
}

export async function fetchProductById(id) {
  await delay(250)
  const p = productsData.find((x) => x.id === String(id))
  if (!p) throw new Error('Product not found')
  return p
}

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
    staleTime: 1000 * 60 * 30,
  })
}

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id),
    enabled: Boolean(id),
  })
}
