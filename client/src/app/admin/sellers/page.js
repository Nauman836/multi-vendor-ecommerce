"use client";

import { useState } from "react";
import {
    FiSearch,
    FiCheckCircle,
    FiXCircle,
    FiEye,
    FiTrash2,
} from "react-icons/fi";

export default function AdminSellersPage() {
    const [search, setSearch] = useState("");

    // Dummy seller data (later from backend)
    const sellers = [
        {
            id: 1,
            name: "TechWorld",
            owner: "Ahmed Khan",
            email: "ahmed@techworld.com",
            status: "Approved",
            products: 120,
        },
        {
            id: 2,
            name: "FashionHub",
            owner: "Sara Ali",
            email: "sara@fashionhub.com",
            status: "Pending",
            products: 50,
        },
        {
            id: 3,
            name: "HomeMart",
            owner: "John Doe",
            email: "john@homemart.com",
            status: "Suspended",
            products: 80,
        },
    ];

    const filteredSellers = sellers.filter(
        (seller) =>
            seller.name.toLowerCase().includes(search.toLowerCase()) ||
            seller.email.toLowerCase().includes(search.toLowerCase()) ||
            seller.owner.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Manage Sellers</h1>
                    <p className="text-gray-600">
                        View, approve, or suspend marketplace sellers.
                    </p>
                </div>
                <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">
                    + Add Seller
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search sellers..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            {/* Sellers Table */}
            <div className="bg-white shadow-md rounded-xl overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                            <th className="p-3">ID</th>
                            <th className="p-3">Store Name</th>
                            <th className="p-3">Owner</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Products</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSellers.length > 0 ? (
                            filteredSellers.map((seller) => (
                                <tr
                                    key={seller.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="p-3">{seller.id}</td>
                                    <td className="p-3 font-semibold text-gray-800">
                                        {seller.name}
                                    </td>
                                    <td className="p-3">{seller.owner}</td>
                                    <td className="p-3">{seller.email}</td>
                                    <td className="p-3">{seller.products}</td>
                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${seller.status === "Approved"
                                                    ? "bg-green-100 text-green-600"
                                                    : seller.status === "Pending"
                                                        ? "bg-yellow-100 text-yellow-600"
                                                        : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {seller.status}
                                        </span>
                                    </td>
                                    <td className="p-3 flex gap-3">
                                        <button
                                            className="text-blue-500 hover:text-blue-700"
                                            title="View Seller"
                                        >
                                            <FiEye />
                                        </button>
                                        <button
                                            className="text-green-500 hover:text-green-700"
                                            title="Approve"
                                        >
                                            <FiCheckCircle />
                                        </button>
                                        <button
                                            className="text-red-500 hover:text-red-700"
                                            title="Reject / Suspend"
                                        >
                                            <FiXCircle />
                                        </button>
                                        <button
                                            className="text-gray-500 hover:text-gray-700"
                                            title="Delete"
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="p-3 text-center text-gray-500">
                                    No sellers found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}