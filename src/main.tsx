import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'

const root = createRoot(document.getElementById('root')!)

// Render straight away so the browser can restore the scroll position on reload.
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
})
