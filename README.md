# 🛒 E-Commerce Microservices

A production-ready **E-commerce platform** built with **Node.js, Express, MongoDB, RabbitMQ, and Docker** using a **microservices architecture**.  

This project demonstrates how independent services (Customer, Product, Order, Payment) communicate through **REST APIs** and **RabbitMQ events**.

---

## 🚀 Features
- **Customer Service** → Manages customers (CRUD)  
- **Product Service** → Manages products (CRUD)  
- **Order Service** → Creates orders (links customer & product)  
- **Payment Service** → Processes payments & publishes to RabbitMQ  
- **Payment Worker** → Listens to payment events and updates order status  
- **MongoDB** → Stores customers, products, orders, payments  
- **RabbitMQ** → Handles async communication between services  

---

## 🛠 Tech Stack
- **Backend**: Node.js, Express, TypeScript  
- **Database**: MongoDB  
- **Messaging**: RabbitMQ  
- **Containerization**: Docker & Docker Compose  

---


## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/ecommerce-microservices.git
cd ecommerce-microservices
```

### 2️⃣ Start with Docker
```bash
docker-compose up --build
```

This will start:
- `mongo` → MongoDB (port 27017)  
- `rabbitmq` → RabbitMQ with management UI (ports 5672, 15672)  
- `customer-service` → Runs on port `3001`  
- `product-service` → Runs on port `3002`  
- `order-service` → Runs on port `3003`  
- `payment-service` → Runs on port `3004`  
- `payment-worker` → Background service  

### 3️⃣ Verify Services
- Customer Service → http://localhost:3001/customers  
- Product Service → http://localhost:3002/products  
- Order Service → http://localhost:3003/orders  
- Payment Service → http://localhost:3004/payments  
- RabbitMQ UI → http://localhost:15672 (user: guest / pass: guest)  

---

## 📬 API Endpoints

### 👤 Customer Service
```http
POST /customers
GET  /customers
```
```json
# Example
POST /customers
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### 📦 Product Service
```http
POST /products
GET  /products
```
```json
# Example
POST /products
{
  "name": "Laptop",
  "price": 1200
}
```

### 🛒 Order Service
```http
POST /orders
GET  /orders
```
```json
# Example
POST /orders
{
  "customerId": "64f1...",
  "productId": "64f2..."
}
```

### 💳 Payment Service
```http
POST /payments
```
```json
# Example
POST /payments
{
  "orderId": "64f3...",
  "amount": 1200
}
```
✅ This saves the payment in MongoDB and publishes to RabbitMQ.  
✅ The **Payment Worker** then updates the order status from `"pending"` → `"completed"`.  

---

## 📊 Database

### Customers
Stored in `customers` database.  
```bash
docker exec -it mongo mongosh
use customers
db.customers.find().pretty()
```

### Products
```bash
use products
db.products.find().pretty()
```

### Orders
```bash
use orders
db.orders.find().pretty()
```

### Payments
```bash
use payments
db.payments.find().pretty()
```

---

## 🐇 RabbitMQ Queues
- **orderQueue** → Receives new order events  
- **paymentQueue** → Receives payment events  

Check queues at http://localhost:15672  

---

## 🧪 Testing with Postman
1. Create a customer  
2. Create a product  
3. Create an order (links customer + product)  
4. Process payment → Payment Service saves to DB + publishes event  
5. Worker updates order status automatically  

---

