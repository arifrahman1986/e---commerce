import React, { useEffect, useState } from 'react'
import { countDownDateAndTime } from 'countdown-date-time';  
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
const Count = () => {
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
    <div className='flex gap-10'>
        <div>
            <h1>Flash Sales</h1>
        </div>
<div>
    <h2>Date</h2>
    <h2>{count.days}</h2>
</div>
<div>
    <h2>Hour</h2>
     <h2>{count.hours}</h2>
</div>

<div>
    <h2>Minute</h2>
     <h2>{count.minutes}</h2>
</div>

<div>
    <h2>Second</h2>
     <h2>{count.seconds}</h2>
</div>

</div>
    
    
    
    </>
  )
}

export default Count