import mongoose from "mongoose";
import dotenv from "dotenv";
import { startWorker } from "./utils/rabbit";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/payment-worker";

const start = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected for Payment Worker");

    await startWorker();
  } catch (error) {
    console.error("❌ Error starting Payment Worker:", error);
  }
};

start();
