import { create } from 'zustand'
import { persist } from 'zustand/middleware'

function applyClass(dark) {
  const root = document.documentElement
  if (dark) root.classList.add('dark')
  else root.classList.remove('dark')
}

export const useThemeStore = create(
  persist(
    (set, get) => ({
      dark: false,
      toggle: () => {
        const next = !get().dark
        applyClass(next)
        set({ dark: next })
      },
      setDark: (dark) => {
        applyClass(dark)
        set({ dark })
      },
    }),
    {
      name: 'nexatech-theme',
      partialize: (s) => ({ dark: s.dark }),
    }
  )
)
