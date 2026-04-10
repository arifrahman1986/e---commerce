import React from 'react'
import Slider from "react-slick";
import myDog from "../assets/dog.png"
import myCamera from "../assets/camera.png"
import myLaptop from "../assets/laptop.png"
import myTwo from "../assets/two.png"
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
const ExploreProducts = () => {
   const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    rows:2,
     nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />
  };
  function SampleNextArrow(props) {
  const { onClick } = props;
  return (
    <div className="absolute right-30 -top-15 flex justify-center items-center gap-3"
    //   style={{ ...style, display: "block", background: "red" }}
      onClick={onClick}>

<FaArrowLeft />


      </div>
       
      
    
   
  );
}

function SamplePrevArrow(props) {
  const {onClick } = props;
  return (
    <div className="absolute -top-15 right-15 flex justify-center items-center gap-3"
    //   style={{ ...style, display: "block", background: "green" }}
      onClick={onClick}>

<FaArrowRight />
      </div>
    
  );
}
  return (
    <>
    <div className='container mx-auto'>

<div className='flex mt-25 gap-4 items-center'>
        <div className='h-5 w-3 bg-red-500'></div>
        <div className='text-red-500 flex justify-center items-center'><h5>Our Products</h5>
        </div>
    </div>
    <h2 className='font-semibold text-3xl'>Explore Our Products</h2>

<div className='slider-container'>
 <Slider {...settings}>
  
  <div>
<img src={myDog} />

</div>
<div>
    <img src={myCamera}/>
</div>
<div>
    <img src={myLaptop}/>
</div>

<div>
<img src={myTwo} />

</div>
<div>
<img src={myDog} />

</div>
<div>
    <img src={myCamera}/>
</div>
<div>
    <img src={myLaptop}/>
</div>

<div>
<img src={myTwo} />

</div>
<div>
<img src={myDog} />

</div>
<div>
    <img src={myCamera}/>
</div>
<div>
    <img src={myLaptop}/>
</div>

<div>
<img src={myTwo} />

</div>
<div>
<img src={myDog} />

</div>
<div>
    <img src={myCamera}/>
</div>
<div>
    <img src={myLaptop}/>
</div>

<div>
<img src={myTwo} />

</div>

</Slider>

</div>


    </div>
    
    
    
    
    
    
    
    
    
    
    </>
  )
}

export default ExploreProducts