import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './context/AuthContext.jsx'
import CustomerContextProvider from './context/CustomerContext.jsx'

createRoot(document.getElementById('root')).render(
 
  
  <AuthProvider>

  <StrictMode>
  <CustomerContextProvider>
    <App />
    </CustomerContextProvider>
  </StrictMode>
  
  </AuthProvider>
  
)
