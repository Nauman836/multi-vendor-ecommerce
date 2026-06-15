"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    FiHome,
    FiUsers,
    FiShoppingCart,
    FiDollarSign,
    FiBarChart2,
    FiSettings,
    FiMenu,
    FiX,
    FiBriefcase,
} from "react-icons/fi";

const navLinks = [
    { name: "Dashboard", href: "/admin", icon: FiHome },
    { name: "Users", href: "/admin/users", icon: FiUsers },
    { name: "Sellers", href: "/admin/sellers", icon: FiBriefcase },
    { name: "Orders", href: "/admin/orders", icon: FiShoppingCart },
    { name: "Payments", href: "/admin/payments", icon: FiDollarSign },
    { name: "Analytics", href: "/admin/analytics", icon: FiBarChart2 },
    { name: "Settings", href: "/admin/settings", icon: FiSettings },
];

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    const NavLink = ({ link }) => {
        const isDashboard = link.href === "/admin";
        const isActive = isDashboard
            ? pathname === "/admin"
            : pathname.startsWith(link.href);

        return (
            <Link
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-lg transition ${isActive
                        ? "bg-purple-500 text-white font-semibold"
                        : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                    }`}
            >
                <link.icon />
                {link.name}
            </Link>
        );
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar (desktop, fixed) */}
            <aside className="hidden md:flex fixed top-0 left-0 h-screen w-64 bg-white shadow-lg flex-col">
                <div className="p-4 text-2xl font-bold text-purple-600">
                    Admin Panel
                </div>
                <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
                    {navLinks.map((link) => (
                        <NavLink key={link.name} link={link} />
                    ))}
                </nav>
            </aside>

            {/* Sidebar (mobile, overlay) */}
            {sidebarOpen && (
                <motion.aside
                    initial={{ x: -250 }}
                    animate={{ x: 0 }}
                    exit={{ x: -250 }}
                    className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-50 md:hidden"
                >
                    <div className="flex items-center justify-between p-4 border-b">
                        <span className="text-xl font-bold text-purple-600">
                            Admin Panel
                        </span>
                        <button onClick={() => setSidebarOpen(false)}>
                            <FiX size={24} />
                        </button>
                    </div>
                    <nav className="px-2 py-4 space-y-1">
                        {navLinks.map((link) => (
                            <NavLink key={link.name} link={link} />
                        ))}
                    </nav>
                </motion.aside>
            )}

            {/* Main content (with left margin for sidebar) */}
            <div className="flex-1 flex flex-col md:ml-64">
                {/* Topbar (mobile only) */}
                <header className="md:hidden flex items-center justify-between p-4 bg-white shadow">
                    <button onClick={() => setSidebarOpen(true)}>
                        <FiMenu size={24} />
                    </button>
                    <span className="font-bold text-purple-600">Admin Panel</span>
                </header>

                {/* Page Content (scrollable) */}
                <main className="flex-1 p-4 md:p-6 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}