"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiMail, FiSend } from "react-icons/fi";

export default function ForgotPasswordPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-pink-50 px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8"
            >
                <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
                    Reset Password
                </h1>

                <p className="text-sm text-gray-600 text-center mb-6">
                    Enter your email address below and we’ll send you a link to reset your
                    password.
                </p>

                <form className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Email</label>
                        <div className="relative">
                            <FiMail className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <button className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
                        <FiSend />
                        <span>Send Reset Link</span>
                    </button>
                </form>

                {/* Footer */}
                <p className="text-sm text-center mt-6 text-gray-600">
                    Remembered your password?{" "}
                    <Link href="/login" className="text-indigo-600 hover:underline">
                        Login
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}