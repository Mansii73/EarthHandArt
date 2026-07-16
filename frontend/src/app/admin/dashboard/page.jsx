'use client';
import { FiDollarSign, FiShoppingCart, FiUsers, FiBox } from 'react-icons/fi';

// Placeholder data - in a real app, this would come from an API
const stats = [
  { name: 'Total Revenue', stat: '$405,091.00', icon: FiDollarSign },
  { name: 'New Orders', stat: '3,241', icon: FiShoppingCart },
  { name: 'Total Products', stat: '87', icon: FiBox },
  { name: 'New Customers', stat: '1,204', icon: FiUsers },
];

function StatCard({ item }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex items-center space-x-4">
      <div className="bg-blue-100 p-3 rounded-full">
        <item.icon className="h-6 w-6 text-blue-600" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 truncate">{item.name}</p>
        <p className="mt-1 text-3xl font-semibold text-gray-900">{item.stat}</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, Admin!</h1>
        <p className="mt-1 text-gray-600">Here's a snapshot of your store's performance.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.name} item={item} />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Placeholder for a chart */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 min-h-[400px] flex items-center justify-center">
          <p className="text-gray-500">Sales data chart will be displayed here.</p>
        </div>

        {/* Placeholder for recent activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <ul className="space-y-4">
            <li className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-full"><FiShoppingCart className="h-5 w-5 text-green-600" /></div>
              <p className="text-sm text-gray-700">New order #1234 placed.</p>
            </li>
            <li className="flex items-center space-x-3">
              <div className="bg-purple-100 p-2 rounded-full"><FiUsers className="h-5 w-5 text-purple-600" /></div>
              <p className="text-sm text-gray-700">New customer signed up.</p>
            </li>
            <li className="flex items-center space-x-3">
              <div className="bg-yellow-100 p-2 rounded-full"><FiBox className="h-5 w-5 text-yellow-600" /></div>
              <p className="text-sm text-gray-700">Product 'Ceramic Vase' stock updated.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
