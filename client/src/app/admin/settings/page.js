"use client";

import { useState } from "react";
import { FiSave, FiUser, FiShield, FiSettings } from "react-icons/fi";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Admin Settings</h1>
        <p className="text-gray-600">
          Configure system settings, manage users, and update security preferences.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b">
        <button
          className={`px-4 py-2 font-semibold rounded-t-lg ${
            activeTab === "general"
              ? "bg-white text-blue-600 border-t border-l border-r border-gray-200"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("general")}
        >
          <FiSettings className="inline mr-2" /> General
        </button>
        <button
          className={`px-4 py-2 font-semibold rounded-t-lg ${
            activeTab === "users"
              ? "bg-white text-blue-600 border-t border-l border-r border-gray-200"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("users")}
        >
          <FiUser className="inline mr-2" /> Users
        </button>
        <button
          className={`px-4 py-2 font-semibold rounded-t-lg ${
            activeTab === "security"
              ? "bg-white text-blue-600 border-t border-l border-r border-gray-200"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => setActiveTab("security")}
        >
          <FiShield className="inline mr-2" /> Security
        </button>
      </div>

      {/* Tab Content */}
      <div className="bg-white shadow rounded-b-xl p-6">
        {activeTab === "general" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Site Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600">Site Name</label>
                <input
                  type="text"
                  placeholder="My E-Commerce"
                  className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-600">Site Logo URL</label>
                <input
                  type="text"
                  placeholder="https://example.com/logo.png"
                  className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <FiSave /> Save Settings
            </button>
          </div>
        )}

        {activeTab === "users" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">User Roles & Permissions</h2>
            <p className="text-gray-600">
              Assign roles and manage access for Admins, Managers, Sellers, and Staff.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600">User Email</label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-600">Role</label>
                <select className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Admin</option>
                  <option>Manager</option>
                  <option>Seller</option>
                  <option>Support</option>
                  <option>Finance</option>
                </select>
              </div>
            </div>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <FiSave /> Update User
            </button>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Security Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600">Two-Factor Authentication</label>
                <select className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Enabled</option>
                  <option>Disabled</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-600">Password Policy</label>
                <select className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Strong</option>
                  <option>Medium</option>
                  <option>Weak</option>
                </select>
              </div>
            </div>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <FiSave /> Save Security Settings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}