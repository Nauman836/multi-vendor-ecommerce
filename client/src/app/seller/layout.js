"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    FiHome,
    FiBox,
    FiShoppingCart,
    FiLayers,
    FiUsers,
    FiBarChart2,
    FiSettings,
    FiMenu,
    FiX,
} from "react-icons/fi";

const navLinks = [
    { name: "Dashboard", href: "/seller", icon: FiHome },
    { name: "Products", href: "/seller/products", icon: FiBox },
    { name: "Orders", href: "/seller/orders", icon: FiShoppingCart },
    { name: "Inventory", href: "/seller/inventory", icon: FiLayers },
    { name: "Customers", href: "/seller/customers", icon: FiUsers },
    { name: "Analytics", href: "/seller/analytics", icon: FiBarChart2 },
    { name: "Settings", href: "/seller/settings", icon: FiSettings },
];

export default function SellerLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    const NavLink = ({ link }) => {
        const isDashboard = link.href === "/seller";
        const isActive = isDashboard
            ? pathname === "/seller"
            : pathname.startsWith(link.href);

        return (
            <Link
                href={link.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 p-3 rounded-lg transition ${isActive
                        ? "bg-blue-500 text-white font-semibold"
                        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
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
                <div className="p-4 text-2xl font-bold text-blue-600">Seller Panel</div>
                <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
                    {navLinks.map((link) => (
                        <NavLink key={link.name} link={link} />
                    ))}
                </nav>
            </aside>

            {/* Sidebar (mobile drawer) */}
            {sidebarOpen && (
                <motion.aside
                    initial={{ x: -250 }}
                    animate={{ x: 0 }}
                    exit={{ x: -250 }}
                    className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg z-50 md:hidden"
                >
                    <div className="flex items-center justify-between p-4 border-b">
                        <span className="text-xl font-bold text-blue-600">Seller Panel</span>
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
                    <span className="font-bold text-blue-600">Seller Panel</span>
                </header>

                {/* Page Content (scrollable) */}
                <main className="flex-1 p-4 md:p-6 overflow-y-auto">{children}</main>
            </div>
        </div>
    );
}