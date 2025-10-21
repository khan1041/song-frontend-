
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { SongProvider } from './context/SongContext.jsx'
import { UserProvider } from './context/UserContext.jsx'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
    <SongProvider>
    <BrowserRouter> 

     <App />
     </BrowserRouter>
    </SongProvider>
    </UserProvider>
  </StrictMode>,
)
