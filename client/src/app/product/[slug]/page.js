"use client";

import { useParams } from "next/navigation";
import { products } from "@/data/products";
import ProductGallery from "@/components/product/ProductGallery";
import { useState } from "react";
import {
  FiShoppingCart,
  FiStar,
  FiUser,
  FiMessageCircle,
} from "react-icons/fi";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const [activeTab, setActiveTab] = useState("description");

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Gallery */}
      <ProductGallery images={product.images} />

      {/* Product Info */}
      <div>
        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>

        {/* Ratings */}
        <div className="flex items-center mb-3 text-yellow-400">
          {Array.from({ length: 5 }).map((_, idx) => (
            <FiStar
              key={idx}
              className={`${
                idx < product.rating ? "text-yellow-400" : "text-gray-300"
              }`}
            />
          ))}
          <span className="ml-2 text-gray-500 text-sm">
            {product.reviews || 0} reviews
          </span>
        </div>

        {/* Price */}
        <p className="text-2xl text-indigo-600 font-bold mb-4">
          ${product.price}
        </p>

        {/* Description Preview */}
        <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
          {product.description || "No description available."}
        </p>

        {/* Actions */}
        <div className="flex space-x-3 mb-10">
          <button className="flex-1 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center space-x-2">
            <FiShoppingCart />
            <span>Add to Cart</span>
          </button>
          <button className="flex-1 bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg hover:bg-yellow-300 transition">
            Buy Now
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-10 border-t pt-6">
          <div className="flex space-x-6 border-b mb-6">
            {["description", "reviews", "specs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 font-semibold capitalize ${
                  activeTab === tab
                    ? "border-b-2 border-indigo-600 text-indigo-600"
                    : "text-gray-500 hover:text-indigo-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "description" && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Product Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description ||
                  "This is a placeholder product description."}
              </p>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              {/* Reviews List */}
              <h3 className="text-lg font-semibold flex items-center space-x-2">
                <FiMessageCircle />
                <span>Customer Reviews</span>
              </h3>

              <div className="space-y-4">
                {product.sampleReviews?.length > 0 ? (
                  product.sampleReviews.map((review, idx) => (
                    <div
                      key={idx}
                      className="border rounded-lg p-4 flex space-x-4"
                    >
                      {/* Avatar */}
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <FiUser className="text-gray-500" />
                      </div>

                      {/* Review Content */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold">{review.user}</p>
                          <span className="text-xs text-gray-400">
                            {review.date}
                          </span>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center text-yellow-400 mb-2">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <FiStar
                              key={starIdx}
                              className={`${
                                starIdx < review.rating
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Comment */}
                        <p className="text-gray-600">{review.comment}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No reviews yet.</p>
                )}
              </div>

              {/* Add Review Form */}
              <div className="mt-8">
                <h4 className="text-md font-semibold mb-2">Write a Review</h4>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Rating
                    </label>
                    <select className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option>5 - Excellent</option>
                      <option>4 - Good</option>
                      <option>3 - Average</option>
                      <option>2 - Poor</option>
                      <option>1 - Terrible</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Comment
                    </label>
                    <textarea
                      rows="3"
                      className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Write your review..."
                    />
                  </div>
                  <button
                    type="button"
                    className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Specifications</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Brand: {product.brand || "Unknown"}</li>
                <li>Category: {product.category || "Uncategorized"}</li>
                <li>SKU: {product.sku || "N/A"}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}