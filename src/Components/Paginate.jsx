import React from 'react'
import  { useEffect, useState } from 'react';

import ReactPaginate from 'react-paginate';
import { useSelector } from 'react-redux';
const Paginate = (props) => {
   
  
  const {data} = props
  
  const itemsPerPage = 6
  const [itemOffset, setItemOffset] = useState([]);

  //  const items = products
  const endOffset = itemOffset + itemsPerPage;
  
  const currentItems = data.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(data.length / itemsPerPage);
  
  
  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % data.length;
    
    setItemOffset(newOffset);
  };
 return (
    <>
    <div className='flex gap-10 mt-12 mb-12'>
{currentItems.map(item=>{

  return(
<div>

   <div className='rounded-full bg-gray-300 w-40 h-40 key={item.id}'><img src= {item.thumbnail}/></div>

        <h2>{item.title}</h2>
        <h3>{item.reviews.length}</h3>
        <h3>Price=${item.price}</h3>
        <h3>{item.rating}</h3>
        <h3>Discountprice=${Math.round(item.price-item.discountPercentage*item.price/100)}</h3>
        
   
</div>


  )

})}


    </div>
      {/* <Items currentItems={currentItems} /> */}
      <ReactPaginate
        // breakLabel="..."
        nextLabel="next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={3}
        pageCount={pageCount}
        previousLabel="< previous"
        renderOnZeroPageCount={null}
        containerClassName='pagination'
        pageLinkClassName='page-num'
        previousLinkClassName='page-num'
        nextLinkClassName='page-num'
        activeLinkClassName='active'
      />
    </>
  );

   return (
     <>
    
    
    
    
    
    
    
    
    
    </>
  )
}

export default Paginate