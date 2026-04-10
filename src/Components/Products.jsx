 import React, { useEffect, useState } from 'react'
 import { IoIosStar } from "react-icons/io";
 import { FaHeart } from "react-icons/fa6";
 import { FaRegEye } from "react-icons/fa";
 import axios from "axios";

//  import { useSelector } from 'react-redux';
//  import { useDispatch } from 'react-redux';
// //  import { productReducer, ProductSlice } from './ProductSlice';

 import { Rate } from 'antd';
 import Paginate from './Paginate';
 import Items from './Items';

 const Products = ({myView,discountPrice,reviews,rating}) => {
    const [products, setProducts] = useState([])
   
//  const dispatch = useDispatch()
    
 useEffect(()=>{
 axios.get('https://dummyjson.com/products')
.then((res)=>{

 setProducts(res.data.products)
  dispatch(productReducer(res.data.products))
 })
 .catch((err)=>{})


 },[])


// .then(console.log);
  return (
    <>
    
     <div className='container mx-auto'>
         <div className=''>

            <Paginate data={products}/>
         </div>
 <div className='flex mt-25 gap-4 items-center'>
         <div className='h-5 w-3 bg-red-500'></div>
         <div className='text-red-500'><h5>This Month</h5>
        </div>
     </div>
    <div className='flex'>
 <div className='basis-.5/4'>
   <h2 className='mb-12'>Best Selling Products</h2>
 </div>

<div className='flex justify-center basis-3/4'>

    <button className='mb-12 h-12 w-35 bg-red-500' type='button'>{myView}</button>
 </div>

    </div>
    {/* image */}


   <div className='md:flex flex-wrap'> 
      {/* <Items/> */}
{/* //     {/* <Paginate itemsPerPage={4} Products={products}/> */}
         {/* {products.map((item)=>{
  return <div>
         <div className='rounded-full bg-gray-300 w-40 h-40 key={item.id}'><img src= {item.thumbnail}/></div>
         <h2>{item.title}</h2>
         <h3>{item.reviews.length}</h3>
         <h3>Price=${item.price}</h3>         <h3>{ <Rate allowHalf defaultValue={item.rating}/>}</h3>
         <h3>Discountprice=${Math.round(item.price-item.discountPercentage*item.price/100)}</h3>
    </div>

         })} */}

{/* <div className=' md:relative'>
    <img className='ml-10' src='shirt.png'/>
<div className='md: flex gap-3 absolute top-2 right-2'>
      <FaHeart/>
      <FaRegEye/>
      </div>
     <div className='ml-10'>
  <h3>The North Coat</h3>
  </div>
  <div className='ml-10'> 
  <h2 className='md:line-through'>${price}</h2>
  </div>
  <div className='ml-10'>
  <h2>${discountPrice}</h2>
   </div>
   <div className='flex text-amber-400 ml-10'>
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <h3>({review})</h3>
 </div>
 </div> */}
 {/* <div className='md:relative'>
 {products.map((item)=> {
    return  <div className ="w-40 h-40  inline-block" key={item.id}><img src= {item.thumbnail}/>
    <h1>{item.title}</h1>
    <p>{item.rating}</p>
    </div>

    })}
 <div className='md: flex gap-3 absolute top-2 right-2'>
       <FaHeart/>
       <FaRegEye/>
       </div>
      <div className='ml-10'>
   <h3>The North Coat</h3>
   </div>
   <div className='ml-10'> 
   <h2 className='md:line-through'>${price}</h2>
   </div>
   <div className='ml-10'>
   <h2>${discountPrice}</h2>
   </div>
   <div className='flex text-amber-400 ml-10'>
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <h3>({review})</h3>
 </div>
 </div> */}
 {/* <div className='md:relative'>
//     <img className="ml-10" src='shirt.png'/>
 <div className='md: flex gap-3 absolute top-2 right-2'>
       <FaHeart/>
       <FaRegEye/>
       </div>
      <div className='ml-10'>
   <h3>The North Coat</h3>
   </div>
   <div className='ml-10'> 
   <h2 className='md:line-through'>${price}</h2>
   </div>
   <div className='ml-10'>
   <h2>${discountPrice}</h2>
   </div>
   <div className='flex text-amber-400 ml-10'>
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <h3>({review})</h3>
 </div>
 </div> */}
 {/* <div className='md:relative'>
//     <img className='ml-10' src='shirt.png'/>
 <div className='md: flex gap-3 absolute top-2 right-2'>
       <FaHeart/>
       <FaRegEye/>
       </div>
      <div className='ml-10'>
   <h3>The North Coat</h3>
   </div>
   <div className='ml-10'> 
   <h2 className='md:line-through'>${price}</h2>
   </div>
   <div className='ml-10'>
   <h2>${discountPrice}</h2>
   </div>
   <div className='flex text-amber-400 ml-10'>
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <h3>({review})</h3>
 </div>
 </div> */}
 {/* <div className='md:relative'>
//     <img className='ml-10' src='shirt.png'/>
 <div className='md: flex gap-3 absolute top-2 right-2'>
      <FaHeart/>
      <FaRegEye/>
      </div>
      <div className='ml-10'> <h3>The North Coat</h3>
  </div>  <div className='ml-10'> 
  <h2 className='md:line-through'>${price}</h2>
  </div>
  <div className='ml-10'>
  <h2>${discountPrice}</h2>
  </div>
  <div className='flex text-amber-400 ml-10'>
<IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
 <h3>({review})</h3>
 </div>
 </div> */}
 {/* <div className='md:relative'>
//     <img className="ml-10" src='shirt.png'/>
 <div className='md: flex gap-3 absolute top-2 right-2'>
       <FaHeart/>
       <FaRegEye/>
       </div>
      <div className='ml-10'>
   <h3>The North Coat</h3>
   </div>
   <div className="ml-10"> 
   <h2 className='md:line-through'>${price}</h2>
  </div>
  <div className='ml-10'>
  <h2>${discountPrice}</h2>
  </div>
  <div className='flex text-amber-400 ml-10'>
 <IoIosStar />
 <IoIosStar />
 <IoIosStar />
<IoIosStar />
 <IoIosStar />
 <h3>({review})</h3>
</div>
 </div> */}
      </div>  

 </div>
 </>
)
 }
    export default Products 