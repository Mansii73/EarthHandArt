"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`  "https://earthhandart-1.onrender.com/api/products/get/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch product");
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    setAdding(true);
    addToCart(product);
    setAdding(false);
    alert("Added to cart!");
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product);
    router.push("/cart");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <Link href="/collection" className="mb-6 text-blue-600 hover:underline self-start">&larr; Back to Collection</Link>
      {loading ? (
        <div className="text-gray-500">Loading...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : product ? (
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0 flex items-center justify-center">
            {product.image && product.image.length > 0 ? (
              <img
                src={product.image[0]}
                alt={product.title}
                className="w-64 h-64 object-cover rounded"
              />
            ) : (
              <div className="w-64 h-64 flex items-center justify-center bg-gray-100 rounded text-gray-400">No Image</div>
            )}
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
            <div className="text-blue-600 font-bold text-xl mb-1">${product.price}</div>
            <div className="text-xs text-gray-500 mb-2">Category: {product.category}</div>
            <div className="text-sm text-gray-700 mb-2">{product.description}</div>
            <div className="flex gap-4 mt-4">
              <span className="bg-gray-200 rounded px-3 py-1 text-sm">Stock: {product.stock}</span>
              <span className="bg-yellow-100 rounded px-3 py-1 text-sm">Rating: {product.rating}</span>
            </div>
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleAddToCart}
                disabled={adding}
                className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition disabled:opacity-50"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="px-6 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
} 