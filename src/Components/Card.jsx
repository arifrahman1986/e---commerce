import React from 'react'
import myCar from "../assets/car.png"
import { IoIosStar } from "react-icons/io";
import { FaHeart } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";

const Card = ({myCar,title,discountPrice,price,review,percent}) => {
  return (
    <>
    <div className='group  w-67.5'>
<div className=" mt-5 overflow-hidden relative">
<img  src={myCar}/>
<div className='flex flex-col gap-3 absolute top-4 right-4'>
  <FaHeart/>
  <FaRegEye/>
</div>

<button className='bg-black text-white w-67.5 absolute -bottom-10 group-hover:bottom-0 duration-300 ease-linear'>Add to Cart</button>
<div className='bg-red-500 w-12 text-center absolute top-4 left-4'>
  <h3>-{percent}%</h3>
</div>
</div>


<h2>{title}</h2>
<div className='flex gap-4'>

<h3>${price}</h3>
<h3 className='line-through'>${discountPrice}</h3>
</div>
<div className='flex items-center text-amber-300 gap-1'>
<IoIosStar />
<IoIosStar />
<IoIosStar />
<IoIosStar />
<IoIosStar />
<h3>({review})</h3>
</div>
    </div>

    </>
  )
}

export default Card