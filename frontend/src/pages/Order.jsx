import React, { useContext, useEffect, useState } from 'react'
import { ShopContextPrivider } from '../context/ShopContext'
import Title from '../components/Title'
import axios from 'axios'

const Order = () => {
  const {backendUrl,token,currency} =useContext(ShopContextPrivider)
  const [orderData, setOrderData] = useState([])

  const loadOrderData =async ()=>{
    if(!token){
      return null;
    }

    const response =await axios.post(backendUrl + '/api/order/userorders',{},{headers:{token}})
    if(response.data.success){
      let allOrderItems=[]
      response.data.orders.map((order)=>{
        order.items.map((item)=>{
          item['status']=order.status
          item['payment']=order.payment
          item['paymentMethod']=order.paymentMethod
          item['date']=order.date
          allOrderItems.push(item)
        })
      })
      setOrderData(allOrderItems.reverse())
    }
    

  }

  useEffect(()=>{
    loadOrderData()
  },[token])
  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Title text1={'MY'} text2={'ORDERS'} />

      </div>
      <div>
        {
          orderData.map((v,i)=>{
            return(
              <div className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
                <div className='flex items-start gap-3 text-sm'>
                  <img src={v.image[0]} className='w-16 sm:w-20' alt="" />
                  <div>
                    <p className='text-sm font-medium'>{v.name}</p>
                    <div className='flex items-center gap-3 mt-3 text-gray-500 text-base '>
                      <p className='text-lg'>{v.price}</p>
                      <p>Quantity:{v.quantity}</p>
                      <p>Size:{v.size}</p>

                    </div>
                    <p className='mt-2'>Date : <span className='text-gray-400'>{new Date().toDateString()}</span></p>

                  </div>


                </div>
                <div className='w-1/2 flex justify-between'>
                <div className='flex items-center gap-2'>
                  <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                  <p className='text-sm md:text-base'>Redy To Ship</p>

                </div>
                <button className='border px-4 py-2 text-sm font-medium rounded-sm'>Treck Order</button>

                </div>

              </div>
            )
          })
        }
      </div>
      
    </div>
  )
}

export default Order