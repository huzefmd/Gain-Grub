import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("http://localhost:3000/api/orders");
      setOrders(res.data);
    } catch (err) {
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:3000/api/orders/${id}/status`, {
        status: newStatus,
      });
      toast.success("Order status updated!");
      fetchOrders();
    } catch (err) {
      toast.error("Error updating order status");
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/orders/${id}`);
      toast.success("Order deleted successfully!");
      fetchOrders();
    } catch (err) {
      toast.error("Failed to delete order");
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Admin Orders Dashboard
      </h1>

      {loading && <p className="text-gray-600">Loading orders...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && orders.length === 0 && (
        <p className="text-gray-600">No orders found.</p>
      )}

      {orders.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white shadow-lg rounded-lg">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Customer Name</th>
                <th className="p-3 text-left">Contact</th>
                <th className="p-3 text-left">Address</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3">
                    {order.orderId || order._id.slice(-6)}
                  </td>
                  <td className="p-3">{order.customer?.name}</td>
                  <td className="p-3 font-bold text-black">{order.customer?.phone || "N/A"}</td>
                  <td className="p-3">{order.customer?.address || "N/A"}</td>
                  <td className="p-3 text-sm text-black font-bold space-x-0">
                    {order.items
                      .map((i) => `${i.name} ×${i.quantity}`)
                      .join(", ")}
                  </td>
                  <td className="p-3 font-semibold text-green-600">
                    ₹{order.total?.toFixed(2)}
                  </td>
                  <td className="p-3">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className="border border-gray-300 p-2 rounded-md bg-white shadow-sm focus:ring-2 focus:ring-blue-500"
                    >
                      <option>Pending</option>
                      <option>Preparing</option>
                      <option>Out for Delivery</option>
                      <option>Delivered</option>
                    </select>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => deleteOrder(order._id)}
                      className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
