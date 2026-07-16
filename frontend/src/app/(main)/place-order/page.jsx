"use client";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function PlaceOrderPage() {
  const { cart, clearCart } = useCart();
  const [latestProducts, setLatestProducts] = useState([]);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID; // <-- Replace with your real key

  // Function to dynamically load Razorpay script
  function loadRazorpayScript() {
    return new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) return resolve(true);
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  // Fetch latest product info from backend for all cart items
  useEffect(() => {
    if (cart.length === 0) {
      setLatestProducts([]);
      setFetching(false);
      return;
    }
    setFetching(true);
    Promise.all(
      cart.map((item) =>
        fetch(`https://earthhandart-1.onrender.com'/api/products/get/${item._id}`)
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => (data ? { ...data, quantity: item.quantity } : null))
      )
    ).then((results) => {
      setLatestProducts(results.filter(Boolean));
      setFetching(false);
    });
  }, [cart]);

  const itemsPrice = latestProducts.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingPrice = itemsPrice > 0 ? 50 : 0; // Flat shipping rate
  const totalPrice = itemsPrice + shippingPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    // Prepare order data
    const orderData = {
      user: "PLACEHOLDER_USER_ID", // TODO: Replace with real user ID when auth is implemented
      orderItems: latestProducts.map((item) => ({
        product: item._id,
        name: item.title,
        quantity: item.quantity,
        price: item.price,
        image: item.image && item.image.length > 0 ? item.image[0] : "",
      })),
      shippingAddress: {
        address,
        city,
        postalCode,
        country,
      },
      paymentMethod,
      itemsPrice,
      shippingPrice,
      totalPrice,
    };
    try {
      if (paymentMethod === "Razorpay") {
        // 1. Load Razorpay script
        const loaded = await loadRazorpayScript();
        if (!loaded) throw new Error("Failed to load Razorpay SDK");
        // 2. Create Razorpay order on backend
        const razorRes = await fetch(
          "https://earthhandart-1.onrender.com/api/orders/create-razorpay-order",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: totalPrice, currency: "INR" }),
          }
        );
        const razorOrder = await razorRes.json();
        if (!razorRes.ok || !razorOrder.id)
          throw new Error("Failed to create Razorpay order");
        // 3. Open Razorpay Checkout
        const options = {
          key: RAZORPAY_KEY_ID,
          amount: razorOrder.amount,
          currency: razorOrder.currency,
          name: "Ecommerce Store",
          description: "Order Payment",
          order_id: razorOrder.id,
          handler: async function (response) {
            // On payment success, place the order in backend
            try {
              const res = await fetch("https://earthhandart-1.onrender.com/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderData),
              });
              if (!res.ok) throw new Error("Order failed");
              setMessage({
                type: "success",
                text: "Payment successful! Order placed.",
              });
              clearCart();
              setLoading(false);
              setTimeout(() => router.push("/"), 2000);
            } catch (err) {
              setMessage({
                type: "error",
                text: err.message || "Order failed after payment",
              });
              setLoading(false);
            }
          },
          prefill: {
            name: "",
            email: "",
            contact: "",
          },
          theme: { color: "#3399cc" },
        };
        const rzp = new window.Razorpay(options);
        rzp.on("payment.failed", function (response) {
          setMessage({ type: "error", text: "Payment failed or cancelled" });
          setLoading(false);
        });
        rzp.open();
        setLoading(false);
        return;
      }
      // Default: COD or UPI
      const res = await fetch("https://earthhandart-1.onrender.com/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });
      if (!res.ok) throw new Error("Order failed");
  setMessage({ type: "success", text: "Order placed successfully!" });
  clearCart();
  setLoading(false);
  // No redirect: user stays on confirmation screen
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Order failed" });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-8 px-2">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Place Your Order
        </h1>
        {message && (
          <div
            className={`mb-4 p-3 rounded text-center ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
            {message.type === "success" && (
              <div className="mt-4 flex justify-center">
                <button
                  className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
                  onClick={() => router.push("/")}
                >
                  Back to Home
                </button>
              </div>
            )}
          </div>
        )}
        {cart.length === 0 ? (
          <div className="text-center text-gray-500">
            Your cart is empty.
            <br />
            <Link href="/collection" className="text-blue-600 hover:underline">
              Go to Collection
            </Link>
          </div>
        ) : fetching ? (
          <div className="text-center text-gray-500">
            Loading latest product info...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">Order Summary</h2>
              <table className="w-full mb-4">
                <thead>
                  <tr className="border-b">
                    <th className="py-2 text-left">Image</th>
                    <th className="py-2 text-left">Title</th>
                    <th className="py-2 text-center">Price</th>
                    <th className="py-2 text-center">Quantity</th>
                    <th className="py-2 text-center">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {latestProducts.map((item) => (
                    <tr key={item._id} className="border-b hover:bg-gray-50">
                      <td className="py-2">
                        {item.image && item.image.length > 0 ? (
                          <img
                            src={item.image[0]}
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded"
                          />
                        ) : (
                          <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded text-gray-400">
                            No Image
                          </div>
                        )}
                      </td>
                      <td className="py-2 font-medium">{item.title}</td>
                      <td className="py-2 text-center">${item.price}</td>
                      <td className="py-2 text-center">{item.quantity}</td>
                      <td className="py-2 text-center">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="text-right text-lg font-bold mb-2">
                Items: ${itemsPrice.toFixed(2)}
              </div>
              <div className="text-right text-md mb-1">
                Shipping: ${shippingPrice.toFixed(2)}
              </div>
              <div className="text-right text-xl font-bold mb-2">
                Total: ${totalPrice.toFixed(2)}
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Shipping Address</label>
              <input
                className="w-full border rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
              <div className="flex gap-2 mb-2">
                <input
                  className="w-1/2 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
                <input
                  className="w-1/2 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Postal Code"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </div>
              <input
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Payment Method</label>
              <select
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                required
              >
                <option value="COD">Cash on Delivery (COD)</option>
                <option value="UPI">UPI</option>
                <option value="Razorpay">Razorpay</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors duration-200 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        )}
        <div className="mt-6 flex justify-between">
          <button
            className="text-blue-600 hover:underline"
            onClick={() => router.push("/")}
          >
            Back to Home
          </button>
          <button
            className="text-blue-600 hover:underline"
            onClick={() => router.push("/collection")}
          >
            View Products
          </button>
        </div>
      </div>
    </div>
  );
}
