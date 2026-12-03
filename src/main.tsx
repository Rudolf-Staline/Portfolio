import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './atelier.css'
import './clair.css'
const root=document.getElementById('root')!
const app=<StrictMode><App pathname={window.location.pathname}/></StrictMode>
if(root.querySelector('main'))hydrateRoot(root,app);else createRoot(root).render(app)
