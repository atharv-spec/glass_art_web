import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'      // ← MUST be FIRST
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)