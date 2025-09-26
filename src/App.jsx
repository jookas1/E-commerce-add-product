import React from 'react'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Home/Layout/Layout'
import Home from './Component/Home/Home'
import ContextAddcards from './Context/ContextAddcards';

export default function App() {

   const route= createHashRouter([
      {path:"",element:<Layout/>,children:[
        {path:"",element:<Home/>},
        
      ]}
    ])

  return (
    <>
      <ContextAddcards>
        <RouterProvider router={route}/>
      </ContextAddcards>
    
    </>
  )
}
