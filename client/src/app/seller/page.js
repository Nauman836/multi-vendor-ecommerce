"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FiBox, FiShoppingCart, FiUsers, FiBarChart2 } from "react-icons/fi";
import { motion } from "framer-motion";

const stats = [
    {
        name: "Total Products",
        value: "245",
        icon: FiBox,
        color: "bg-blue-100 text-blue-600",
    },
    {
        name: "Orders This Month",
        value: "1,230",
        icon: FiShoppingCart,
        color: "bg-green-100 text-green-600",
    },
    {
        name: "Active Customers",
        value: "890",
        icon: FiUsers,
        color: "bg-purple-100 text-purple-600",
    },
    {
        name: "Revenue",
        value: "$32,400",
        icon: FiBarChart2,
        color: "bg-yellow-100 text-yellow-600",
    },
];

export default function SellerDashboard() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-600">Overview of your store performance.</p>
            </div>

            {/* Stats */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <Card className="shadow-md hover:shadow-lg transition rounded-2xl">
                            <CardContent className="flex items-center p-5">
                                <div
                                    className={`p-3 rounded-full ${stat.color} flex items-center justify-center`}
                                >
                                    <stat.icon size={24} />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm text-gray-500">{stat.name}</p>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        {stat.value}
                                    </h2>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-md rounded-2xl">
                    <CardContent className="p-5">
                        <h2 className="text-lg font-semibold text-gray-700 mb-4">
                            Sales Overview
                        </h2>
                        <div className="h-64 flex items-center justify-center text-gray-400">
                            [📊 Chart Placeholder]
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-md rounded-2xl">
                    <CardContent className="p-5">
                        <h2 className="text-lg font-semibold text-gray-700 mb-4">
                            Top Products
                        </h2>
                        <div className="space-y-3">
                            {["Product A", "Product B", "Product C"].map((product, i) => (
                                <div
                                    key={i}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                    <span>{product}</span>
                                    <span className="font-semibold text-gray-700">
                                        ${Math.floor(Math.random() * 500) + 100}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}