import mongoose from "mongoose";

export const dbConn = async () => {
    try {
        const URI = "mongodb://localhost:27017/";
        await mongoose.connect(URI);
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }   
}