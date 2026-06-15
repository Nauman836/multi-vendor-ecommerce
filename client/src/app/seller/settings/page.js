"use client";

import { motion } from "framer-motion";
import { FiUser, FiShoppingBag, FiCreditCard, FiLock } from "react-icons/fi";

export default function SellerSettings() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-gray-600">Manage your account, store, and security preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-md rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center space-x-3">
            <FiUser className="text-indigo-500 text-2xl" />
            <h2 className="text-lg font-semibold">Profile Settings</h2>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-400"
            />
            <button className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">
              Save Changes
            </button>
          </div>
        </motion.div>

        {/* Store Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-md rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center space-x-3">
            <FiShoppingBag className="text-green-500 text-2xl" />
            <h2 className="text-lg font-semibold">Store Preferences</h2>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Store Name"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-green-400"
            />
            <select className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-green-400">
              <option>Currency: USD</option>
              <option>Currency: PKR</option>
              <option>Currency: EUR</option>
              <option>Currency: GBP</option>
            </select>
            <select className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-green-400">
              <option>Language: English</option>
              <option>Language: Urdu</option>
              <option>Language: Hindi</option>
              <option>Language: Arabic</option>
            </select>
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
              Save Preferences
            </button>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-md rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center space-x-3">
            <FiCreditCard className="text-blue-500 text-2xl" />
            <h2 className="text-lg font-semibold">Payment Methods</h2>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Bank Account Number"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              placeholder="PayPal Email"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              placeholder="Stripe API Key"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-400"
            />
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Update Payment Info
            </button>
          </div>
        </motion.div>

        {/* Security Settings */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-md rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center space-x-3">
            <FiLock className="text-red-500 text-2xl" />
            <h2 className="text-lg font-semibold">Security</h2>
          </div>
          <div className="space-y-3">
            <input
              type="password"
              placeholder="Current Password"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-red-400"
            />
            <input
              type="password"
              placeholder="New Password"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-red-400"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-red-400"
            />
            <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
              Change Password
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}