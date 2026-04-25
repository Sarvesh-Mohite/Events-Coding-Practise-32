import React from 'react'
import ReactDOM from 'react-dom/client' // Notice the '/client' addition
import App from './App.jsx'             // Use the .jsx extension
import './index.css'                    // If you have a global CSS file

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)