"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";
import { useState } from "react";
import { login } from "@/services/authService";
import useStore from "@/store/userStore";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const router = useRouter();
    const setUser = useStore((state) => state.setUser);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = await login(email, password);
            setUser(data.user, data.accessToken);

            router.push("/profile");
        } catch (error) {
            console.error("login error", error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8"
            >
                <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
                    Welcome Back
                </h1>

                <form className="space-y-5" onSubmit={handleSubmit}>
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
                                placeholder="Enter your password"
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <Link
                            href="/forgot-password"
                            className="text-sm text-indigo-600 hover:underline"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                    >
                        <FiLogIn />
                        <span>Login</span>
                    </button>
                </form>

                {/* Footer */}
                <p className="text-sm text-center mt-6 text-gray-600">
                    Don’t have an account?{" "}
                    <Link href="/signup" className="text-indigo-600 hover:underline">
                        Sign up
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}