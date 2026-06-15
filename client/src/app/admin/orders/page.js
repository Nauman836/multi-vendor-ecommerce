"use client";

import { useState } from "react";
import {
    FiSearch,
    FiEye,
    FiCheckCircle,
    FiXCircle,
    FiTruck,
} from "react-icons/fi";

export default function AdminOrdersPage() {
    const [search, setSearch] = useState("");

    // Dummy orders data (later will come from backend)
    const orders = [
        {
            id: 101,
            customer: "Ali Khan",
            email: "ali@example.com",
            amount: 2500,
            status: "Pending",
            date: "2025-09-10",
        },
        {
            id: 102,
            customer: "Sara Lee",
            email: "sara@example.com",
            amount: 4999,
            status: "Shipped",
            date: "2025-09-11",
        },
        {
            id: 103,
            customer: "John Doe",
            email: "john@example.com",
            amount: 899,
            status: "Delivered",
            date: "2025-09-09",
        },
        {
            id: 104,
            customer: "Maria Smith",
            email: "maria@example.com",
            amount: 1500,
            status: "Cancelled",
            date: "2025-09-12",
        },
    ];

    const filteredOrders = orders.filter(
        (order) =>
            order.customer.toLowerCase().includes(search.toLowerCase()) ||
            order.email.toLowerCase().includes(search.toLowerCase()) ||
            order.id.toString().includes(search)
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Manage Orders</h1>
                    <p className="text-gray-600">
                        View, track, and update customer orders.
                    </p>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search orders by ID, customer, or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            {/* Orders Table */}
            <div className="bg-white shadow-md rounded-xl overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                            <th className="p-3">Order ID</th>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <tr
                                    key={order.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="p-3 font-semibold">{order.id}</td>
                                    <td className="p-3">{order.customer}</td>
                                    <td className="p-3">{order.email}</td>
                                    <td className="p-3 font-medium text-gray-800">
                                        Rs. {order.amount.toLocaleString()}
                                    </td>
                                    <td className="p-3">{order.date}</td>
                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === "Pending"
                                                    ? "bg-yellow-100 text-yellow-600"
                                                    : order.status === "Shipped"
                                                        ? "bg-blue-100 text-blue-600"
                                                        : order.status === "Delivered"
                                                            ? "bg-green-100 text-green-600"
                                                            : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-3 flex gap-3">
                                        <button
                                            className="text-blue-500 hover:text-blue-700"
                                            title="View Order"
                                        >
                                            <FiEye />
                                        </button>
                                        {order.status === "Pending" && (
                                            <button
                                                className="text-green-500 hover:text-green-700"
                                                title="Mark as Shipped"
                                            >
                                                <FiTruck />
                                            </button>
                                        )}
                                        {order.status !== "Cancelled" && (
                                            <button
                                                className="text-red-500 hover:text-red-700"
                                                title="Cancel Order"
                                            >
                                                <FiXCircle />
                                            </button>
                                        )}
                                        {order.status === "Shipped" && (
                                            <button
                                                className="text-green-500 hover:text-green-700"
                                                title="Mark as Delivered"
                                            >
                                                <FiCheckCircle />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="p-3 text-center text-gray-500">
                                    No orders found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}