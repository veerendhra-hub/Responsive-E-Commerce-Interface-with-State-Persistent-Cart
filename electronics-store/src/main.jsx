import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { useThemeStore } from './store/themeStore'

useThemeStore.persist?.onFinishHydration?.(() => {
  const dark = useThemeStore.getState().dark
  if (dark) document.documentElement.classList.add('dark')
  else document.documentElement.classList.remove('dark')
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
