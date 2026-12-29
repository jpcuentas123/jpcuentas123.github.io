import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { I18nextProvider } from 'react-i18next'
import './index.css'
import './i18n'

createRoot(document.getElementById('root')).render(
  <I18nextProvider>
    <App />
  </I18nextProvider>
)
