import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv()


 export const connectDB = async() => {
    try {
        mongoose.connect(process.env.MONGODB_URL)
        console.log('Database connected successFully..');
        
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}