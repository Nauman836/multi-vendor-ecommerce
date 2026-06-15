"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiUser, FiMail, FiLock, FiUserPlus, FiBriefcase } from "react-icons/fi";
import { signup } from "@/services/authService";
import { useState } from "react";

export default function SignupPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isVendor, setIsVendor] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup({
                name,
                email,
                password,
                role: isVendor ? "vendor" : "customer",
            });
            setName("");
            setEmail("");
            setPassword("");
            setIsVendor(false);
        } catch (error) {
            console.error("signup error", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-indigo-50 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8"
            >
                <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
                    Create Account
                </h1>

                <form className="space-y-5" onSubmit={handleSubmit}>
                    {/* Name */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Full Name</label>
                        <div className="relative">
                            <FiUser className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Email</label>
                        <div className="relative">
                            <FiMail className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Password</label>
                        <div className="relative">
                            <FiLock className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="password"
                                placeholder="Create a password"
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Become a Seller */}
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            id="isVendor"
                            checked={isVendor}
                            onChange={(e) => setIsVendor(e.target.checked)}
                            className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                        <label htmlFor="isVendor" className="flex items-center space-x-1 text-sm text-gray-700 cursor-pointer">
                            <FiBriefcase className="text-gray-500" />
                            <span>Create a Seller Account</span>
                        </label>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        <FiUserPlus />
                        <span>Sign Up</span>
                    </button>
                </form>

                {/* Footer */}
                <p className="text-sm text-center mt-6 text-gray-600">
                    Already have an account?{" "}
                    <Link href="/login" className="text-indigo-600 hover:underline">
                        Login
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}