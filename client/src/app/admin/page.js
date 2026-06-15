"use client";

import { motion } from "framer-motion";
import {
    FiUsers,
    FiBriefcase,
    FiShoppingCart,
    FiDollarSign,
    FiAlertCircle,
} from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminDashboard() {
    const stats = [
        { title: "Total Users", value: "12,540", icon: <FiUsers className="text-blue-500 text-2xl" /> },
        { title: "Total Sellers", value: "1,230", icon: <FiBriefcase className="text-green-500 text-2xl" /> },
        { title: "Orders", value: "35,820", icon: <FiShoppingCart className="text-indigo-500 text-2xl" /> },
        { title: "Revenue", value: "$452,000", icon: <FiDollarSign className="text-purple-500 text-2xl" /> },
        { title: "Disputes", value: "128", icon: <FiAlertCircle className="text-red-500 text-2xl" /> },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
                <p className="text-gray-600">Monitor users, sellers, orders, and finances.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <Card>
                            <CardContent className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">{stat.title}</p>
                                    <h3 className="text-xl font-bold">{stat.value}</h3>
                                </div>
                                {stat.icon}
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Placeholder for charts / graphs */}
            <div className="bg-white rounded-2xl shadow-md p-6">
                <h2 className="text-lg font-semibold mb-4">Site-wide Analytics</h2>
                <p className="text-gray-600">Charts and reports will go here (Phase 2/3).</p>
            </div>
        </div>
    );
}