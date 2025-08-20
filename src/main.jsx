import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './pages/Root'
import Home from './pages/Home'
import Detials from './components/Detials-project/Detials'
import { ProjectData } from './components/ProjectData/ProjectData'

const routes = createBrowserRouter([
    {
      path:"/" , 
      element :<Root/> ,
      children :[
        { 
          path:"" ,
        element : <Home/>  ,
        },
        {
          path : "project/:id" ,
          element : <Detials ProjectData={ProjectData}/> 
        }
      ]
    }
] ,{
  basename :"/Portfolioo"
})
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
