import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './routes/Router'
import AuthProvider from './context/AuthContext.jsx/AuthProvider'
// import { AuthContext } from './context/AuthContext.jsx/AuthContext'
// import { createContext } from 'react'
// import App from './App.jsx'
console.log("GreenNest\n");
console.log("Assignment: 9, Batch: 12\n");
console.log("By Md Parvej Husen Talukder\n");

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
