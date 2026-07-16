'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiEdit, FiTrash2, FiEye } from 'react-icons/fi';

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

export default function ManageProductPage() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const fetchProducts = async (category = "") => {
    try {
      const url = category
        ? `https://earthhandart-1.onrender.com/api/products/category/${encodeURIComponent(category)}`
        : 'https://earthhandart-1.onrender.com/api/products/getall';
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchProducts(selectedCategory);
  }, [selectedCategory]);

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await fetch(`https://earthhandart-1.onrender.com/api/products/delete/${productId}`, {
          method: 'DELETE',
        });
        // Refresh the product list after deletion
        fetchProducts(selectedCategory);
      } catch (error) {
        console.error("Failed to delete product:", error);
        alert('Failed to delete product.');
      }
    }
  };

  return (
    <div className="p-4 sm:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <Link href="/admin/add-product" className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition-colors">
          Add New Product
        </Link>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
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
      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="w-full min-w-full text-left text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 font-medium text-gray-600">Image</th>
              <th className="px-6 py-3 font-medium text-gray-600">Title</th>
              <th className="px-6 py-3 font-medium text-gray-600">Price</th>
              <th className="px-6 py-3 font-medium text-gray-600">Stock</th>
              <th className="px-6 py-3 font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">
                  <img src={product.image[0]} alt={product.title} className="w-16 h-16 object-cover rounded" />
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{product.title}</td>
                <td className="px-6 py-4">${product.price}</td>
                <td className="px-6 py-4">{product.stock}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <Link href={`/admin/edit-product/${product._id}`} className="text-blue-500 hover:text-blue-700">
                      <FiEdit size={18} />
                    </Link>
                    <button onClick={() => handleDelete(product._id)} className="text-red-500 hover:text-red-700">
                      <FiTrash2 size={18} />
                    </button>
                    <Link href={`/view-product/${product._id}`} target="_blank" className="text-gray-500 hover:text-gray-700">
                      <FiEye size={18} />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
