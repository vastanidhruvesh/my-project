import express from 'express'
import { placeOredr,placeOredrRazorpay,placeOredrStripe,allOrders,userOrders,updateStatus } from '../controllers/orderController.js'
import authLogin from '../middleware/authLogin.js'
import authUser from '../middleware/auth.js'
const orderRouter =express.Router()
orderRouter.post('/list',authLogin,allOrders)
orderRouter.post('/status',authLogin,updateStatus)

orderRouter.post('/place',authUser,placeOredr)
orderRouter.post('/stripe',authUser,placeOredrStripe)
orderRouter.post('/razorpay',authUser,placeOredrRazorpay)


orderRouter.post('/userorders',authUser,userOrders)

export default orderRouter ;


