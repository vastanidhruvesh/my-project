import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contect = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'CONTECT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col justify-center  gap-6 md:flex-row mb-28'>
        <img src={assets.contact_img} className='w-full md:max-w-120' alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>54709 willms station <br /> suite 350 washington</p>
          <p className='text-gray-500'>Tel : (415) 555-0132 <br /> Email : dhruveshvastani@gmail.com</p>
          <p className='font-semibold text-gray-600'>Careers At Forever</p>
          <p className=' text-gray-600'>Learn More about teams and job openings</p>
          <button className='border px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>

      </div>
      <NewsLetterBox />
    </div>
  )
}

export default Contect