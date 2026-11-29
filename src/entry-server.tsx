import { renderToString } from 'react-dom/server'
import App from './App'
export { allRoutes, getMetadata, projectPath, homePath, alternatePath } from './routes'
export { catalogue } from './data/catalogue'
export { architecture } from './data/architecture'
export const projectVisuals = {risksim:{src:'/projects/risksim-dashboard.webp'},'01':{src:'/projects/pediappend-interface-symptomes.jpg'}}
export const render=(pathname:string)=>renderToString(<App pathname={pathname}/> )
