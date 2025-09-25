import mongoose from "mongoose";

const connectDB=async()=>{
   try 
   {
    await mongoose.connect(
        "mongodb+srv://nishwarya11_db_user:1olV1j8HxlvPV1PP@cluster0.u1s1yeq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");
    console.log("Mongodb connected successfully!");
    } 
   catch (error) 
    {
    console.log("Mongodb connection error:",error.message);
    }
}

export default connectDB;