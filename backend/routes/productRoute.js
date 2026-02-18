import express from 'express'
import { singleProduct,addProduct,listProduct,removeProduct, updateProduct } from '../controllers/productController.js'
import upload from '../middleware/multer.js'
import authLogin from '../middleware/authLogin.js'
const productRouter =express.Router()



productRouter.post('/single',authLogin,singleProduct)
productRouter.post('/remove',authLogin,removeProduct)
productRouter.post('/add',authLogin,upload.fields([{name:"image1",maxCount:1},{name:"image2",maxCount:1},{name:"image3",maxCount:1},{name:"image4",maxCount:1}]),addProduct)
productRouter.get('/list',listProduct)
productRouter.post('/update',authLogin,upload.fields([{name:"image1",maxCount:1},{name:"image2",maxCount:1},{name:"image3",maxCount:1},{name:"image4",maxCount:1}]),updateProduct)

export default productRouter;