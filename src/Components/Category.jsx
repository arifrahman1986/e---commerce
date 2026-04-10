import React from 'react'
import myPhone from "../assets/phone.png"
import Slider from "react-slick";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
const Category = () => {
    function SampleNextArrow(props) {
      const { className, style, onClick } = props;
      return (
        <div
          className="absolute -top-10 right-3 w-11.5 h-11.5 rounded-full bg-gray-200 flex justify-center items-center gap-5"
          // style={{ ...style, display: "block", background: "red" }}
          onClick={onClick}>
          <FaArrowRight className=' text-black text-3xl'/> 
        </div>
      );
    }
    function SamplePrevArrow(props) {
      const { className, style, onClick } = props;
      return (
        <div
          className="absolute -top-10 right-15 w-11.5 h-11.5 rounded-full bg-gray-200 flex justify-center items-center gap-5"
          // style={{ ...style, display: "block", background: "green" }}
          onClick={onClick}>
          <FaArrowLeft className=' text-black text-3xl'/>
        </div>
      );
    }
     const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 4,
  nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
  return (
    <>
    
    
     <div className='container mx-auto'>
    <div className='flex mt-25 gap-4 items-center'>
        <div className='h-5 w-3 bg-red-500'></div>
        <div className='text-red-500 flex justify-center items-center'><h5>Browse By Category</h5>
        </div>
    </div>
    <h2 className='font-semibold'>Browse By Category</h2>
    <div className='mt-8'>
        <Slider {...settings}>
    <div>
         
        <img className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
    <div>
        <img className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
    <div>
        <img className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
    <div>
        <img className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
     <div>
        <img className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
    <div>
        <img className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
     <div>
        <img  className='hover:bg-red-500 duration-300 ease-linear' src={myPhone}/> 

    </div>
    </Slider>
    </div>
     </div>

    
    </>
    
    
  )
}

export default Category