const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            console.error("FATAL: process.env.MONGO_URI is undefined! Check Render Environment Variables.");
            return;
        }

        const conn = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
        });

        console.log(`MongoDB Connected Successfully: ${conn.connection.host}`);

    } catch (error) {
        console.error("MongoDB Connection Error:", error.message || error);
    }
};

module.exports = connectDB;