"use client";

import { useState } from "react";
import {
    FiHome,
    FiLayers,
    FiTag,
    FiGift,
    FiMessageCircle,
    FiPlusCircle,
    FiEdit2,
    FiTrash2,
} from "react-icons/fi";

const tabs = [
    { id: "banners", name: "Banners", icon: FiHome },
    { id: "categories", name: "Categories", icon: FiLayers },
    { id: "offers", name: "Offers", icon: FiTag },
    { id: "campaigns", name: "Campaigns", icon: FiGift },
    { id: "tickets", name: "Support Tickets", icon: FiMessageCircle },
];

export default function ManagerPanelPage() {
    const [activeTab, setActiveTab] = useState("banners");

    // Dummy data
    const banners = [
        { id: 1, title: "Spring Sale", image: "https://via.placeholder.com/200x80" },
        { id: 2, title: "New Arrivals", image: "https://via.placeholder.com/200x80" },
    ];

    const categories = [
        { id: 1, name: "Electronics" },
        { id: 2, name: "Fashion" },
        { id: 3, name: "Home & Kitchen" },
    ];

    const offers = [
        { id: 1, title: "10% off on all electronics", validTill: "2025-09-30" },
        { id: 2, title: "Buy 1 Get 1 Free Shoes", validTill: "2025-10-05" },
    ];

    const tickets = [
        { id: 101, customer: "Ali Raza", subject: "Order delay", status: "Pending" },
        { id: 102, customer: "Sara Khan", subject: "Refund issue", status: "Resolved" },
    ];

    return (
        <div className="space-y-6 lg:m-20 md:m-10 sm:m-5 m-5">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Manager Panel</h1>
                <p className="text-gray-600">
                    Manage website content, banners, categories, marketing campaigns, offers, and support tickets.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 border-b overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`px-4 py-2 font-semibold rounded-t-lg flex items-center gap-2 ${activeTab === tab.id
                                ? "bg-white text-blue-600 border-t border-l border-r border-gray-200"
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <tab.icon /> {tab.name}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="bg-white shadow rounded-b-xl p-6 space-y-6">
                {/* Banners */}
                {activeTab === "banners" && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-semibold">Banners</h2>
                            <button className="px-3 py-1 bg-green-500 text-white rounded-lg flex items-center gap-2 hover:bg-green-600">
                                <FiPlusCircle /> Add Banner
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {banners.map((b) => (
                                <div key={b.id} className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                                    <img src={b.image} alt={b.title} className="w-full h-32 object-cover" />
                                    <div className="p-3 flex justify-between items-center">
                                        <span className="font-medium">{b.title}</span>
                                        <div className="flex gap-2">
                                            <button className="text-blue-500 hover:text-blue-700">
                                                <FiEdit2 />
                                            </button>
                                            <button className="text-red-500 hover:text-red-700">
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Categories */}
                {activeTab === "categories" && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-semibold">Categories</h2>
                            <button className="px-3 py-1 bg-green-500 text-white rounded-lg flex items-center gap-2 hover:bg-green-600">
                                <FiPlusCircle /> Add Category
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {categories.map((c) => (
                                <div key={c.id} className="border rounded-lg p-3 flex justify-between items-center shadow hover:shadow-md transition">
                                    <span>{c.name}</span>
                                    <div className="flex gap-2">
                                        <button className="text-blue-500 hover:text-blue-700">
                                            <FiEdit2 />
                                        </button>
                                        <button className="text-red-500 hover:text-red-700">
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Offers */}
                {activeTab === "offers" && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-semibold">Offers & Discounts</h2>
                            <button className="px-3 py-1 bg-green-500 text-white rounded-lg flex items-center gap-2 hover:bg-green-600">
                                <FiPlusCircle /> Add Offer
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {offers.map((o) => (
                                <div key={o.id} className="border rounded-lg p-3 flex justify-between items-center shadow hover:shadow-md transition">
                                    <div>
                                        <p className="font-medium">{o.title}</p>
                                        <p className="text-gray-500 text-sm">Valid Till: {o.validTill}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="text-blue-500 hover:text-blue-700">
                                            <FiEdit2 />
                                        </button>
                                        <button className="text-red-500 hover:text-red-700">
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Support Tickets */}
                {activeTab === "tickets" && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-semibold">Support Tickets</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
                                        <th className="p-3">Ticket ID</th>
                                        <th className="p-3">Customer</th>
                                        <th className="p-3">Subject</th>
                                        <th className="p-3">Status</th>
                                        <th className="p-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tickets.map((t) => (
                                        <tr key={t.id} className="border-b hover:bg-gray-50 transition">
                                            <td className="p-3 font-medium">{t.id}</td>
                                            <td className="p-3">{t.customer}</td>
                                            <td className="p-3">{t.subject}</td>
                                            <td className="p-3">
                                                <span
                                                    className={`px-2 py-1 rounded-full text-xs font-semibold ${t.status === "Pending"
                                                            ? "bg-yellow-100 text-yellow-600"
                                                            : "bg-green-100 text-green-600"
                                                        }`}
                                                >
                                                    {t.status}
                                                </span>
                                            </td>
                                            <td className="p-3 flex gap-2">
                                                <button className="text-blue-500 hover:text-blue-700">
                                                    <FiEdit2 />
                                                </button>
                                                <button className="text-red-500 hover:text-red-700">
                                                    <FiTrash2 />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}