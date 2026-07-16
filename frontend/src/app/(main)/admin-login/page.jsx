"use client"; // ✅ Required at the top for Client Components

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import "@/app/globals.css";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(null);
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    // Replace this with real API call
    // Mocked user data and token for demonstration
    const mockUser = { email, name: "Admin User" };
    const mockToken = "mocked-jwt-token";
    login(mockUser, mockToken, mockUser.name);
    setMsg("Logged in as " + mockUser.name);
    // Optionally, redirect to admin dashboard here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition mb-3"
        >
          Login
        </button>
        <div className="text-right">
          <Link href="/forgot-password" className="text-blue-600 hover:underline text-sm">
            Forgot Password?
          </Link>
        </div>
        {msg && (
          <div className="mt-4 text-center text-red-600 font-medium">{msg}</div>
        )}
      </form>
    </div>
  );
};

export default AdminLogin;
