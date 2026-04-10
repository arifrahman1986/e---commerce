import React, { useState,useEffect } from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import BannerImg from "../assets/banner.jpg"

import axios from "axios";
// import { useSelector } from 'react-redux';
const Banner = () => {
  //  const dispatch = useDispatch()
    // const product = useSelector((state) => state.AllProducts.value)
   const [products, setProducts] = useState([]);
// const [category, setCategory] = useState([]);
 const [categories, setCategories] = useState([])
  useEffect(()=>{
axios.get('https://dummyjson.com/products')
 .then((data)=>{


setProducts(data.data.products)
// dispatch(productReducer(data.data.products))
 })
 .catch((err)=>{})


 },[])
 useEffect(()=>{

const unique= [...new Set(products.map((item)=>item.category))]

setCategories(unique)

},[products])
const handelCategory = ()=>{

const filterItem = products.filter((item)=>item.category==item )

}

   var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
     appendDots: dots => (
      <div
        style={{
          backgroundColor: "#ddd",
          borderRadius: "10px",
          padding: "10px"
        }}
      >
        <ul style={{ margin: "0px" }} className='md:absolute -top-16 left-100'> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div
        //style={{
         // width: "30px",
          //color: "blue",
          //border: "1px blue solid"
       // }}
       className='w-4 h-4 rounded-full bg-gray-500'
      >
        {/* {i + 1} */}
      </div>
    )
  };
  return (
    <>

<div className='container mx-auto'>
 <div className="flex"> 
     <div>
  {categories.map((item)=>{
 return<ul className='text-center  md:text-start md:flex flex-col gap-y-1  pt-1'>
  <li onClick={()=>handelCategory(item)} className='capitalize cursor-pointer' key={item.id}>{item}</li>

</ul>



  
      
         




  })}
  </div> 
{/* <li className =' md:flex justify-between items-center gap-9 '>Woman’s Fashion <MdKeyboardArrowRight className='absolute top-12 right-23 md:static'/></li>

<li className ='md:flex  justify-between items-center gap-9'>Men'sFashion <MdKeyboardArrowRight className='absolute top-18 right-23 md:static'/></li>

<li>Electronics</li>
<li>Home & Lifestyle</li>
<li>Medicine</li>
<li>Sports & Outdoor</li>
<li>Baby’s & Toys</li>
<li>Groceries &  </li>
<li>Health & Beauty</li> */}


<div className=' w-full mt-14 ml-12'>


   <Slider {...settings}>
      <div>

      <img src = {BannerImg}/>  
      </div>
       <div>

      <img src = {BannerImg}/>  
      </div>
       <div>

      <img src = {BannerImg}/>  
      </div>
       <div>

      <img src = {BannerImg}/>  
      </div>
    </Slider>
</div>
 </div> 



</div>




    </>
  )
}

export default Banner