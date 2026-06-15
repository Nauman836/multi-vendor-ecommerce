"use client";

import { useState } from "react";
import {
    FiDownload,
    FiTrendingUp,
    FiShoppingBag,
    FiUsers,
    FiDollarSign,
} from "react-icons/fi";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

// Dummy sales data (later will come from backend)
const salesData = [
    { month: "Jan", sales: 120000, orders: 320 },
    { month: "Feb", sales: 150000, orders: 400 },
    { month: "Mar", sales: 180000, orders: 450 },
    { month: "Apr", sales: 200000, orders: 500 },
    { month: "May", sales: 220000, orders: 520 },
    { month: "Jun", sales: 250000, orders: 600 },
];

const topProducts = [
    { name: "iPhone 15 Pro", sales: 120 },
    { name: "Samsung Galaxy S24", sales: 100 },
    { name: "MacBook Air M3", sales: 80 },
    { name: "Sony Headphones", sales: 65 },
    { name: "Nike Sneakers", sales: 50 },
];

const customerGrowth = [
    { month: "Jan", customers: 150 },
    { month: "Feb", customers: 180 },
    { month: "Mar", customers: 200 },
    { month: "Apr", customers: 230 },
    { month: "May", customers: 260 },
    { month: "Jun", customers: 300 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8B5CF6"];

export default function AdminReportsPage() {
    const [timeframe, setTimeframe] = useState("6m");

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
                    <p className="text-gray-600">Track performance, revenue, and customer insights.</p>
                </div>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                    <FiDownload />
                    Export Report
                </button>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
                    <FiDollarSign className="text-green-500 text-3xl" />
                    <div>
                        <p className="text-gray-500 text-sm">Total Revenue</p>
                        <h2 className="text-xl font-bold">Rs. 1,120,000</h2>
                    </div>
                </div>
                <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
                    <FiShoppingBag className="text-blue-500 text-3xl" />
                    <div>
                        <p className="text-gray-500 text-sm">Total Orders</p>
                        <h2 className="text-xl font-bold">2,800</h2>
                    </div>
                </div>
                <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
                    <FiUsers className="text-purple-500 text-3xl" />
                    <div>
                        <p className="text-gray-500 text-sm">New Customers</p>
                        <h2 className="text-xl font-bold">540</h2>
                    </div>
                </div>
                <div className="bg-white shadow rounded-xl p-5 flex items-center gap-4">
                    <FiTrendingUp className="text-orange-500 text-3xl" />
                    <div>
                        <p className="text-gray-500 text-sm">Conversion Rate</p>
                        <h2 className="text-xl font-bold">12.5%</h2>
                    </div>
                </div>
            </div>

            {/* Sales Chart */}
            <div className="bg-white shadow rounded-xl p-5">
                <h2 className="text-lg font-semibold mb-4">Sales Overview</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="sales" stroke="#0088FE" strokeWidth={3} />
                        <Line type="monotone" dataKey="orders" stroke="#FF8042" strokeWidth={3} />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* Top Products + Customer Growth */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Products */}
                <div className="bg-white shadow rounded-xl p-5">
                    <h2 className="text-lg font-semibold mb-4">Top Selling Products</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={topProducts} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" />
                            <Tooltip />
                            <Bar dataKey="sales" fill="#00C49F" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Customer Growth */}
                <div className="bg-white shadow rounded-xl p-5">
                    <h2 className="text-lg font-semibold mb-4">Customer Growth</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={customerGrowth}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="customers" stroke="#8B5CF6" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Payment Methods Distribution */}
            <div className="bg-white shadow rounded-xl p-5">
                <h2 className="text-lg font-semibold mb-4">Payment Methods Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie data={topProducts} dataKey="sales" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                            {topProducts.map((_, index) => (
                                <Cell key={index} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}