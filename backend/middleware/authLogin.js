import jwt from 'jsonwebtoken'

const authLogin = async (req,res,next)=>{
  try {
      const {token} =req.headers
    if(!token){
        res.send({success:false,message:"Not Aurthorized please login again"})
    }
    const token_decoded=jwt.verify(token,process.env.JET_SCERET)
    if (token_decoded !== process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD) {
        res.send({success:false,message:"Not Aurthorized please login again"})
    }
    next()
  } catch (error) {
    console.log(error.message);
    res.send({success:false,message:error.message})
  }
}
export default authLogin;