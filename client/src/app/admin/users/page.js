"use client";

import { useState } from "react";
import { FiSearch, FiEdit2, FiTrash2, FiUserCheck } from "react-icons/fi";

export default function AdminUsersPage() {
    const [search, setSearch] = useState("");

    // Example dummy data (later this will come from API/DB)
    const users = [
        { id: 1, name: "John Doe", email: "john@example.com", status: "Active" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", status: "Suspended" },
        { id: 3, name: "Ali Khan", email: "ali@example.com", status: "Active" },
        { id: 4, name: "Sara Lee", email: "sara@example.com", status: "Pending" },
    ];

    // Filtered users based on search
    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Manage Users</h1>
                    <p className="text-gray-600">View and manage all registered users.</p>
                </div>
                <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">
                    + Add User
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full sm:w-1/2">
                <FiSearch className="absolute left-3 top-3 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search users..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
            </div>

            {/* Users Table */}
            <div className="bg-white shadow-md rounded-xl overflow-x-auto">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                            <th className="p-3">ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="p-3">{user.id}</td>
                                    <td className="p-3 font-medium">{user.name}</td>
                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === "Active"
                                                    ? "bg-green-100 text-green-600"
                                                    : user.status === "Suspended"
                                                        ? "bg-red-100 text-red-600"
                                                        : "bg-yellow-100 text-yellow-600"
                                                }`}
                                        >
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="p-3 flex gap-3">
                                        <button className="text-blue-500 hover:text-blue-700">
                                            <FiEdit2 />
                                        </button>
                                        <button className="text-red-500 hover:text-red-700">
                                            <FiTrash2 />
                                        </button>
                                        <button className="text-green-500 hover:text-green-700">
                                            <FiUserCheck />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="p-3 text-center text-gray-500">
                                    No users found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}