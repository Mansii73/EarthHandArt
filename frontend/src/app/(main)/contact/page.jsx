"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent! Thank you for reaching out.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#e2e8f0] pt-24 px-6 md:px-16 py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white shadow-lg rounded-lg p-8">
        
        {/* Info Section */}
        <div className="space-y-6">
          <h2 className="text-4xl font-extrabold text-[#2a4365] leading-tight">
            Contact <br />
            <span className="text-[#d97706] hover:text-[#b45309] transition">Earth, Hands & Art</span>
          </h2>

          <p className="text-gray-700">
            We craft more than pottery – we shape stories from soil.
            Whether you have a question, a custom idea, or simply want to say hello —
            we’re just a message away.
          </p>

          <div>
            <h3 className="font-semibold text-gray-800">Email</h3>
            <p className="text-gray-600">support@earthhandsart.in</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Phone</h3>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Studio Address</h3>
            <p className="text-gray-600">
              EarthHandsArt Studio, Near Heritage Circle, Jaipur, Rajasthan – 302001
            </p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-1 font-medium text-gray-700">Your Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d97706]"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">Your Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d97706]"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">Your Message</label>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d97706]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#d97706] text-white py-2 rounded-md font-semibold hover:bg-[#b45309] transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
