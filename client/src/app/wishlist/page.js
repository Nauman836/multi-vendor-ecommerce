"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { FiHeart, FiTrash2, FiShoppingCart, FiStar } from "react-icons/fi";

export default function WishlistPage() {
    // Mock wishlist data
    const [wishlist, setWishlist] = useState([
        { ...products[0] },
        { ...products[1] },
    ]);

    // Remove from wishlist
    const removeItem = (id) => {
        setWishlist((prev) => prev.filter((item) => item.id !== id));
    };

    // Move to cart (UI only, Phase 2 will implement real cart state)
    const moveToCart = (id) => {
        setWishlist((prev) => prev.filter((item) => item.id !== id));
        alert("Item moved to cart (mock)");
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-6 flex items-center space-x-2">
                <FiHeart />
                <span>Your Wishlist</span>
            </h1>

            {wishlist.length === 0 ? (
                <div className="text-center py-20">
                    <img
                        src="https://via.placeholder.com/300x200.png?text=Empty+Wishlist"
                        alt="Empty Wishlist"
                        className="mx-auto mb-6"
                    />
                    <p className="text-lg text-gray-600 mb-6">
                        Your wishlist is empty. Start exploring products and add them here!
                    </p>
                    <Link
                        href="/"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlist.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition relative"
                        >
                            {/* Product Image */}
                            <div className="relative">
                                <img
                                    src={item.images[0]}
                                    alt={item.title}
                                    className="w-full h-52 object-cover"
                                />
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100"
                                >
                                    <FiTrash2 className="text-red-500" size={18} />
                                </button>
                            </div>

                            {/* Product Info */}
                            <div className="p-4 flex flex-col justify-between h-40">
                                <div>
                                    <h3 className="font-semibold text-lg line-clamp-1">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-2">
                                        {item.brand} • {item.category}
                                    </p>

                                    {/* Rating */}
                                    <div className="flex items-center text-yellow-400 mb-2">
                                        {Array.from({ length: 5 }).map((_, idx) => (
                                            <FiStar
                                                key={idx}
                                                className={`${idx < item.rating
                                                        ? "text-yellow-400"
                                                        : "text-gray-300"
                                                    }`}
                                            />
                                        ))}
                                        <span className="ml-2 text-gray-500 text-sm">
                                            ({item.reviews})
                                        </span>
                                    </div>

                                    {/* Price */}
                                    <p className="text-indigo-600 font-bold text-lg">
                                        ${item.price}
                                    </p>
                                </div>

                                {/* Actions */}
                                <button
                                    onClick={() => moveToCart(item.id)}
                                    className="mt-3 w-full flex items-center justify-center bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition space-x-2"
                                >
                                    <FiShoppingCart />
                                    <span>Move to Cart</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}