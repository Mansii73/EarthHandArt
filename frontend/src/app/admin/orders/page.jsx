"use client";
import React, { useEffect, useState } from 'react';

const badgeClass = (status, type) => {
  if (type === "paid") return status ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700";
  if (type === "delivered") return status ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700";
  return "";
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('https://earthhandart-1.onrender.com/api/orders');
        if (!res.ok) throw new Error('Failed to fetch orders');
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  const totalOrders = orders.length;
  const deliveredOrders = orders.filter(order => order.isDelivered).length;
  const pendingOrders = orders.filter(order => !order.isDelivered).length;

  const filteredOrders = orders.filter(order => {
    const orderIdMatch = order._id.toLowerCase().includes(search.toLowerCase());
    const userMatch = (order.user?.name || order.user?.email || "N/A").toLowerCase().includes(search.toLowerCase());
    const itemMatch = order.orderItems.some(item => item.name.toLowerCase().includes(search.toLowerCase()));
    return orderIdMatch || userMatch || itemMatch;
  });

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">Orders Dashboard</h1>
      {/* Summary Cards */}
      {!loading && !error && orders.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded shadow p-4 flex flex-col items-center">
            <div className="text-gray-500 text-sm">Total Revenue</div>
            <div className="text-2xl font-bold text-green-700">${totalRevenue.toFixed(2)}</div>
          </div>
          <div className="bg-white rounded shadow p-4 flex flex-col items-center">
            <div className="text-gray-500 text-sm">Total Orders</div>
            <div className="text-2xl font-bold">{totalOrders}</div>
          </div>
          <div className="bg-white rounded shadow p-4 flex flex-col items-center">
            <div className="text-gray-500 text-sm">Delivered</div>
            <div className="text-2xl font-bold text-blue-700">{deliveredOrders}</div>
          </div>
          <div className="bg-white rounded shadow p-4 flex flex-col items-center">
            <div className="text-gray-500 text-sm">Pending Delivery</div>
            <div className="text-2xl font-bold text-yellow-600">{pendingOrders}</div>
          </div>
        </div>
      )}
      {/* Search */}
      {!loading && !error && orders.length > 0 && (
        <input
          type="text"
          placeholder="Search by Order ID, User, or Product..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="mb-4 px-4 py-2 border rounded w-full max-w-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      )}
      {/* Table */}
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : orders.length === 0 ? (
        <div>No orders found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border bg-white rounded shadow">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">Order ID</th>
                <th className="py-2 px-4 border">User</th>
                <th className="py-2 px-4 border">Items</th>
                <th className="py-2 px-4 border">Total</th>
                <th className="py-2 px-4 border">Payment</th>
                <th className="py-2 px-4 border">Paid</th>
                <th className="py-2 px-4 border">Delivered</th>
                <th className="py-2 px-4 border">Shipping Address</th>
                <th className="py-2 px-4 border">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order._id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4 border font-mono text-xs">{order._id}</td>
                  <td className="py-2 px-4 border">{order.user?.name || order.user?.email || 'N/A'}</td>
                  <td className="py-2 px-4 border">
                    <ul className="list-disc pl-4">
                      {order.orderItems.map((item, idx) => (
                        <li key={idx}>{item.name} x {item.quantity}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-2 px-4 border font-semibold">${order.totalPrice.toFixed(2)}</td>
                  <td className="py-2 px-4 border">{order.paymentMethod}</td>
                  <td className="py-2 px-4 border">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${badgeClass(order.isPaid, "paid")}`}>{order.isPaid ? 'Yes' : 'No'}</span>
                  </td>
                  <td className="py-2 px-4 border">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${badgeClass(order.isDelivered, "delivered")}`}>{order.isDelivered ? 'Yes' : 'No'}</span>
                  </td>
                  <td className="py-2 px-4 border text-xs">
                    {order.shippingAddress ? (
                      <div>
                        <div>{order.shippingAddress.address}</div>
                        <div>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</div>
                        <div>{order.shippingAddress.country}</div>
                      </div>
                    ) : 'N/A'}
                  </td>
                  <td className="py-2 px-4 border text-xs">{new Date(order.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;