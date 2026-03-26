import { create } from 'zustand'

export const useUIStore = create((set) => ({
  cartOpen: false,
  checkoutOpen: false,
  setCartOpen: (open) => set({ cartOpen: open }),
  setCheckoutOpen: (open) => set({ checkoutOpen: open }),
}))
