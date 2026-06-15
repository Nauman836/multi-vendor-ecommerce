"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { FiX, FiStar } from "react-icons/fi";

export default function QuickViewModal({ isOpen, onClose, product }) {
  if (!product) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Overlay */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>

        {/* Modal */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all">
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b">
                  <Dialog.Title className="text-lg font-bold">
                    {product.title}
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-indigo-600"
                  >
                    <FiX size={22} />
                  </button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                  {/* Image */}
                  <div className="bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-72 object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-col justify-between">
                    <div>
                      {/* Ratings */}
                      <div className="flex items-center mb-2 text-yellow-400">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <FiStar
                            key={idx}
                            className={`${
                              idx < product.rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-gray-500 text-sm">
                          {product.reviews || 0} reviews
                        </span>
                      </div>

                      <p className="text-gray-600 mb-3 line-clamp-4">
                        {product.description || "No description yet."}
                      </p>
                      <p className="text-2xl font-bold text-indigo-600 mb-4">
                        ${product.price}
                      </p>
                    </div>

                    <div className="flex space-x-3 mt-4">
                      <button className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                        Add to Cart
                      </button>
                      <button className="flex-1 bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg hover:bg-yellow-300 transition">
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}