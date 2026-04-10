import React, { useState } from 'react'
import Exclusive from "../assets/Exclusive.png"
import { BrowserRouter,NavLink,Routes,Route,useLocation } from 'react-router'
import Home from './Home'
import About from './About'
import Contact from '../assets/Contact'
import Sign  from './Sign'
import { IoSearch } from "react-icons/io5";
import { FaHeart } from "react-icons/fa6";
import { PiShoppingCartLight } from "react-icons/pi";
import { FaBars } from "react-icons/fa";
import BreadCrumb from './BreadCrumb'


export const Navbar = () => {

  const [show, setShow] = useState(false);
const myBar = ()=>{

  setShow(!show)
}

  return (
  
    <div className='container mx-auto'>
    <BreadCrumb/>
      
    <div className=' flex md:flex  md:justify-between gap-5 mt-7'>
      <div className='flex flex-col'>
<img className="w-full md:w-1/2 lg:w-1/4 h-auto" src={Exclusive}/>
</div>

<BrowserRouter>

  
      <div  className=  {`${show ? "hidden":"block"} gap-5 flex  md:block md: space-x-4  flex-col md:flex-row md:gap-5`}>
        <NavLink to="/" >Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/sign">Sign Up</NavLink>
        
</div>





<Routes> <Route path="/" element={<Home/> }/>
<Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
<Route path="/sign" element={<Sign Up/>}/>

</Routes>




</BrowserRouter>

<div className='flex md:flex gap-5 md:items-center md:justify-center'>
  <div>
<input type ="text" placeholder='What are you looking for?'/>
</div>

  <div>
<IoSearch/>
</div>


</div>

<div className='flex md:flex gap-5 md:items-center md:justify-center'>
  <div>
<FaHeart />
</div>
<div>
<PiShoppingCartLight />
</div>
<div>
<div onClick={myBar} className= ' text-3xl md:hidden'>
   <FaBars />
</div>
</div>
</div>


 
    </div>
   
    </div>
    
  )
}
export default Navbar