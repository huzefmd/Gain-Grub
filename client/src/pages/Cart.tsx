import SEO from "@/components/SEO";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import axios from "axios";
import { useState } from "react";

const CartPage = () => {
  const {
    state,
    subtotal,
    setQty,
    remove,
    setAddress,
    setPayment,
    clearCart, // ✅ Include clearCart here
  } = useCart();

  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const handlePlaceOrder = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setShowLoginPopup(true);
      return;
    }

    if (state.lines.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    if (!state.address.name || !state.address.phone || !state.address.line1) {
      toast.error("Please fill out all delivery details.");
      return;
    }

    try {
      const orderData = {
        items: state.lines.map((l) => ({
          name: l.item.name,
          price: Number(l.item.price),
          quantity: Number(l.quantity),
        })),
        customer: {
          name: state.address.name,
          phone: state.address.phone,
          address: state.address.line1,
        },
        paymentMethod: state.paymentMethod,
      };

      await axios.post("http://localhost:3000/api/orders/", orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success("Order placed successfully!", {
        description: "You can track it in Orders.",
      });

      clearCart(); // ✅ Clear the cart after placing the order
      window.location.href = "/orders";
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Failed to place order");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Your Cart"
        description="Review your items and checkout."
        path="/cart"
      />
      <Header />
      <main className="container grid flex-1 gap-10 py-10 md:grid-cols-3">
        <section className="md:col-span-2 space-y-4">
          <h1 className="text-3xl font-bold">Cart</h1>
          {state.lines.length === 0 ? (
            <p className="text-muted-foreground">Your cart is empty.</p>
          ) : (
            state.lines.map((l) => (
              <div
                key={l.item.id}
                className="flex items-center gap-4 rounded-lg border p-4"
              >
                <img
                  src={l.item.image}
                  alt={`${l.item.name} photo`}
                  className="h-16 w-20 rounded object-cover"
                />
                <div className="flex-1">
                  <div className="font-medium">{l.item.name}</div>
                  <div className="text-sm text-muted-foreground">
                    ₹{(l.item.price * l.quantity).toFixed(0)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setQty(l.item.id, Math.max(1, l.quantity - 1))
                    }
                  >
                    -
                  </Button>
                  <div className="w-8 text-center text-sm">{l.quantity}</div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setQty(l.item.id, l.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => remove(l.item.id)}
                >
                  Remove
                </Button>
              </div>
            ))
          )}
        </section>
        <aside className="space-y-6">
          {/* Delivery Details */}
          <div className="rounded-lg border p-4">
            <h2 className="mb-4 text-lg font-semibold">Delivery Details</h2>
            <div className="grid gap-3">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  value={state.address.name}
                  onChange={(e) =>
                    setAddress({ ...state.address, name: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  placeholder="Contact number"
                  value={state.address.phone}
                  onChange={(e) =>
                    setAddress({ ...state.address, phone: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="addr">Address</Label>
                <Input
                  id="addr"
                  placeholder="Delivery address"
                  value={state.address.line1}
                  onChange={(e) =>
                    setAddress({ ...state.address, line1: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-lg border p-4">
            <h2 className="mb-4 text-lg font-semibold">Payment</h2>
            <div className="grid gap-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="pay"
                  checked={state.paymentMethod === "COD"}
                  onChange={() => setPayment("COD")}
                />
                Cash on Delivery (COD)
              </label>
              <label className="flex items-center gap-2 text-sm opacity-70">
                <input
                  type="radio"
                  name="pay"
                  checked={state.paymentMethod === "ONLINE"}
                  onChange={() => setPayment("ONLINE")}
                />
                Online Payment (Stripe/Razorpay) – setup coming next
              </label>
            </div>
          </div>

          {/* Order Summary */}
          <div className="rounded-lg border p-4">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-medium">₹{subtotal.toFixed(0)}</span>
            </div>
            <Button
              className="w-full"
              variant="hero"
              disabled={state.lines.length === 0}
              onClick={handlePlaceOrder}
            >
              {state.paymentMethod === "COD"
                ? "Place Order"
                : "Proceed to Payment"}
            </Button>
            {state.paymentMethod === "ONLINE" && (
              <p className="mt-2 text-xs text-muted-foreground">
                We'll redirect you to a secure checkout once payment is
                configured.
              </p>
            )}
          </div>
        </aside>
      </main>
      <Footer />

      {/* Login popup */}
      {showLoginPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center border border-gray-800">
          <div className="bg-black p-6 rounded shadow-lg text-center w-80">
            <h2 className="text-lg font-bold mb-3">Please Sign In</h2>
            <p className="mb-4">You need to log in before placing an order.</p>
            <div className="flex gap-3 justify-center">
              <Button
                onClick={() => (window.location.href = "/login")}
                className="bg-blue-500 text-white hover:bg-blue-600"
              >
                Login
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowLoginPopup(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
