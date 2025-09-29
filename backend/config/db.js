import mongoose from "mongoose";


  const DbConnect=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongodb")
        
    } catch (error) {
        console.error("Databconnect error ",error)
        
    }
}

export default DbConnect

