import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './Router/Router.jsx'
import 'aos/dist/aos.css'; 
import Aos from 'aos'


Aos.init();

createRoot(document.getElementById('root')).render(
  
  <div className="max-w-6xl mx-auto">
    <StrictMode>
<RouterProvider router={router}></RouterProvider>
  </StrictMode>
  
  </div>

)
