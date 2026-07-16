"use client";
import '@/app/globals.css';
import SideBarAdmin from '@/components/SideBarAdmin';
import { useRouter } from 'next/navigation';

export default function AdminLayout({ children }) {
  const router = useRouter();


  return (
    <div className="min-h-screen bg-gray-50">
  {/* Navbar removed to avoid duplicate rendering */}
      <div className='flex pt-16'>
        <SideBarAdmin />
        <main className='flex-grow p-4 sm:p-6 lg:p-8'>
          {children}
        </main>
      </div>
    </div>
  )
}