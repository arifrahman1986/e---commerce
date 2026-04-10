import React, { useState } from 'react'

export const Header = () => {

  const [myLanguage, setMyLanguage] = useState();

  const handelChange = (e)=>{

setMyLanguage(e.target.value)
  }
  return (
    <>
    <div>
  <div className='md:flex md:justify-around text-white bg-black p-5'>
  <div>  
<p className=''>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
</div>
<div>
<p className=''><a href='#'>ShopNow</a></p>

</div>
 <div>
<select className='md:ml-auto md:mr-30' value={myLanguage} onChange={handelChange}>
  <option>Jananese</option>
  <option>English</option> 
  <option>Chinese</option>
</select>
</div>
</div>
</div>
    

   
    </>
  )
}
export default Header