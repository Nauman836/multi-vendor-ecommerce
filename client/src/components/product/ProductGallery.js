"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ProductGallery({ images }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="w-full">
      {/* Main Image */}
      <motion.div
        key={images[selected]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden"
      >
        <img
          src={images[selected]}
          alt="Product"
          className="object-contain h-full"
        />
      </motion.div>

      {/* Thumbnails */}
      <div className="flex space-x-3 mt-4 overflow-x-auto">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(idx)}
            className={`w-20 h-20 rounded-md overflow-hidden border ${
              selected === idx ? "border-indigo-500" : "border-gray-200"
            }`}
          >
            <img
              src={img}
              alt={`Thumbnail ${idx}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}