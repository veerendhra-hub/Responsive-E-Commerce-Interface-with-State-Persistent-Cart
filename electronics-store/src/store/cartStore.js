import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialState = {
  items: [],
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      ...initialState,
      addItem: (product, quantity = 1) => {
        const items = get().items
        const existing = items.find((i) => i.id === product.id)
        if (existing) {
          set({
            items: items.map((i) =>
              i.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
            ),
          })
        } else {
          set({
            items: [
              ...items,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity,
              },
            ],
          })
        }
      },
      setQuantity: (id, quantity) => {
        const q = Math.max(1, Math.min(99, Number(quantity) || 1))
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, quantity: q } : i)),
        })
      },
      increment: (id) => {
        set({
          items: get().items.map((i) =>
            i.id === id ? { ...i, quantity: Math.min(99, i.quantity + 1) } : i
          ),
        })
      },
      decrement: (id) => {
        set({
          items: get().items
            .map((i) =>
              i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i
            )
            .filter((i) => i.quantity > 0),
        })
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) })
      },
      clearCart: () => set({ items: [] }),
      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getCount: () => get().items.reduce((n, i) => n + i.quantity, 0),
    }),
    {
      name: 'nexatech-cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
)
