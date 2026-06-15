"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const mockSuggestions = ["Shoes", "Headphones", "Smartphones", "Watches"];

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const [focus, setFocus] = useState(false);
    const router = useRouter();

    const filtered = mockSuggestions.filter((s) =>
        s.toLowerCase().includes(query.toLowerCase())
    );

    const handleSearch = (q) => {
        if (!q) return;
        router.push(`/search?query=${encodeURIComponent(q)}`);
        setFocus(false);
    };

    return (
        <div className="relative w-full max-w-lg">
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm">
                <FiSearch className="text-gray-500 mr-2" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
                    onFocus={() => setFocus(true)}
                    onBlur={() => setTimeout(() => setFocus(false), 200)}
                    placeholder="Search for products..."
                    className="flex-1 bg-transparent outline-none text-sm"
                />
                <button
                    onClick={() => handleSearch(query)}
                    className="ml-2 bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 transition text-sm"
                >
                    Search
                </button>
            </div>

            {/* Suggestions */}
            <AnimatePresence>
                {focus && filtered.length > 0 && (
                    <motion.ul
                        className="absolute mt-2 w-full bg-white rounded-lg shadow-lg border divide-y z-20"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                    >
                        {filtered.map((s, i) => (
                            <li
                                key={i}
                                className="px-4 py-2 hover:bg-indigo-50 cursor-pointer text-sm"
                                onClick={() => handleSearch(s)}
                            >
                                {s}
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}