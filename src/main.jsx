import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { trackPageNavigation } from './googleAds'
import './index.css'

trackPageNavigation()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
