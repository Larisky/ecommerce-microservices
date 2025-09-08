import { Router } from "express";
import { getCustomers, createCustomer, getCustomerById } from "../controllers/customerController";

const router = Router();

router.get("/", getCustomers);
router.post("/", createCustomer);
router.get("/:id", getCustomerById);

export default router;
