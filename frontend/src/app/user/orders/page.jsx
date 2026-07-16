"use client";
import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function UserOrdersPage() {
  const { user, loading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const filteredOrders = orders.filter(order => {
    const orderIdMatch = order._id.toLowerCase().includes(search.toLowerCase());
    const itemMatch = order.orderItems.some(item => item.name.toLowerCase().includes(search.toLowerCase()));
    return orderIdMatch || itemMatch;
  });

  useEffect(() => {
    if (!user) {
      setFetching(false);
      return;
    }
    setFetching(true);
    fetch(`https://earthhandart-1.onrender.com/api/orders/user/${user._id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setFetching(false);
      })
      .catch((err) => {
        setError(err.message);
        setFetching(false);
      });
  }, [user]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-500">
          Please <Link href="/user-login" className="text-blue-600 hover:underline">login</Link> to view your orders.
        </div>
      </div>
    );
  }

  const totalSpent = orders.reduce((sum, order) => sum + order.totalPrice, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-2 flex flex-col items-center">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Order</h1>
        {!fetching && !error && orders.length > 0 && (
          <div className="mb-4 text-lg font-semibold text-green-700 text-center">Total Spent: ${totalSpent.toFixed(2)}</div>
        )}
        {!fetching && !error && orders.length > 0 && (
          <input
            type="text"
            placeholder="Search by Order ID or Product..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="mb-4 px-4 py-2 border rounded w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        )}
        {fetching ? (
          <div className="text-center text-gray-500">Loading your orders...</div>
        ) : error ? (
          <div className="text-center text-red-600">{error}</div>
        ) : orders.length === 0 ? (
          <div className="text-center text-gray-500">You have not placed any orders yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4 border">Order ID</th>
                  <th className="py-2 px-4 border">Items</th>
                  <th className="py-2 px-4 border">Total</th>
                  <th className="py-2 px-4 border">Payment</th>
                  <th className="py-2 px-4 border">Paid</th>
                  <th className="py-2 px-4 border">Delivered</th>
                  <th className="py-2 px-4 border">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="border-b hover:bg-gray-50">
                    <td className="py-2 px-4 border">{order._id}</td>
                    <td className="py-2 px-4 border">
                      <ul className="list-disc pl-4">
                        {order.orderItems.map((item, idx) => (
                          <li key={idx}>{item.name} x {item.quantity}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-2 px-4 border">${order.totalPrice.toFixed(2)}</td>
                    <td className="py-2 px-4 border">{order.paymentMethod}</td>
                    <td className="py-2 px-4 border">{order.isPaid ? "Yes" : "No"}</td>
                    <td className="py-2 px-4 border">{order.isDelivered ? "Yes" : "No"}</td>
                    <td className="py-2 px-4 border">{new Date(order.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
} 