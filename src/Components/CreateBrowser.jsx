import React from 'react'
import Facebook from './Facebook'
import Whatsapp from './Whatsapp'


import { createBrowserRouter,NavLink,Routes, createRoutesFromElements, RouterProvider,Route,Router, BrowserRouter } from 'react-router'

const CreateBrowser = () => {
    const myRouter = createBrowserRouter(createRoutesFromElements(


 <Route>
        
        <Route path="/facebook" element={<Facebook />} /> 
        <Route path="/whatsapp" element={<Whatsapp />} />
      </Route>



    ))


    
  return (
    <>
     
     
        <BrowserRouter>
        
        <NavLink to={"/facebook"}>Facebook</NavLink> 
        <NavLink to={"/whatsapp"}>Whatsapp</NavLink>

      </BrowserRouter>
    
      <RouterProvider router={myRouter}/>
      
    </>
  
  )
}

export default CreateBrowser