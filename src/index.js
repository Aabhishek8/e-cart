import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.js'
import './index.css'
import AppState from './context/AppState.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <AppState>
    <App />
  </AppState>,
)