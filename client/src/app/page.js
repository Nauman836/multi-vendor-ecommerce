"use client";

import Hero from "@/components/home/Hero";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import ProductGrid from "@/components/product/ProductGrid";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero Banner */}
      <Hero />

      {/* Featured Categories */}
      <FeaturedCategories categories={categories} />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-10">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Featured Products
        </h2>
        <ProductGrid products={products.slice(0, 8)} />
      </section>
    </div>
  );
}