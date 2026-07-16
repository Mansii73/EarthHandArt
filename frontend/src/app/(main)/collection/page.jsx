"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";

const CATEGORIES = [
  "Utensils",
  "Pots",
  "Sculptures",
  "Decor",
  "Planters",
  "Toys",
  "Tiles",
  "Others"
];

const Collection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const searchParams = useSearchParams();
  const { addToCart } = useCart();
  const [feedback, setFeedback] = useState("");
  const search = searchParams.get("search") || "";

  useEffect(() => {
    setLoading(true);
    setError(null);
    const url = selectedCategory
      ? `  "https://earthhandart-1.onrender.com/api/products/category/${encodeURIComponent(selectedCategory)}`
      : "https://earthhandart-1.onrender.com/api/products/getall";
    axios
      .get(url)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch products");
        setLoading(false);
      });
  }, [selectedCategory]);

  // Filter products by search term
  const filteredProducts = search.trim()
    ? products.filter(
        (product) =>
          product.title.toLowerCase().includes(search.toLowerCase()) ||
          (product.category && product.category.toLowerCase().includes(search.toLowerCase())) ||
          (product.description && product.description.toLowerCase().includes(search.toLowerCase()))
      )
    : products;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-8 text-center">Product Collection</h1>
      {/* Feedback message */}
      {feedback && (
        <div className="mb-4 text-center text-green-600 font-semibold">{feedback}</div>
      )}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        <button
          className={`px-4 py-2 rounded-full border ${selectedCategory === "" ? "bg-blue-600 text-white" : "bg-white text-gray-700 border-blue-600"}`}
          onClick={() => setSelectedCategory("")}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full border ${selectedCategory === cat ? "bg-blue-600 text-white" : "bg-white text-gray-700 border-blue-600"}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="text-gray-500 text-center">Loading...</div>
      ) : error ? (
        <div className="text-red-500 text-center">{error}</div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-gray-500 text-center">No products found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product._id} className="block">
              <Link href={`/view-product/${product._id}`} className="block">
                <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center border border-gray-200 hover:shadow-lg transition cursor-pointer">
                  {product.image && product.image.length > 0 ? (
                    <img
                      src={product.image[0]}
                      alt={product.title}
                      className="w-40 h-40 object-cover rounded mb-4"
                    />
                  ) : (
                    <div className="w-40 h-40 flex items-center justify-center bg-gray-100 rounded mb-4 text-gray-400">No Image</div>
                  )}
                  <h2 className="text-lg font-semibold mb-2 text-center">{product.title}</h2>
                  <div className="text-blue-600 font-bold mb-1">${product.price}</div>
                  <div className="text-xs text-gray-500 mb-2">{product.category}</div>
                  <div className="text-sm text-gray-700 line-clamp-2 text-center mb-2">{product.description}</div>
                </div>
              </Link>
              <button
                className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors duration-200"
                onClick={() => {
                  addToCart(product);
                  setFeedback("Added to cart!");
                  setTimeout(() => setFeedback(""), 1500);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Collection;