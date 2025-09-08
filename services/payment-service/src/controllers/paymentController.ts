import { Request, Response } from "express";
import { publishMessage } from "../utils/rabbit";
import { Payment } from "../models/Payment";

export const processPayment = async (req: Request, res: Response) => {
  try {
    const { orderId, amount } = req.body;

    // Mock: always success
    const paymentStatus = "success";

    // Save directly into MongoDB
    const payment = await Payment.create({
      orderId,
      amount,
      status: paymentStatus,
    });

    // Publish event to RabbitMQ
    await publishMessage("paymentQueue", {
      orderId,
      amount,
      paymentStatus,
    });

    res.json({
      message: "Payment processed",
      orderId,
      status: paymentStatus,
      payment,
    });
  } catch (error) {
    console.error("❌ Error processing payment:", error);
    res.status(500).json({ message: "Error processing payment" });
  }
};
