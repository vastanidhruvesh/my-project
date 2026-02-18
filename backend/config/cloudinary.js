import {v2 as cloudinari} from 'cloudinary'
const cloudinaryDB = async ()=>{
    cloudinari.config({
        cloud_name:process.env.CLOUDINARY_NAME,
        api_key:process.env.CLOUDINARY_API_KEY,
        api_secret:process.env.CLOUDINARY_SECREAT_KEY
    })
}
export default cloudinaryDB;