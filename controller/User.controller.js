import {User} from "../Models/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

 export const register = async(req,res) => {
    try{
        const {email,password} = req.body
        if(!email||!password){
           return res.status(400).json({
                message:"all feilds r required"
            })
        }
        let Existuser = await User.findOne({email})
        if(Existuser){
          return  res.status(400).json({
                message:"User already exist"
            })
        }
      const hashedPassword = await bcrypt.hash(password,10)
           const user = await User.create({
             email,
             password: hashedPassword
           })

         return res.status(201).json({
               message:"User registered Sucessfully"
           })

          
    }catch(error){
        res.status(500)
       res.json({
        message:"internal server error",
        error:error.message
       })

    }
}

 export const login = async(req,res) => {
    try{
        const {email,password} = req.body
        console.log(req.body,"vdsfsffdds")
        if(!email||!password){
           return res.status(400).json({
              message:"all feilds r requids"
           })
        }
        const user = await User.findOne({email})

        if(!user){
            return res.status(400).json({
                message:"u have to registered first"
            })
        }
        console.log(user,"gesfefef")

        const isMatched = await bcrypt.compare(password,user.password)
        if(!isMatched){
            return res.status(400).json({
                message:"invalid crediantials"
            })
        }
        console.log(isMatched,"fsefesfe")

        const Acesstoken = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"15min"})
        console.log(Acesstoken,"ggggg")

        const Refreshtoken = jwt.sign({id:user._id},process.env.JWT_RefreshSECRET,{expiresIn:"7d"})
        console.log(Refreshtoken,"fefesffsffs")
        res.cookie("accessToken", Acesstoken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict"
    })

    res.cookie("refreshToken", Refreshtoken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict"
    })

     return res.status(201).json({
        message:"login Sucessfully"
    })    
    }catch(error){
       res.status(500).json({
         message:"internal Server ERROR",
         error:error.message,
         
       }) 
    }
}

