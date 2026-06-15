"use client";

import { FiTrendingUp, FiTrendingDown, FiPlusCircle } from "react-icons/fi";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const inventory = [
  {
    id: "INV-101",
    product: "Wireless Headphones",
    stock: 45,
    sold: 120,
    status: "In Stock",
  },
  {
    id: "INV-102",
    product: "Nike Running Shoes",
    stock: 0,
    sold: 300,
    status: "Out of Stock",
  },
  {
    id: "INV-103",
    product: "Smart Watch Series 5",
    stock: 12,
    sold: 90,
    status: "Low Stock",
  },
  {
    id: "INV-104",
    product: "Leather Wallet",
    stock: 200,
    sold: 75,
    status: "In Stock",
  },
];

export default function SellerInventory() {
  const handleRestock = (product) => {
    toast.success(`Restock request sent → ${product}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Inventory</h1>
        <p className="text-gray-600">Track product stock levels & restock.</p>
      </div>

      {/* Inventory Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Inventory ID</th>
              <th className="px-6 py-3">Product</th>
              <th className="px-6 py-3">Stock</th>
              <th className="px-6 py-3">Sold</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {inventory.map((item, idx) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="hover:bg-gray-50"
              >
                <td className="px-6 py-4 font-medium text-gray-800">
                  {item.id}
                </td>
                <td className="px-6 py-4">{item.product}</td>
                <td
                  className={`px-6 py-4 font-semibold ${item.stock === 0
                      ? "text-red-600"
                      : item.stock < 20
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                >
                  {item.stock}
                </td>
                <td className="px-6 py-4 flex items-center gap-2">
                  {item.sold}
                  {item.sold > 100 ? (
                    <FiTrendingUp className="text-green-500" />
                  ) : (
                    <FiTrendingDown className="text-red-500" />
                  )}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full font-medium ${item.status === "In Stock"
                        ? "bg-green-100 text-green-600"
                        : item.status === "Low Stock"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-center">
                  <button
                    onClick={() => handleRestock(item.product)}
                    className="flex items-center gap-1 text-indigo-500 hover:text-indigo-700"
                  >
                    <FiPlusCircle /> Restock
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