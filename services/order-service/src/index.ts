import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./utils/db";
import orderRoutes from "./routes/orderRoutes";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use("/orders", orderRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Order Service running on port ${PORT}`);
  connectDB();
});
