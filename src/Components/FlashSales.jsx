import React from 'react'
import Count from './Count'
import Card from './Card'
import car from "../assets/car.png"
import Slider from "react-slick";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
const FlashSales = () => {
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
    slidesToShow: 4,
    slidesToScroll: 4,
  nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
     
      
      responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,

          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          //  className:"center",
          //  centerMode:true,
          slidesToScroll: 1
        }
      }
    ]
  };
    

  return (
    <>
    <div className='container mx-auto'>
    <div className='flex mt-25 gap-4'>
        <div className='h-5 w-3 bg-red-500'></div>
        <div className='text-red-500'><h5>Today's</h5>
        </div>
    </div>
    
    <Count/>
     
    <div>
      <Slider {...settings}>
    <Card
    myCar={car}
    title="HAVIT HV-G92 Gamepad"
    discountPrice="160"
    price="120"
    review="88"
    percent= "40"
    
    />
    
    
   
    <Card
    myCar={car}
    title="HAVIT HV-G92 Gamepad"
    discountPrice="160"
    price="120"
    review="88"
    percent= "40"
    
    />
     <Card
    myCar={car}
    title="HAVIT HV-G92 Gamepad"
    discountPrice="160"
    price="120"
    review="88"
    percent= "40"
    
    />
     <Card
    myCar={car}
    title="HAVIT HV-G92 Gamepad"
    discountPrice="160"
    price="120"
    review="88"
    percent= "40"
    
    />
    <Card
    myCar={car}
    title="HAVIT HV-G92 Gamepad"
    discountPrice="160"
    price="120"
    review="88"
    percent= "40"
    
    />
    <Card
    myCar={car}
    title="HAVIT HV-G92 Gamepad"
    discountPrice="160"
    price="120"
    review="88"
    percent= "40"
    
    />
    </Slider>
    </div>
    
    </div>
    </>
  )
}

export default FlashSales