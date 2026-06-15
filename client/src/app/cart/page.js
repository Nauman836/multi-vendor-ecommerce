"use client";

import { useState } from "react";
import Link from "next/link";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import { products } from "@/data/products";

export default function CartPage() {
    // Mock cart data
    const [cartItems, setCartItems] = useState([
        { ...products[0], qty: 1 },
        { ...products[1], qty: 2 },
    ]);

    // Update Quantity
    const updateQty = (id, newQty) => {
        if (newQty < 1) return;
        setCartItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, qty: newQty } : item))
        );
    };

    // Remove Item
    const removeItem = (id) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    // Price Calculations
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shipping = cartItems.length > 0 ? 20 : 0;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 flex items-center space-x-2">
                <FiShoppingCart />
                <span>Your Cart</span>
            </h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-lg text-gray-600 mb-6">Your cart is empty.</p>
                    <Link
                        href="/"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center bg-white shadow-md rounded-xl p-4 relative"
                            >
                                {/* Image */}
                                <img
                                    src={item.images[0]}
                                    alt={item.title}
                                    className="w-28 h-28 object-cover rounded-lg"
                                />

                                {/* Info */}
                                <div className="flex-1 ml-4">
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    <p className="text-sm text-gray-500 mb-2">
                                        {item.brand} • {item.category}
                                    </p>

                                    {/* Price & Qty */}
                                    <div className="flex items-center justify-between">
                                        <p className="text-indigo-600 font-bold text-lg">
                                            ${item.price}
                                        </p>

                                        {/* Qty Selector */}
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => updateQty(item.id, item.qty - 1)}
                                                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center">{item.qty}</span>
                                            <button
                                                onClick={() => updateQty(item.id, item.qty + 1)}
                                                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Remove */}
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                                >
                                    <FiTrash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="bg-white shadow-lg rounded-xl p-6 h-fit sticky top-24">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="space-y-3 text-gray-600">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>${shipping.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax (5%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="flex justify-between font-semibold text-lg text-gray-900">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">
                            Proceed to Checkout
                        </button>
                        <Link
                            href="/"
                            className="block text-center mt-3 text-indigo-600 hover:underline"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}