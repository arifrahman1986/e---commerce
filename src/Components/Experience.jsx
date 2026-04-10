import React from 'react'
import Count from './Count'
import MyCount from './MyCount'

const Experience = ({button1,button2}) => {

  return (
    <>
    <div className='container mx-auto mt-10'>
    <div className='relative md:relative'>

<img src='headPhone.png'/>
<h4 className='absolute top-1 text-[#00FF66] text-3xl md:text-[#00FF66] md:absolute md:top-15 left-15'>{button1}</h4>
<h2 className='absolute top-8 text-xl text-white md:text-white md:absolute md:top-25 left-15 md:text-5xl'>Enhance Your<br/> Music Experience</h2>
<MyCount/>
<button type='button' className='absolute top-2 left-80 w-20 h-8  md:text-white md:absolute md:top-100 md:left-15 bg-[#00FF66] md:w-35 md:h-15'>{button2}</button>
    </div>
    
    </div>
    
    
    
    </>
  )
}

export default Experience