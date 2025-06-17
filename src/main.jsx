import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import router from './routes/router.jsx'
import { ThemeProvider } from './context/ThemeProvider.jsx'
import { ToastContainer } from 'react-toastify'
import AuthProvider from './context/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
         <ThemeProvider>
         <RouterProvider router={router}>
      
     </RouterProvider>
      </ThemeProvider>
       <ToastContainer/>
    </AuthProvider>
  </StrictMode>,
)
