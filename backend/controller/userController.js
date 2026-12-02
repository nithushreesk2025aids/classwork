const User = require("../model/users")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const loginUser = async(req,res) =>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({
                success:false,
                message:"No email Exist"
            });
        }
        const validpassword = await bcrypt.compare(
            password,user.password
        )
        if(!validpassword) {
            return res.status(400).json({
                success:false,
                message:"Password Incorrect"
            })
        }
        const token = jwt.sign({
            id: user._id
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES
        }
    )
        res.status(200).json({
            success:true,
            message:"Login Successfull",
            token :token,
            user:({
                
                name:user.name,
                email:user.email,
                age:user.age,
                password:user.password,
                
            })
        })

    }catch(error){
        console.log(response.data.user)
    }
 }
const registerUser = async(req, res) => {
    try {
        const {name, email, password, age} = req.body
        const hasedpassword = await bcrypt.hash(password,10);
       // if(!name || !email || !password || !age){
       //     return res.status(400).json({
       //         success : false,
        //        message : "Every field required"
        //    })
       // }
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success : false,
                message : "User already exist"
            })
        }
        const data = new User({
            name,
            email,
            password :hasedpassword,
            age
        })
        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        if(error.message==="validate error"){
            res.status(400).json({
                success:false,
                message:"validation error"
            })
        }
        if(error.code===11000) {
            res.status(409).json({
                success:false,
                message:"email exists"
            })
        }
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        })
    }
}

const getusers = async(req,res) => {
    try {
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    } catch(error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports = {registerUser,loginUser,getusers}