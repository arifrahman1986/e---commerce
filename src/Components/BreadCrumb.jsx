import React from 'react'
import { BrowserRouter, useLocation } from 'react-router'

const BreadCrumb = () => {
  //  const {pathname}= useLocation();
  

  return(
    <>
 
 <span>Home</span>
 <span>{location.pathname}</span>
 
     
    
    </>
  )
}

export default BreadCrumb