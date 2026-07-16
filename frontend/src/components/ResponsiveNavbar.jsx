'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiShoppingCart, FiSearch, FiUser, FiLogOut } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import Sidebar from './SideBar'; // Import the new Sidebar
import ClientOnly from './ClientOnly'; // Import the ClientOnly component

export default function ResponsiveNavbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const pathname = usePathname();
  const { cart } = useCart();
  const { user, name, logout } = useAuth();
  const router = useRouter();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleSearch = () => {
    if (search.trim()) {
      router.push(`/collection?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <>
      <Sidebar isOpen={sidebarOpen} toggle={toggleSidebar} />
      <nav className="bg-white shadow-sm fixed top-0 left-0 right-0 z-40 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Left side: Menu and Logo */}
            <div className="flex items-center space-x-4">
              <button onClick={toggleSidebar} className="text-gray-600 hover:text-gray-800">
                <FiMenu size={24} />
              </button>
              <Link href="/" className="text-xl font-bold tracking-wide text-gray-800">
                EarthHand Art
              </Link>
            </div>

            {/* Middle: Search Bar (more prominent) */}
            <div className="flex-1 flex justify-center px-4">
              <div className="relative w-full max-w-md">
                <input
                  type="text"
                  placeholder="Search for pottery..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
                <button
                  onClick={handleSearch}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Search"
                >
                  <FiSearch />
                </button>
              </div>
            </div>

            {/* Right side: Icons and User Actions */}
            <div className="flex items-center space-x-6">
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">
                About Us
              </Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">
                Contact Us
              </Link>

              <ClientOnly>
                <div className="flex items-center space-x-4">
                  <Link href="/cart" className="relative text-gray-600 hover:text-gray-800">
                    <FiShoppingCart size={24} />
                    {cart.length > 0 && (
                      <span className="absolute -top-2 -right-2 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
                        {cart.reduce((sum, item) => sum + item.quantity, 0)}
                      </span>
                    )}
                  </Link>

                  {user ? (
                    <div className="relative group">
                      <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800">
                        <FiUser size={24} />
                        <span className="hidden sm:block font-medium">{name || 'Account'}</span>
                      </button>
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50">
                        <Link href="/user/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Orders</Link>
                        <button
                          onClick={() => {
                            logout();
                            router.push('/');
                          }}
                          className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <FiLogOut className="mr-2" />
                          Logout
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-4">
                      <Link href="/user-login" className="text-sm font-medium text-gray-600 hover:text-gray-800">
                        Login
                      </Link>
                      <Link href="/sign-up" className="text-sm font-medium text-white bg-[#4E342E] px-4 py-2 rounded-full hover:bg-[#6D4C41] transition-colors">
                        Sign Up
                      </Link>
                    </div>
                  )}
                </div>
              </ClientOnly>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
