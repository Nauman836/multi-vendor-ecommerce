"use client";

import { useState } from "react";
import {
  FiShoppingCart,
  FiHeart,
  FiEye,
  FiStar,
  FiStar as FiStarOutline,
} from "react-icons/fi";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import QuickViewModal from "./QuickViewModal";
import Link from "next/link";

export default function ProductCard({ product }) {
  const [open, setOpen] = useState(false);
  const [isWishlisted, setWishlisted] = useState(false);

  const addToCart = () => {
    toast.success(`${product.title} added to cart!`);
  };

  const toggleWishlist = () => {
    setWishlisted(!isWishlisted);
    toast.success(
      !isWishlisted
        ? `${product.title} added to wishlist`
        : `${product.title} removed from wishlist`
    );
  };

  return (
    <>
      <motion.div
        className="bg-white rounded-xl shadow-md overflow-hidden group relative border hover:shadow-xl transition"
      >
        {/* Discount Badge */}
        {product.discount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-md z-10">
            -{product.discount}%
          </span>
        )}

        {/* Product Image */}
        <Link href={`/product/${product.slug}`}>
          <div className="aspect-square bg-gray-100 relative">
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
        </Link>

        {/* Product Info */}
        <div className="p-4 space-y-2">
          {/* Category */}
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            {product.category || "Uncategorized"}
          </p>

          {/* Title */}
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-semibold text-sm line-clamp-2 hover:text-indigo-600 transition">
              {product.title}
            </h3>
          </Link>

          {/* Ratings */}
          <div className="flex items-center space-x-1 text-yellow-400 text-sm">
            {Array.from({ length: 5 }).map((_, idx) =>
              idx < product.rating ? (
                <FiStar key={idx} />
              ) : (
                <FiStarOutline key={idx} className="text-gray-300" />
              )
            )}
            <span className="text-xs text-gray-500 ml-1">
              ({product.reviews || 0})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-2">
            <p className="text-indigo-600 font-bold">${product.price}</p>
            {product.oldPrice && (
              <p className="text-sm text-gray-400 line-through">
                ${product.oldPrice}
              </p>
            )}
          </div>
        </div>

        {/* Hover Actions */}
        <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition">
          <button
            onClick={addToCart}
            className="bg-white p-2 rounded-full shadow hover:bg-indigo-50"
          >
            <FiShoppingCart size={18} />
          </button>
          <button
            onClick={toggleWishlist}
            className={`p-2 rounded-full shadow ${isWishlisted ? "bg-pink-100 text-pink-500" : "bg-white"
              } hover:bg-pink-50`}
          >
            <FiHeart size={18} />
          </button>
          <button
            onClick={() => setOpen(true)}
            className="bg-white p-2 rounded-full shadow hover:bg-indigo-50"
          >
            <FiEye size={18} />
          </button>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      <QuickViewModal
        isOpen={open}
        onClose={() => setOpen(false)}
        product={product}
      />
    </>
  );
}