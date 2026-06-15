"use client";

import { motion } from "framer-motion";
import { FiTrendingUp, FiUsers, FiShoppingCart, FiDollarSign } from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 1200, orders: 320 },
  { month: "Feb", sales: 1800, orders: 400 },
  { month: "Mar", sales: 2200, orders: 500 },
  { month: "Apr", sales: 2800, orders: 600 },
  { month: "May", sales: 3500, orders: 750 },
  { month: "Jun", sales: 4200, orders: 820 },
];

const topProducts = [
  { name: "Laptop", sales: 1800 },
  { name: "Shoes", sales: 1200 },
  { name: "Headphones", sales: 900 },
  { name: "T-Shirts", sales: 750 },
  { name: "Smartwatch", sales: 600 },
];

const customerGrowth = [
  { month: "Jan", customers: 120 },
  { month: "Feb", customers: 150 },
  { month: "Mar", customers: 200 },
  { month: "Apr", customers: 300 },
  { month: "May", customers: 400 },
  { month: "Jun", customers: 500 },
];

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6"];

export default function SellerAnalytics() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Analytics</h1>
        <p className="text-gray-600">Track your store’s performance and insights.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: "Total Sales",
            value: "$15,720",
            icon: <FiDollarSign className="text-2xl text-indigo-500" />,
          },
          {
            title: "Orders",
            value: "2,890",
            icon: <FiShoppingCart className="text-2xl text-green-500" />,
          },
          {
            title: "Customers",
            value: "1,250",
            icon: <FiUsers className="text-2xl text-blue-500" />,
          },
          {
            title: "Growth",
            value: "+32%",
            icon: <FiTrendingUp className="text-2xl text-emerald-500" />,
          },
        ].map((kpi, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-500 text-sm">{kpi.title}</p>
              <h3 className="text-xl font-bold">{kpi.value}</h3>
            </div>
            {kpi.icon}
          </motion.div>
        ))}
      </div>

      {/* Sales Performance Line Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-lg font-semibold mb-4">Sales Performance</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2} />
            <Line type="monotone" dataKey="orders" stroke="#22c55e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Customer Growth + Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Growth */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Customer Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={customerGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="customers" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4">Top Selling Products</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={topProducts}
                dataKey="sales"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {topProducts.map((_, idx) => (
                  <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}