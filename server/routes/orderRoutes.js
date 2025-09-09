import express from "express";
import {
  createOrder,
  getOrders,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";
import { authenticateUser } from "../middleware/auth.js";
import Order from "../models/Order.js";
import mongoose from "mongoose"; // ✅ Import mongoose to use ObjectId

const router = express.Router();

// Place Order (Authenticated)
router.post("/", authenticateUser, createOrder);

// View All Orders (Admin or Public)
router.get("/", getOrders);

// Update Status (Admin)
router.put("/:id/status", updateOrderStatus);

// Delete Order (Admin)
router.delete("/:id", deleteOrder);

// ✅ Get Orders for Authenticated User
router.get("/me", authenticateUser, async (req, res) => {
  try {
    const userObjectId = new mongoose.Types.ObjectId(req.user.id); // ✅ Convert to ObjectId
    const orders = await Order.find({ userId: userObjectId }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    console.error("Error fetching user orders:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

export default router;
