import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import validator from 'validator';
import userModel from "../models/userModel.js";
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JET_SCERET)
}
const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, msg: "User Email dose not exist" })
        }

        const match = await bcrypt.compare(password, user.password)

        if (match) {
            const token = createToken(user._id)
            return res.json({ success: true, token })
        }
        else {
            return res.json({ success: false, msg: "invalid credinticial" })
        }
    } catch (error) {
        console.log(error.message);
        return res.json({ success: false, message: error.message })
    }
}

const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const exist = await userModel.findOne({ email })

        if (exist) {
            return res.json({ success: false, msg: "email already exist" })

        }
        if (!validator.isEmail(email)) {
            return res.json({ success: false, msg: "email is not valid" })
        }
        if (password.length < 8) {
            return res.json({ success: false, msg: "please choose strong password" })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = await new userModel({
            name, email, password: hashedPassword
        })
        const user = await newUser.save();
        const token = createToken(user._id)
        res.json({ success: true, token })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JET_SCERET)
            res.json({ success: true, token })

        }
        else {
            res.json({ success: false, message: "invalid credintacial" })
        }
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }

}
export { adminLogin, userLogin, userRegister };
