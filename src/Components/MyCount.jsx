
import React, { useEffect, useState } from 'react'
import { countDownDateAndTime } from 'countdown-date-time';  
const MyCount = () => {
     const conduct_date = '2026-03-25 16:54:00';
        const [count,setCount] = useState({});
        useEffect(()=>{
    
            
             setInterval(()=>{
    const countDown = countDownDateAndTime(conduct_date);
    setCount(countDown)
            },1000)
        },[])
  return (
    <>
    
    
    
     <div className='relative md:flex gap-10 md:relative'>
       
<div className='absolute -top-20 md:absolute md:-top-60 left-15 flex gap-3'>
<div className='md: w-17 h-17 rounded-full bg-red-500  flex flex-col justify-center items-center'>
    
     <h2 className='text-3xl'>{count.hours}</h2>
     <h2>Hour</h2>
</div>
<div className='md: w-17 h-17 rounded-full bg-red-500 text-center flex flex-col justify-center items-center'>
    
    <h2  className='text-3xl'>{count.days}</h2>
    <h2>Days</h2>
</div>

<div className='md: w-17 h-17 rounded-full bg-red-500 text-center flex flex-col justify-center items-center'>
    
     <h2  className='text-3xl'>{count.minutes}</h2>
     <h2>Minute</h2>
</div>

<div className='md: w-17 h-17 rounded-full bg-red-500 text-center flex flex-col justify-center items-center'>
   
     <h2  className='text-3xl'>{count.seconds}</h2>
      <h2>Second</h2>
</div>
</div>

</div>
    
    
    
    
    
    
    </>
  )
}

export default MyCount