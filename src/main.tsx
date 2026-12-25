import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const blur = document.createElement('style')
blur.textContent = `
.topbar{backdrop-filter:blur(18px) saturate(1.2)}
.dock{backdrop-filter:blur(22px) saturate(1.6)}
.veil{backdrop-filter:blur(16px) saturate(1.3)}
`
document.head.appendChild(blur)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
