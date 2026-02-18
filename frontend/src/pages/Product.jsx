import { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ShopContextPrivider } from '../context/ShopContext'

const Product = () => {
  const { productId } = useParams()
  const { products, currency, addCart } = useContext(ShopContextPrivider)
  const [productData, setProductData] = useState(false)
  const [image, setImage] = useState('')
  const [size, setsize] = useState('')
  const fatchData = async () => {
    if (!products || products.length === 0) return;

    products.map((v, i) => {
      if (v._id == productId) {
        setProductData(v)
        setImage(v.image[0])
        return null;
      }       
    })
  }
  useEffect(() => {
    fatchData()
  }, [productId, products])

  return productData ? (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 flex-col sm:flex-row'>
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.image?.map((v, i) => {
                return (
                  <img src={v} alt="" onClick={() => setImage(v)} className='w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer' />
                )
              })
            }

          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={image} className='w-full h-auto' alt="" />

          </div>
        </div>
        <div className='flex-1 '>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='pl-2'>(122)</p>

          </div>
          <p className='my-3 font-medium text-2xl'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-400 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Seletc Size</p>
            <div className='flex gap-3'>


              {
                productData.size.map((v, i) => {
                  return (
                    <button onClick={() => setsize(v)} className={`py-2 px-4 bg-gray-100 ${v === size ? 'border border-orange-400' : ''}`} key={i}>{v}</button>
                  )

                })}

            </div>

          </div>
          <button onClick={() => addCart(productData._id, size)} className='bg-black text-white px-6 py-3 rounded active:bg-gray-600'>Add To Cart</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='text-sm text-gray-600 mt-5 flex flex-col gap-1'>
            <p>100 % Orignal Products</p>
            <p>Cash On delevery Avaible on this product</p>
            <p>easy return and exchange property</p>

          </div>

        </div>

      </div>

    </div>

  )
    :
    <div className='opacity-0'>

    </div>
}

export default Product