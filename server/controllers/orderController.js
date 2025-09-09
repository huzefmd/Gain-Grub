import Order from "../models/Order.js";
import { v4 as uuidv4 } from "uuid";

// Create Order
export const createOrder = async (req, res) => {
  try {
    const { items, customer, paymentMethod } = req.body;
    const total = items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );

    const newOrder = new Order({
      orderId: "#" + uuidv4().split("-")[0].toUpperCase(),
      items,
      customer,
      paymentMethod,
      total,
      userId: req.user ? req.user.id : null, // Associate order with user if authenticated
    });

    await newOrder.save();
    console.log("Saved Order:", newOrder);
    // If user is authenticated, send the order details
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Order Status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = status;
    await order.save();

    res.json({ message: "Status updated", order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully", order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
