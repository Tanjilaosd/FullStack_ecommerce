import dotenv from 'dotenv';
dotenv.config();

import mongoose from "mongoose";

const MongoUrl = process.env.MONGO_URL || process.env.MONGO_URI || process.env.MONGODB_URI

const connectDb = async (options = {}) => {
    if (!MongoUrl) {
        console.error("❌ MONGO_URL is not set in environment variables")
        return
    }
    try {
        await mongoose.connect(MongoUrl, options)
        console.log("✅ MongoDB connected successfully")
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message)
        console.log("Retrying in 10 seconds...")
        setTimeout(() => connectDb(options), 10000)
    }
}

export default connectDb
