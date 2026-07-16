import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted variable fonts — no external CDN dependency (fast, private,
// renders identically everywhere). Fraunces = high-contrast display serif,
// Inter = clean body sans.
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import '@fontsource-variable/dancing-script'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
