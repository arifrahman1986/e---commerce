import React from 'react'
import Header from './Components/Header'
import { Navbar } from './Components/Navbar'
import Banner from './Components/Banner'
import FlashSales from './Components/FlashSales'
import Button from './Components/Button'
import Category from './Components/Category'
 import Products from './Components/Products'
import Experience from './Components/Experience'
import NewArrival from './Components/NewArrival'
import Delivery from './Components/Delivery'
import Footer from './Components/Footer'
import ExploreProducts from './Components/ExploreProducts'





const App = () => {
  return (
    <div>






      <Header/>
      <Navbar/> 
      
      <Banner/>
      
      <FlashSales/>
      <Button  myButton= "View all Products"/>
      <Category/>
      <Products myView= "view All" price="360" discountPrice="260" review= "65"/>
     
      <Experience button1= "categories" button2="Buy Now"/>
      <ExploreProducts/>
      <NewArrival myArrival= 'New Arrival'/>
      <Delivery/>
      <Footer/>
     
      {/* <CreateBrowser/> */}
    </div>
  )
}

export default App