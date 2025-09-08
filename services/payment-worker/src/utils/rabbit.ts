import amqp from "amqplib";
import { Transaction } from "../models/transaction";

export const startWorker = async () => {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL as string);
    const channel = await connection.createChannel();
    const queue = "paymentQueue";

    await channel.assertQueue(queue, { durable: true });
    console.log(`✅ Worker connected to RabbitMQ, waiting for messages in ${queue}`);

    channel.consume(queue, async (msg) => {
      if (msg) {
        const data = JSON.parse(msg.content.toString());
        console.log("📥 Received payment:", data);

        // Save transaction to DB
        const transaction = new Transaction(data);
        await transaction.save();
        console.log("💾 Transaction saved:", transaction);

        channel.ack(msg); // mark message as processed
      }
    });
  } catch (error) {
    console.error("❌ Worker error:", error);
  }
};
