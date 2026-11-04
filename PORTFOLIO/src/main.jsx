import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import ServicePage from './ServicePage.jsx'
import './styles.css'

const rootElement = document.getElementById('root')
const serviceSlug = rootElement.dataset.service

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {serviceSlug ? <ServicePage slug={serviceSlug} /> : <App />}
  </React.StrictMode>,
)