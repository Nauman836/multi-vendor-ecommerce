"use client";

import { useState } from "react";
import {
    FiSearch,
    FiEye,
    FiEdit2,
    FiTrash2,
    FiPlusCircle,
} from "react-icons/fi";

export default function AdminProductsPage() {
    const [search, setSearch] = useState("");

    // Dummy product data (later from backend)
    const products = [
        {
            id: 201,
            name: "iPhone 15 Pro",
            seller: "TechWorld",
            price: 285000,
            stock: 25,
            status: "Active",
        },
        {
            id: 202,
            name: "Nike Air Max Shoes",
            seller: "FashionHub",
            price: 18000,
            stock: 120,
            status: "Active",
        },
        {
            id: 203,
            name: "LED Smart TV 55 inch",
            seller: "HomeMart",
            price: 95000,
            stock: 0,
            status: "Out of Stock",
        },
        {
            id: 204,
            name: "Gaming Laptop RTX 4070",
            seller: "GameStore",
            price: 350000,
            stock: 15,
            status: "Disabled",
        },
    ];

    const filteredProducts = products.filter(
        (product) =>
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.seller.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Manage Products
                    </h1>
                    <p className="text-gray-600">
                        View, edit, and manage products listed by sellers.
                    </p>
                </div>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                    <FiPlusCircle />
                    Add Product
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search products by name or seller..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>

            {/* Products Table */}
            <div className="bg-white shadow-md rounded-xl overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                            <th className="p-3">ID</th>
                            <th className="p-3">Product</th>
                            <th className="p-3">Seller</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Stock</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="p-3">{product.id}</td>
                                    <td className="p-3 font-medium text-gray-800">
                                        {product.name}
                                    </td>
                                    <td className="p-3">{product.seller}</td>
                                    <td className="p-3 font-semibold">
                                        Rs. {product.price.toLocaleString()}
                                    </td>
                                    <td className="p-3">{product.stock}</td>
                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${product.status === "Active"
                                                    ? "bg-green-100 text-green-600"
                                                    : product.status === "Out of Stock"
                                                        ? "bg-yellow-100 text-yellow-600"
                                                        : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="p-3 flex gap-3">
                                        <button
                                            className="text-blue-500 hover:text-blue-700"
                                            title="View Product"
                                        >
                                            <FiEye />
                                        </button>
                                        <button
                                            className="text-indigo-500 hover:text-indigo-700"
                                            title="Edit Product"
                                        >
                                            <FiEdit2 />
                                        </button>
                                        <button
                                            className="text-red-500 hover:text-red-700"
                                            title="Delete Product"
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="p-3 text-center text-gray-500">
                                    No products found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}