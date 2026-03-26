
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app/App.tsx'
import { StoreProvider } from './app/store/StoreProvider.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  
    <BrowserRouter>
        <StoreProvider>
            <App />
        </StoreProvider>
    </BrowserRouter>


  

)
