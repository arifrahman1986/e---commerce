
import React,{useState,useEffect} from 'react'
import axios from 'axios';
function Items() {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
 


    //  const data = [
           
    // //      { id: 2, name: 'https://dummyjson.com/products' },
    // //     //  { id: 3, name: 'GeekforGeeks 3' },
    // //     // { id: 4, name: 'GeekforGeeks 4' },
    // //     // { id: 5, name: 'GeekforGeeks 5' },
    // //     //  { id: 6, name: 'GeekforGeeks 6' },
    // //     // { id: 7, name: 'GeekforGeeks 7' },
    // //     //  { id: 8, name: 'GeekforGeeks 8' },
    // //     //  { id: 9, name: 'GeekforGeeks 9' },
    // //     //  { id: 10, name: 'GeekforGeeks 10' },
    // //     //  { id: 11, name: 'GeekforGeeks 11' },
        

    //  ];

    function renderData() {
        const startIndex =
            (currentPage - 1) * itemsPerPage;
        const endIndex =
            startIndex + itemsPerPage;
        const products =
            data.slice(startIndex, endIndex);

        return (
            <ul>
                  {products.map((item)=>{
 return <div>
        <div className='rounded-full bg-gray-300 w-40 h-40 key={item.id}'><img src= {item.thumbnail}/></div>
        <h2>{item.title}</h2>
        <h3>{item.reviews.length}</h3>
        <h3>Price=${item.price}</h3>
        <h3>{ <Rate allowHalf defaultValue={item.rating}/>}</h3>
        <h3>Discountprice=${Math.round(item.price-item.discountPercentage*item.price/100)}</h3>
    </div>

        })} 
            </ul>
        );
    }

    function goToNextPage() {
        setCurrentPage(prevPage => prevPage + 1);
    }

    function goToPrevPage() {
        setCurrentPage(prevPage => prevPage - 1);
    }

    function goToSpecificPage(pageNumber) {
        setCurrentPage(pageNumber);
    }

    function renderPaginationControls() {
        const totalPages =
            Math.ceil(data.length / itemsPerPage);

        return (
            <div>
                <button className='bg-black text-2xl text-white p-5' onClick={goToPrevPage}
                    disabled={currentPage === 1}>
                    Previous
                </button>
                {/* {
                    Array.from({ length: totalPages },
                        (_, i) => (
                            <button key={i}
                                onClick={
                                    () => goToSpecificPage(i + 1)
                                }>
                                {i + 1}
                            </button>
                        ))
                } */}
                <button className='bg-black text-2xl text-white p-5'
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}>
                    Next
                </button>
            </div>
        );
    }

    return (
        <div>
            {renderData()}
            {renderPaginationControls()}
        </div>
    );
}

export default Items;