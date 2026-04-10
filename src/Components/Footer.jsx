import React from 'react'
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FiTwitter } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
    <>
    <div className='container mx-auto'>
   <div className='md:flex justify-between mt-12 bg-black text-white leading-12'>
    
    <div className='ml-2'>
<h2 className='bg-amber-300'>Exclusive</h2>
<h3>Subscribe</h3>
<h5>Get 10% off your first order</h5>
<input placeholder='enter your email'/>
    </div>
     <div  className='ml-2'>
<h2 className='bg-amber-300'>Support</h2>
<h3>Bijoy Soroni<br/> Dhaka, Bangladesh</h3>
<h5>Exclusive@gmail.com</h5>
<p>0997634556</p>
    </div>
    
     <div  className='ml-2'>
<h2 className='bg-amber-300'>Account</h2>
<h3>My Account</h3>
<h5>Login/Register</h5>
<p>Cart</p>
<p>Wishlist</p>
<p>shop</p>
    </div>
    
     <div  className='ml-2'>
<h2 className='bg-amber-300'>Download App</h2>
<h3>Save $3 with app New User only</h3>
<img src='googleplay.png'/>
<div className='flex gap-5'>
<FaFacebookSquare />

<FaInstagram />
<FaLinkedin />
<FiTwitter />
</div>
    </div> 
    
    
    
    
    
    </div> 
    
    </div>
    
    
    </>
  )
}

export default Footer