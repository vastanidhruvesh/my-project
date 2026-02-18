import React from 'react'

const NewsLetterBox = () => {
    const handleSubmit=(e)=>{
            e.preventDefault()
    }
  return (
    <div className='text-center'>
        <p className='text-xl font-semibold text-gray-600'>Subscribe Now & get 20% OFF</p>
        <p className='text-gray-500 mt-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum fugit veritatis est ipsam velit alias?</p>
        <form onSubmit={(e)=>{
            handleSubmit(e)
        }} className='w-full sm:w-1/2 mx-auto flex items-center gap-3 my-6 border pl-3'>
            <input type="email" placeholder='Enter Your Email' className='w-full outline-none '  required/>
            <button type='submit' className='bg-black text-white text-xs py-4 px-10 rounded'>Subscribe</button>
        </form>
    </div>
  )
}

export default NewsLetterBox