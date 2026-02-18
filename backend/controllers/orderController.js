import oredrModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"
const placeOredr =async (req,res)=>{
    try {
        
        const {userId,items,amount,address} =req.body
        const orderData ={
            userId,
            items,
            address,
            amount,
            paymentMethod:'COD',
            payment:false,
            date:Date.now()
        }
        const newOrder =await new oredrModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success:true,message:"Order Placed"})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }

}


const placeOredrStripe =async (req,res)=>{
    
}


const placeOredrRazorpay =async (req,res)=>{
    
}


const allOrders =async (req,res)=>{
    
}


const userOrders =async (req,res)=>{
    try {
        const {userId} =req.body
        const orders= await oredrModel.find({userId})
        res.json({success:true,orders})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
        
    }
    
}


const updateStatus =async (req,res)=>{
    
}

export {placeOredr,placeOredrRazorpay,placeOredrStripe,allOrders,userOrders,updateStatus}