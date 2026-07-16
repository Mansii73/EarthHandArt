'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

// Component for individual product cards
function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between">
      <Link href={`/view-product/${product._id}`}>
        <img src={product.image[0]} alt={product.title} className="w-full h-64 object-cover" />
        <div className="p-4">
          <h3 className="font-bold text-lg truncate">{product.title}</h3>
          <p className="text-gray-600">${product.price}</p>
        </div>
      </Link>
      <div className="p-4 pt-0">
        <button
          onClick={() => addToCart(product)}
          className="w-full bg-stone-800 text-white font-semibold py-2 rounded-lg hover:bg-stone-700 transition-colors duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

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

// Main Home Page Component
export default function Home() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const url = selectedCategory
      ? `https://earthhandart-1.onrender.com/api/products/category/${encodeURIComponent(selectedCategory)}`
      : "https://earthhandart-1.onrender.com/api/products/getall";
    fetch(url)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        // Ensure data is an array
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          console.error('API returned non-array data:', data);
          setProducts([]);
          setError("Invalid data format received");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setError(`Failed to fetch products: ${err.message}`);
        setProducts([]); // Set empty array to prevent map error
        setLoading(false);
      });
  }, [selectedCategory]);

  return (
    <div className="font-[family-name:var(--font-geist-sans)]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#EADDCA] to-[#F4E9DD] w-full pt-20 md:pt-28 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center px-6 py-16 md:py-28 gap-16">
          {/* Left Side: Description */}
          <div className="relative z-10 text-center md:text-left">
            <span className="inline-block mb-4 px-4 py-1 rounded-full bg-[#D5C6B1] text-[#6D4C41] font-semibold tracking-wide text-sm shadow-sm animate-pulse">
              Discover the Art of Clay
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-[#4E342E] leading-tight drop-shadow-sm mb-6">
              EarthHand Art
            </h1>
            <p className="text-lg md:text-xl text-[#6D4C41] max-w-lg mx-auto md:mx-0 mb-8">
              Where tradition meets creativity. Explore our curated collection of handcrafted pottery, each piece shaped by skilled artisans and inspired by the beauty of nature. Bring warmth and artistry into your home with EarthHand Art.
            </p>
            <div className="mt-6 flex justify-center md:justify-start gap-4">
              <Link href="/collection" className="bg-[#4E342E] text-white font-semibold py-3 px-7 rounded-full shadow-lg hover:bg-[#6D4C41] transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-xl">
                Shop Now
              </Link>
              <Link href="/about" className="bg-white border border-[#D5C6B1] text-[#4E342E] font-semibold py-3 px-7 rounded-full hover:bg-[#F4E9DD] transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-xl">
                Learn More
              </Link>
            </div>
          </div>
          {/* Right Side: Image */}
          <div className="flex justify-center relative z-10 group">
            <div className="relative">
              <img 
                src="https://i.pinimg.com/1200x/e7/06/61/e7066133b39e04b62a6ca6079184d61b.jpg" 
                alt="EarthHand Art Pottery"
                className="rounded-3xl shadow-2xl border-8 border-white w-full max-w-md h-auto object-cover transition-transform duration-500 transform group-hover:scale-105 group-hover:rotate-1"
              />
              <div className="absolute -inset-4 rounded-3xl border-4 border-[#D5C6B1] opacity-60 pointer-events-none animate-pulse transition-transform duration-500 transform group-hover:scale-105 group-hover:rotate-1"></div>
            </div>
          </div>
        </div>
        {/* Decorative background accent */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D5C6B1] rounded-full opacity-30 blur-2xl z-0"></div>
      </section>

      {/* Categories Section */}
      <section className="bg-gray-50 py-16 px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Shop by Category</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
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
        ) : products.length === 0 ? (
          <div className="text-gray-500 text-center">No products found.</div>
        ) : (
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
