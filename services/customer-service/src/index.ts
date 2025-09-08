import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./utils/db";
import customerRoutes from "./routes/customerRoutes";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use("/customers", customerRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Customer Service running on port ${PORT}`);
  connectDB();
});
