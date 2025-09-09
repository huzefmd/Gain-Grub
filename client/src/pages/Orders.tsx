import { useEffect, useState } from "react";
import axios from "axios";
import SEO from "@/components/SEO";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

interface OrderRecord {
  _id: string;
  orderId: string;
  createdAt: string;
  status: "Pending" | "Preparing" | "Delivered";
  total: number;
  customer: { name: string };
}

const OrdersPage = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); // match your actual key
        if (!token || token === "undefined") {
          setError("You must be logged in to view your orders.");
          setLoading(false);
          return;
        }


        const res = await axios.get("http://localhost:3000/api/orders/me/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(res.data);
        localStorage.setItem("ppp_orders", JSON.stringify(res.data));
        setError(null);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          console.error("Axios error:", err.response?.data || err.message);
        }

        console.error("Error fetching orders:", err);
        setError("Unable to fetch your orders. Showing offline data...");

        const raw = localStorage.getItem("ppp_orders");
        if (raw) {
          setOrders(JSON.parse(raw));
        } else {
          setOrders([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Your Orders"
        description="View your recent orders and status."
        path="/orders"
      />
      <Header />
      <main className="container flex-1 py-10">
        <h1 className="mb-6 text-3xl font-bold">Orders</h1>

        {error && <p className="mb-4 text-sm text-red-500">{error}</p>}

        {orders.length === 0 ? (
          <p className="text-muted-foreground">
            No orders yet. Start with the Menu!
          </p>
        ) : (
          <div className="grid gap-4">
            {orders.map((o) => (
              <div
                key={o._id}
                className="rounded-lg border p-4 shadow-sm bg-black"
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium">Order {o.orderId}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(o.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <div>
                    Status: <span className="font-medium">{o.status}</span>
                  </div>
                  <div>
                    Total:{" "}
                    <span className="font-medium">₹{o.total.toFixed(0)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default OrdersPage;
