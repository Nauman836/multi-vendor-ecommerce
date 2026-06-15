"use client";

import userStore from "@/store/userStore"; // adjust path if needed
import {
    FiMail,
    FiPhone,
    FiMapPin,
    FiEdit2,
    FiSettings,
    FiLogOut,
} from "react-icons/fi";

export default function ProfilePage() {
    const { user, logout } = userStore();

    if (!user) {
        return (
            <div className="flex items-center justify-center h-screen text-gray-500">
                Please log in to view your profile.
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
            {/* Header */}
            <div className="bg-white shadow rounded-2xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex items-center gap-6">
                    <img
                        src={user.avatar || "https://i.pravatar.cc/150?img=32"}
                        alt="avatar"
                        className="w-24 h-24 rounded-full object-cover border-4 border-indigo-500"
                    />
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                        <p className="text-gray-500">Joined {user.joined || "Recently"}</p>
                    </div>
                </div>
                <button className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-600">
                    <FiEdit2 /> Edit Profile
                </button>
            </div>

            {/* User Info */}
            <section className="bg-white shadow rounded-2xl p-6 grid md:grid-cols-2 gap-6">
                <h2 className="text-xl font-semibold col-span-full border-b pb-2">
                    Personal Information
                </h2>
                <div className="flex items-center gap-3 text-gray-700">
                    <FiMail className="text-indigo-500" /> {user.email}
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                    <FiPhone className="text-indigo-500" /> {user.phone || "Not added"}
                </div>
                <div className="flex items-center gap-3 text-gray-700 col-span-full">
                    <FiMapPin className="text-indigo-500" /> {user.address || "Not set"}
                </div>
            </section>

            {/* Stats */}
            <section className="grid md:grid-cols-3 gap-6">
                <div className="bg-white shadow rounded-2xl p-6 text-center">
                    <p className="text-3xl font-bold text-indigo-600">
                        {user.orders.length}
                    </p>
                    <p className="text-gray-600">Orders</p>
                </div>
                <div className="bg-white shadow rounded-2xl p-6 text-center">
                    <p className="text-3xl font-bold text-indigo-600">
                        {user.wishlist.length}
                    </p>
                    <p className="text-gray-600">Wishlist</p>
                </div>
                <div className="bg-white shadow rounded-2xl p-6 text-center">
                    <p className="text-3xl font-bold text-indigo-600">0</p>
                    <p className="text-gray-600">Reviews</p>
                </div>
            </section>

            {/* Recent Orders */}
            <section className="bg-white shadow rounded-2xl p-6">
                <h2 className="text-xl font-semibold border-b pb-2 mb-4">Recent Orders</h2>
                {user.orders.length > 0 ? (
                    <ul className="divide-y">
                        {user.orders.slice(0, 5).map((order) => (
                            <li
                                key={order.id}
                                className="py-4 flex justify-between items-center"
                            >
                                <div>
                                    <p className="font-semibold">{order.item}</p>
                                    <p className="text-sm text-gray-500">{order.date}</p>
                                </div>
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === "Shipped"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-yellow-100 text-yellow-700"
                                        }`}
                                >
                                    {order.status}
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-gray-500">No recent orders.</p>
                )}
            </section>

            {/* Settings & Logout */}
            <section className="bg-white shadow rounded-2xl p-6 space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">Account</h2>
                <button className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg">
                    <span className="flex items-center gap-2 text-gray-700">
                        <FiSettings /> Account Settings
                    </span>
                    <FiEdit2 className="text-gray-500" />
                </button>
                <button onClick={logout} className="w-full flex items-center justify-between px-4 py-3 bg-red-50 hover:bg-red-100 rounded-lg text-red-600">
                    <span className="flex items-center gap-2">
                        <FiLogOut /> Logout
                    </span>
                </button>
            </section>
        </div>
    );
}