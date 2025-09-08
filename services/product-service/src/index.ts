import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./utils/db";
import productRoutes from "./routes/productRoutes";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use("/products", productRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Product Service running on port ${PORT}`);
  connectDB();
});
