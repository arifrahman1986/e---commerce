import React from 'react'

const NewArrival = ({myArrival}) => {

  return (
    <>
    
    <div className='container mx-auto'>
<div className='flex justify-center mr-35'>
   
<div className='flex mt-25 gap-4'>
        <div className='h-5 w-3 bg-red-500'></div>
        <div className='text-red-500'><h5>Featured</h5>
        </div>
    </div>
   </div>
    <h2 className='ml-23 md:mt-5 mb-5 md:ml-130 font-semibold text-3xl'>{myArrival}</h2>
    <div className='flex gap-7'>
    <div>
        <img src='playStation.png'/>
    </div>
    <div className='flex flex-col gap-7'>
     <div>
        <img src='womenCollection.png'/>
    </div>
    <div className='flex gap-7'>
     <div>
        <img src='speaker.png'/>
    </div>
     <div>
        <img src='perfume.png'/>
    </div>
</div>
</div>
</div>
    </div>
    
    
    
    
    </>
  )
}

export default NewArrival