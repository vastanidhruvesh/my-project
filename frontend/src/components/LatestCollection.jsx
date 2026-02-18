import React, { useContext, useEffect, useState } from 'react'
import { ShopContextPrivider } from '../context/ShopContext'
import Title from './Title'
import ProductItems from './ProductItems'

const LatestCollection = () => {
  const {products} =useContext(ShopContextPrivider)
  const [productsdata, setProductsdata] = useState([])
  useEffect(()=>{
    setProductsdata( products.slice(0,10));

  },[products])
  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
       <Title text1={'LATEST'} text2={'COLLECTION'} />
       <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Excepturi tempora, ex eos eius consequatur omnis!</p>
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          productsdata.map((v,i)=>{
            return(
          <ProductItems key={i} id={v._id} image={v.image} name={v.name} price={v.price} />
            )
          })
        }

      </div>
    </div>
  )
}

export default LatestCollection