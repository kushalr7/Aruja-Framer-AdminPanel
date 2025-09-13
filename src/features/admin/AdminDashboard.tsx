import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, BarChart, Bar
} from 'recharts';
import { getAppName } from "../../utils/envUtils";


interface DashboardCard {
  icon: string;
  title: string;
  value: string;
  subtitle: string;
  color?: string;
}

const cards: DashboardCard[] = [
  {
    icon: '👥',
    title: 'Active Farmers',
    value: '7,230',
    subtitle: 'Monthly growth: +430',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: '🛒',
    title: 'Orders',
    value: '1,230',
    subtitle: 'Completed: 1,100',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: '💰',
    title: 'Revenue',
    value: '₹4,95,000',
    subtitle: 'This month',
    color: 'bg-yellow-100 text-yellow-700',
  },
  {
    icon: '📩',
    title: 'Advisory Reach',
    value: '12,500',
    subtitle: 'Sent this month',
    color: 'bg-indigo-100 text-indigo-700',
  },
  {
    icon: '📦',
    title: 'Inventory Low',
    value: '7',
    subtitle: 'Products below threshold',
    color: 'bg-red-100 text-red-700',
  },
  {
    icon: '❓',
    title: 'Farmer Queries',
    value: '150',
    subtitle: 'Pending replies: 23',
    color: 'bg-purple-100 text-purple-700',
  }
  ,
  {
    icon: '🌾',
    title: 'Top Crop Advisory',
    value: 'Wheat',
    subtitle: 'Views: 2,300',
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: '📈',
    title: 'Most Sold Product',
    value: 'Hybrid Maize Seeds',
    subtitle: 'Sales: 580',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    icon: '🗺️',
    title: 'Top District',
    value: 'Nashik',
    subtitle: 'Revenue: ₹1,20,000',
    color: 'bg-cyan-100 text-cyan-700',
  },
  {
    icon: '💬',
    title: 'Support Tickets',
    value: '32',
    subtitle: 'Avg response: 2h',
    color: 'bg-fuchsia-100 text-fuchsia-700',
  },
  {
    icon: '🔔',
    title: 'Push Open Rate',
    value: '38%',
    subtitle: 'Advisory notifications',
    color: 'bg-lime-100 text-lime-700',
  },
  {
    icon: '🧑‍🌾',
    title: 'New App Installs',
    value: '1,120',
    subtitle: 'This month',
    color: 'bg-teal-100 text-teal-700',
  },
];


// Revenue & Users Chart Data
const revenueData = [
  { name: 'Jan', Revenue: 150000, Users: 1200 },
  { name: 'Feb', Revenue: 180000, Users: 1400 },
  { name: 'Mar', Revenue: 220000, Users: 1700 },
  { name: 'Apr', Revenue: 260000, Users: 1900 },
  { name: 'May', Revenue: 300000, Users: 2100 },
  { name: 'Jun', Revenue: 375000, Users: 2450 },
  { name: 'Jul', Revenue: 495000, Users: 2750 },
];

// Orders by Category (Bar Chart)
const ordersCategoryData = [
  { category: 'Seeds', orders: 400 },
  { category: 'Fertilizers', orders: 320 },
  { category: 'Pesticides', orders: 210 },
  { category: 'Tools', orders: 180 },
  { category: 'Others', orders: 120 },
];

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen p-5 lg:p-8 bg-gray-50 dark:bg-zinc-900">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div>
          <h1 className="text-2xl font-bold text-primary mb-2">{getAppName()} Admin Analytics</h1>
          <p className="text-gray-700 dark:text-gray-300 text-base">
            Welcome back! Here’s a real-time overview of key metrics.
          </p>
        </div>
        {/* Date Filter Placeholder */}
        <div className="flex gap-2">
          <input type="month" className="border rounded-lg p-2 text-sm dark:bg-zinc-800 dark:border-zinc-700" />
          <button className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Filter
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 mb-10">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow flex flex-col gap-1 ${card.color} dark:bg-zinc-800`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{card.icon}</span>
              <span className="font-semibold text-base">{card.title}</span>
            </div>
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-xs text-gray-500">{card.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Revenue & Users Growth Chart */}
        <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-3 text-primary">Revenue & User Growth (Monthly)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="Revenue" stroke="#2563eb" strokeWidth={3} activeDot={{ r: 7 }} />
              <Line yAxisId="right" type="monotone" dataKey="Users" stroke="#f59e42" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Orders by Category Chart */}
        <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-3 text-primary">Orders by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={ordersCategoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Advisory Reach & Farmer Queries Section */}
      <div className="bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-md mb-8">
        <h3 className="text-lg font-semibold mb-4 text-primary">Advisory & Farmer Interactions</h3>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <p className="text-sm text-gray-700 mb-2">Advisory sent this month: <span className="font-bold text-indigo-700">12,500</span></p>
            <p className="text-sm text-gray-700 mb-2">Top Crops Advised: <span className="font-medium">Wheat, Paddy, Cotton</span></p>
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-700 mb-2">Total farmer queries: <span className="font-bold text-purple-700">150</span></p>
            <p className="text-sm text-gray-700">Pending replies: <span className="font-bold text-red-700">23</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;