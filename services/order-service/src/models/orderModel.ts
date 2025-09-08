import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  customerId: string;
  productId: string;
  amount: number;
  status: string;
}

const orderSchema: Schema = new Schema(
  {
    customerId: { type: String, required: true },
    productId: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

export const Order = mongoose.model<IOrder>("Order", orderSchema);
