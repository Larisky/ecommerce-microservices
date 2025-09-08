import express from "express";
import dotenv from "dotenv";
import { connectRabbitMQ } from "./utils/rabbit";
import paymentRoutes from "./routes/paymentRoutes";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());
app.use("/payments", paymentRoutes);

app.listen(PORT, async () => {
  console.log(`🚀 Payment Service running on port ${PORT}`);
  await connectRabbitMQ();
});
