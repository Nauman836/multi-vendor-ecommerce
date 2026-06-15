"use client";

import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import SearchBar from "../searchbar/SearchBar";

export default function MobileSidebar({ onClose }) {
    return (
        <motion.div
            className="fixed inset-0 z-50 flex"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
        >
            {/* Sidebar */}
            <div className="w-72 bg-white h-full shadow-lg flex flex-col p-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-indigo-600">Menu</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-600 hover:text-indigo-600"
                    >
                        <FiX size={22} />
                    </button>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <SearchBar />
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col space-y-3">
                    <a href="/" className="text-gray-700 hover:text-indigo-600">
                        Home
                    </a>
                    <a href="/search" className="text-gray-700 hover:text-indigo-600">
                        Shop
                    </a>
                    <a href="/cart" className="text-gray-700 hover:text-indigo-600">
                        Cart
                    </a>
                    <a href="/auth/login" className="text-gray-700 hover:text-indigo-600">
                        Login
                    </a>
                </nav>
            </div>

            {/* Overlay */}
            <motion.div
                className="flex-1 bg-black/40"
                onClick={onClose}
                aria-hidden="true"
            />
        </motion.div>
    );
}