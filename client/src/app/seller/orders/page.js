"use client";

import { FiEye, FiEdit2, FiXCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const orders = [
  {
    id: "ORD-2025-001",
    customer: "John Doe",
    items: 3,
    total: "$250",
    date: "2025-09-10",
    status: "Pending",
  },
  {
    id: "ORD-2025-002",
    customer: "Sarah Khan",
    items: 1,
    total: "$89",
    date: "2025-09-11",
    status: "Shipped",
  },
  {
    id: "ORD-2025-003",
    customer: "Michael Lee",
    items: 2,
    total: "$180",
    date: "2025-09-11",
    status: "Delivered",
  },
  {
    id: "ORD-2025-004",
    customer: "Ayesha Malik",
    items: 5,
    total: "$560",
    date: "2025-09-12",
    status: "Cancelled",
  },
];

export default function SellerOrders() {
  const handleAction = (action, order) => {
    toast.success(`${action} → ${order.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
        <p className="text-gray-600">Manage customer orders efficiently.</p>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Order ID</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Items</th>
              <th className="px-6 py-3">Total</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order, idx) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium text-gray-800">
                  {order.id}
                </td>
                <td className="px-6 py-4">{order.customer}</td>
                <td className="px-6 py-4">{order.items}</td>
                <td className="px-6 py-4 font-semibold">{order.total}</td>
                <td className="px-6 py-4">{order.date}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-medium ${
                      order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-600"
                        : order.status === "Shipped"
                        ? "bg-blue-100 text-blue-600"
                        : order.status === "Delivered"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-center gap-3">
                  <button
                    onClick={() => handleAction("View", order)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <FiEye />
                  </button>
                  <button
                    onClick={() => handleAction("Update", order)}
                    className="text-yellow-500 hover:text-yellow-700"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => handleAction("Cancel", order)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FiXCircle />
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