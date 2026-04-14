import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import Router from './route/Route.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(

    <ThemeProvider>
    <contextuserProvider>
    <RouterProvider router={Router}>
        <App />
    </RouterProvider>
    </contextuserProvider>
    </ThemeProvider>
  
)
