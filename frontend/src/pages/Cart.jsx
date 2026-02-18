import { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import CartTotal from '../components/CartTotal'
import Title from '../components/Title'
import { ShopContextPrivider } from '../context/ShopContext'

const Cart = () => {
  const { cartItems, currency, products, updateQuentity, navigate } = useContext(ShopContextPrivider)
  const [cartData, setcartData] = useState([])
  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({ _id: items, size: item, quentity: cartItems[items][item] })
          }
        }
      }
      setcartData(tempData) 
    }

  }, [cartItems, products]) 


  return (
    <div className='border-t py-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={"CART"} />

      </div>
      <div>
        {cartData.map((v, i) => {
          const productData = products.find((product) => product._id === v._id)
          return (
            <div className='border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4' key={i}>
              <div className='flex items-start gap-3'>
                <img src={productData.image[0]} className='w-16 sm:w-20' alt="" />
                <div>
                  <p className='text-sm sm:text-lg font-medium'>{productData.name}</p>
                  <div className='flex items-center gap-5 mt-2'>
                    <p>{currency}{productData.price}</p>
                    <p className='px-3 py-1 bg-slate-300 rounded'>{v.size}</p>

                  </div>
                </div>
              </div>
              <input onChange={(e) => e.target.value === '0' || e.target.value === '' ? null : updateQuentity(v._id, v.size, Number(e.target.value))} type="number" className='border max-w-10 sm:max-w-20 px-1' max={5} min={1} defaultValue={v.quentity} />
              <img onClick={() => updateQuentity(v._id, v.size, 0)} src={assets.bin_icon} className='w-4 mr-4 cursor-pointer' alt="" />
            </div>
          )
        })}
      </div>
      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-112.5'>
          <CartTotal />
          <div className='w-full text-end'>
            <button onClick={() => navigate('/place-order')} className='bg-black text-white text-sm px-6 py-3 rounded my-8'>PRECCED TO CHECKOUT</button>

          </div>

        </div>


      </div>

    </div>
  )
}

export default Cart