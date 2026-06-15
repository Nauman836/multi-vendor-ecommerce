"use client";

import { FiPlus, FiEdit2, FiTrash2, FiEye } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const products = [
    {
        id: "P-1001",
        name: "Wireless Headphones",
        category: "Electronics",
        price: "$120",
        stock: 45,
        status: "Active",
    },
    {
        id: "P-1002",
        name: "Nike Running Shoes",
        category: "Footwear",
        price: "$89",
        stock: 0,
        status: "Out of Stock",
    },
    {
        id: "P-1003",
        name: "Smart Watch Series 5",
        category: "Wearables",
        price: "$199",
        stock: 120,
        status: "Active",
    },
    {
        id: "P-1004",
        name: "Leather Wallet",
        category: "Accessories",
        price: "$35",
        stock: 20,
        status: "Inactive",
    },
];

export default function SellerProducts() {
    const handleAction = (action, product) => {
        toast.success(`${action} → ${product.name}`);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Products</h1>
                    <p className="text-gray-600">Manage your store products here.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg shadow hover:opacity-90 transition">
                    <FiPlus />
                    Add Product
                </button>
            </div>

            {/* Products Table */}
            <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
                <table className="min-w-full text-left text-sm">
                    <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3">Product ID</th>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Category</th>
                            <th className="px-6 py-3">Price</th>
                            <th className="px-6 py-3">Stock</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product, idx) => (
                            <motion.tr
                                key={product.id}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="hover:bg-gray-50"
                            >
                                <td className="px-6 py-4 font-medium text-gray-800">
                                    {product.id}
                                </td>
                                <td className="px-6 py-4">{product.name}</td>
                                <td className="px-6 py-4">{product.category}</td>
                                <td className="px-6 py-4 font-semibold">{product.price}</td>
                                <td className="px-6 py-4">{product.stock}</td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-3 py-1 text-xs rounded-full font-medium ${product.status === "Active"
                                                ? "bg-green-100 text-green-600"
                                                : product.status === "Out of Stock"
                                                    ? "bg-red-100 text-red-600"
                                                    : "bg-gray-200 text-gray-600"
                                            }`}
                                    >
                                        {product.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 flex justify-center gap-3">
                                    <button
                                        onClick={() => handleAction("View", product)}
                                        className="text-blue-500 hover:text-blue-700"
                                    >
                                        <FiEye />
                                    </button>
                                    <button
                                        onClick={() => handleAction("Edit", product)}
                                        className="text-yellow-500 hover:text-yellow-700"
                                    >
                                        <FiEdit2 />
                                    </button>
                                    <button
                                        onClick={() => handleAction("Delete", product)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <FiTrash2 />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}