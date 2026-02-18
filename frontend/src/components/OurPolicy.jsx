import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 py-20 text-center'>
        <div>
            <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="" />
            <p className='font-semibold'>Easy Exchange Policy</p>
            <p className='text-gray-400'>We Offer Hassel Exchange Policy</p>
        </div>
         <div>
            <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="" />
            <p className='font-semibold'>7 days return policy</p>
            <p className='text-gray-400'>7 days free return policy</p>
        </div>
         <div>
            <img src={assets.support_img} className='w-12 m-auto mb-5' alt="" />
            <p className='font-semibold'>Best Cusstomer Support</p>
            <p className='text-gray-400'>24/7 Best Cusstomer Support</p>
        </div>
        
    </div>
  )
}

export default OurPolicy