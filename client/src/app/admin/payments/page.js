"use client";

import { useState } from "react";
import {
    FiSearch,
    FiEye,
    FiCheckCircle,
    FiXCircle,
    FiDownload,
} from "react-icons/fi";

export default function AdminPaymentsPage() {
    const [search, setSearch] = useState("");

    // Dummy transactions (later from backend)
    const transactions = [
        {
            id: "TXN-1001",
            orderId: "ORD-501",
            customer: "Ali Raza",
            amount: 285000,
            method: "Credit Card",
            status: "Completed",
            date: "2025-09-01",
        },
        {
            id: "TXN-1002",
            orderId: "ORD-502",
            customer: "Sarah Khan",
            amount: 18000,
            method: "JazzCash",
            status: "Refund Pending",
            date: "2025-09-02",
        },
        {
            id: "TXN-1003",
            orderId: "ORD-503",
            customer: "John Smith",
            amount: 95000,
            method: "Bank Transfer",
            status: "Failed",
            date: "2025-09-03",
        },
        {
            id: "TXN-1004",
            orderId: "ORD-504",
            customer: "Ahmed Ali",
            amount: 350000,
            method: "PayPal",
            status: "Completed",
            date: "2025-09-04",
        },
    ];

    const filteredTransactions = transactions.filter(
        (txn) =>
            txn.id.toLowerCase().includes(search.toLowerCase()) ||
            txn.customer.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Payments & Refunds
                    </h1>
                    <p className="text-gray-600">
                        Manage transactions, verify payments, and process refund requests.
                    </p>
                </div>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                    <FiDownload />
                    Export CSV
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search by transaction ID or customer..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>

            {/* Transactions Table */}
            <div className="bg-white shadow-md rounded-xl overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                            <th className="p-3">Txn ID</th>
                            <th className="p-3">Order ID</th>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Method</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTransactions.length > 0 ? (
                            filteredTransactions.map((txn) => (
                                <tr
                                    key={txn.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="p-3 font-medium">{txn.id}</td>
                                    <td className="p-3">{txn.orderId}</td>
                                    <td className="p-3">{txn.customer}</td>
                                    <td className="p-3 font-semibold">
                                        Rs. {txn.amount.toLocaleString()}
                                    </td>
                                    <td className="p-3">{txn.method}</td>
                                    <td className="p-3">{txn.date}</td>
                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${txn.status === "Completed"
                                                    ? "bg-green-100 text-green-600"
                                                    : txn.status === "Refund Pending"
                                                        ? "bg-yellow-100 text-yellow-600"
                                                        : "bg-red-100 text-red-600"
                                                }`}
                                        >
                                            {txn.status}
                                        </span>
                                    </td>
                                    <td className="p-3 flex gap-3">
                                        <button
                                            className="text-blue-500 hover:text-blue-700"
                                            title="View Details"
                                        >
                                            <FiEye />
                                        </button>
                                        {txn.status === "Refund Pending" && (
                                            <>
                                                <button
                                                    className="text-green-500 hover:text-green-700"
                                                    title="Approve Refund"
                                                >
                                                    <FiCheckCircle />
                                                </button>
                                                <button
                                                    className="text-red-500 hover:text-red-700"
                                                    title="Reject Refund"
                                                >
                                                    <FiXCircle />
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="p-3 text-center text-gray-500">
                                    No transactions found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}