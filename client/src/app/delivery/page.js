"use client";

import { useState } from "react";
import {
  FiSearch,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
  FiMapPin,
} from "react-icons/fi";

export default function DeliveryPanelPage() {
  const [search, setSearch] = useState("");

  // Dummy assigned deliveries (later from backend)
  const deliveries = [
    {
      id: "DEL-1001",
      orderId: "ORD-501",
      customer: "Ali Raza",
      address: "House #123, Karachi",
      status: "Pending",
      date: "2025-09-10",
    },
    {
      id: "DEL-1002",
      orderId: "ORD-502",
      customer: "Sara Lee",
      address: "Street #45, Lahore",
      status: "Shipped",
      date: "2025-09-11",
    },
    {
      id: "DEL-1003",
      orderId: "ORD-503",
      customer: "John Doe",
      address: "Block B, Islamabad",
      status: "Delivered",
      date: "2025-09-09",
    },
  ];

  const filteredDeliveries = deliveries.filter(
    (d) =>
      d.orderId.toLowerCase().includes(search.toLowerCase()) ||
      d.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 lg:m-20 md:m-10 sm:m-5 m-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Delivery Panel</h1>
        <p className="text-gray-600">
          Track and update assigned deliveries in real-time.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative w-full sm:w-1/2">
        <FiSearch className="absolute left-3 top-3 text-gray-400" />
        <input
          type="text"
          placeholder="Search by order ID or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Deliveries Table */}
      <div className="bg-white shadow-md rounded-xl overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-600 text-sm uppercase">
              <th className="p-3">Delivery ID</th>
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Address</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDeliveries.length > 0 ? (
              filteredDeliveries.map((d) => (
                <tr key={d.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 font-medium">{d.id}</td>
                  <td className="p-3">{d.orderId}</td>
                  <td className="p-3">{d.customer}</td>
                  <td className="p-3 flex items-center gap-1">
                    <FiMapPin /> {d.address}
                  </td>
                  <td className="p-3">{d.date}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${d.status === "Pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : d.status === "Shipped"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-green-100 text-green-600"
                        }`}
                    >
                      {d.status}
                    </span>
                  </td>
                  <td className="p-3 flex gap-3">
                    {d.status === "Pending" && (
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        title="Mark as Shipped"
                      >
                        <FiTruck />
                      </button>
                    )}
                    {d.status === "Shipped" && (
                      <button
                        className="text-green-500 hover:text-green-700"
                        title="Mark as Delivered"
                      >
                        <FiCheckCircle />
                      </button>
                    )}
                    {d.status !== "Delivered" && (
                      <button
                        className="text-red-500 hover:text-red-700"
                        title="Cancel Delivery"
                      >
                        <FiXCircle />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="p-3 text-center text-gray-500">
                  No deliveries found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}