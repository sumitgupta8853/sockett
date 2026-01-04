import mongoose from "mongoose";

 export const DB = async() => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB is connected Sucessfully")

    }catch{
        console.error("error while connecting",error)
    }
}