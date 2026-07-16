'use client';

import Link from 'next/link';
import { FiHome, FiShoppingBag, FiPackage, FiX, FiMail, FiInfo } from 'react-icons/fi';

export default function Sidebar({ isOpen, toggle }) {
  const sidebarLinks = [
    { name: 'Home', href: '/', icon: FiHome },
    { name: 'Collection', href: '/collection', icon: FiShoppingBag },
    { name: 'My Orders', href: '/user/orders', icon: FiPackage },
    { name: 'About Us', href: '/about', icon: FiInfo },
    { name: 'Contact Us', href: '/contact', icon: FiMail },
  ];

  return (
    <div
      className={`fixed inset-y-0 left-0 w-64 bg-gray-900 text-white p-6 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out z-50`}
    >
      <button onClick={toggle} className="absolute top-4 right-4 text-gray-400 hover:text-white">
        <FiX size={24} />
      </button>
      <h2 className="text-2xl font-semibold mb-8">Menu</h2>
      <nav>
        <ul>
          {sidebarLinks.map(link => (
            <li key={link.name} className="mb-4">
              <Link
                href={link.href}
                className="flex items-center p-2 rounded-lg hover:bg-gray-800 transition-colors"
                onClick={toggle}
              >
                <link.icon className="mr-3" size={20} />
                <span>{link.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
} 