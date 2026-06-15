"use client";

import { motion } from "framer-motion";

export default function FeaturedCategories({ categories }) {
  return (
    <section className="max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Featured Categories
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {categories.map((cat, idx) => (
          <motion.a
            key={cat.id}
            href={`/search?category=${cat.slug}`}
            className={`rounded-xl shadow-md p-6 text-center font-semibold text-white cursor-pointer`}
            style={{ background: cat.color }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-4xl mb-2">{cat.icon}</div>
            {cat.name}
          </motion.a>
        ))}
      </div>
    </section>
  );
}