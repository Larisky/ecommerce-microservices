import { Request, Response } from "express";
import axios from "axios";
import { Order } from "../models/orderModel";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { customerId, productId, amount } = req.body;

    // ✅ Validate Customer
    const customer = await axios.get(`http://customer-service:3001/customers/${customerId}`);
    if (!customer.data) return res.status(404).json({ message: "Customer not found" });

    // ✅ Validate Product
    const product = await axios.get(`http://product-service:3002/products/${productId}`);
    if (!product.data) return res.status(404).json({ message: "Product not found" });

    // ✅ Create Order
    const newOrder = new Order({ customerId, productId, amount, status: "pending" });
    await newOrder.save();

    // ✅ Call Payment Service
    await axios.post(`http://payment-service:3004/payments`, {
      customerId,
      orderId: newOrder._id,
      amount,
    });

    // ✅ Respond back
    res.status(201).json({
      customerId,
      orderId: newOrder._id,
      productId,
      orderStatus: newOrder.status,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating order" });
  }
};
