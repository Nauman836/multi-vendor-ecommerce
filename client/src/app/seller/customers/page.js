"use client";

import { FiEye, FiMessageSquare, FiUserX, FiUserCheck } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const customers = [
  {
    id: "CUST-001",
    name: "John Doe",
    email: "john@example.com",
    orders: 12,
    spend: "$1,250",
    status: "Active",
  },
  {
    id: "CUST-002",
    name: "Sarah Khan",
    email: "sarah@example.com",
    orders: 5,
    spend: "$420",
    status: "Blocked",
  },
  {
    id: "CUST-003",
    name: "Michael Lee",
    email: "michael@example.com",
    orders: 20,
    spend: "$3,560",
    status: "Active",
  },
  {
    id: "CUST-004",
    name: "Ayesha Malik",
    email: "ayesha@example.com",
    orders: 8,
    spend: "$980",
    status: "Active",
  },
];

export default function SellerCustomers() {
  const handleAction = (action, customer) => {
    toast.success(`${action} → ${customer.name}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
        <p className="text-gray-600">Manage your customer base.</p>
      </div>

      {/* Customers Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Customer ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Orders</th>
              <th className="px-6 py-3">Total Spend</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map((customer, idx) => (
              <motion.tr
                key={customer.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium text-gray-800">
                  {customer.id}
                </td>
                <td className="px-6 py-4">{customer.name}</td>
                <td className="px-6 py-4">{customer.email}</td>
                <td className="px-6 py-4">{customer.orders}</td>
                <td className="px-6 py-4 font-semibold">{customer.spend}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-medium ${customer.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                      }`}
                  >
                    {customer.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-center gap-3">
                  <button
                    onClick={() => handleAction("View", customer)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <FiEye />
                  </button>
                  {customer.status === "Active" ? (
                    <button
                      onClick={() => handleAction("Block", customer)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FiUserX />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAction("Unblock", customer)}
                      className="text-green-500 hover:text-green-700"
                    >
                      <FiUserCheck />
                    </button>
                  )}
                  <button
                    onClick={() => handleAction("Message", customer)}
                    className="text-indigo-500 hover:text-indigo-700"
                  >
                    <FiMessageSquare />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}