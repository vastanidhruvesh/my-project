import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongoose.js'
import cloudinaryDB from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoutes.js'
import orderRouter from './routes/orderRoutes.js'

connectDB()
cloudinaryDB()

const app=express()
app.use(express.urlencoded({ extended: true }));
const port =process.env.PORT

app.use(express.json())
app.use(cors())
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)

app.listen(port,()=>{
    console.log('server started on port :'+ port);
    
})