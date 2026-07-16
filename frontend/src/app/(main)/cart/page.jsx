"use client";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/user-login");
    }
  }, [user, loading, router]);

  if (!loading && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-500">
          Please <Link href="/user-login" className="text-blue-600 hover:underline">login</Link> to view your cart.
        </div>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    router.push("/place-order");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center text-gray-500">
          Your cart is empty.<br />
          <Link href="/collection" className="text-blue-600 hover:underline">Go to Collection</Link>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
          <table className="w-full mb-6">
            <thead>
              <tr className="border-b">
                <th className="py-2 text-left">Image</th>
                <th className="py-2 text-left">Title</th>
                <th className="py-2 text-center">Price</th>
                <th className="py-2 text-center">Quantity</th>
                <th className="py-2 text-center">Subtotal</th>
                <th className="py-2 text-center">Remove</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">
                  <td className="py-2">
                    {item.image && item.image.length > 0 ? (
                      <img src={item.image[0]} alt={item.title} className="w-16 h-16 object-cover rounded" />
                    ) : (
                      <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded text-gray-400">No Image</div>
                    )}
                  </td>
                  <td className="py-2 font-medium">{item.title}</td>
                  <td className="py-2 text-center">${item.price}</td>
                  <td className="py-2 text-center">{item.quantity}</td>
                  <td className="py-2 text-center">${(item.price * item.quantity).toFixed(2)}</td>
                  <td className="py-2 text-center">
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xl font-bold">Total: ${total.toFixed(2)}</div>
            <div className="flex gap-4">
              <button
                onClick={clearCart}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-gray-700 font-medium"
              >
                Clear Cart
              </button>
              <button
                className="px-6 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700 font-semibold"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
