"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import ProductGrid from "@/components/product/ProductGrid";

export default function SearchResultsPage() {
    const searchParams = useSearchParams();
    const query = searchParams.get("query") || "";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [priceRange, setPriceRange] = useState([0, 1000]);
    const [sortOption, setSortOption] = useState("");

    // Fetch categories for sidebar filters
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await axios.get("/api/categories");
                setCategories(data.data);
            } catch (err) {
                console.error("Error fetching categories:", err);
            }
        };
        fetchCategories();
    }, []);

    // Fetch products whenever query, filters, or sorting changes
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const params = new URLSearchParams();
                if (query) params.append("search", query);
                if (selectedCategory) params.append("category", selectedCategory);
                if (priceRange[0] !== null) params.append("minPrice", priceRange[0]);
                if (priceRange[1] !== null) params.append("maxPrice", priceRange[1]);
                if (sortOption) {
                    if (sortOption === "priceAsc") params.append("sort", "price");
                    if (sortOption === "priceDesc") params.append("sort", "-price");
                    if (sortOption === "newest") params.append("sort", "-createdAt");
                    if (sortOption === "rating") params.append("sort", "-rating");
                }

                const { data } = await axios.get(`/api/products?${params.toString()}`);
                setProducts(data.data);
            } catch (err) {
                console.error("Error fetching products:", err);
            }
            setLoading(false);
        };
        fetchProducts();
    }, [query, selectedCategory, priceRange, sortOption]);

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar Filters */}
            <aside className="space-y-6 md:col-span-1">
                {/* Category Filter */}
                <div>
                    <h3 className="font-semibold mb-2">Category</h3>
                    <ul className="space-y-1">
                        <li
                            className={`cursor-pointer ${selectedCategory === "" ? "font-bold text-indigo-600" : ""}`}
                            onClick={() => setSelectedCategory("")}
                        >
                            All
                        </li>
                        {categories.map((cat) => (
                            <li
                                key={cat._id}
                                className={`cursor-pointer ${selectedCategory === cat._id ? "font-bold text-indigo-600" : ""}`}
                                onClick={() => setSelectedCategory(cat._id)}
                            >
                                {cat.name}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Price Range */}
                <div>
                    <h3 className="font-semibold mb-2">Price</h3>
                    <div className="flex space-x-2">
                        <input
                            type="number"
                            className="w-1/2 border rounded px-2 py-1"
                            placeholder="Min"
                            value={priceRange[0]}
                            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                        />
                        <input
                            type="number"
                            className="w-1/2 border rounded px-2 py-1"
                            placeholder="Max"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        />
                    </div>
                </div>

                {/* Sort Options */}
                <div>
                    <h3 className="font-semibold mb-2">Sort By</h3>
                    <select
                        className="w-full border rounded px-2 py-1"
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                    >
                        <option value="">Default</option>
                        <option value="newest">Newest</option>
                        <option value="priceAsc">Price: Low → High</option>
                        <option value="priceDesc">Price: High → Low</option>
                        <option value="rating">Rating</option>
                    </select>
                </div>
            </aside>

            {/* Products Grid */}
            <section className="md:col-span-3">
                <h1 className="text-2xl font-bold mb-6">
                    Search results for: <span className="text-indigo-600">{query}</span>
                </h1>

                {loading ? (
                    <p>Loading products...</p>
                ) : products.length > 0 ? (
                    <ProductGrid products={products} />
                ) : (
                    <p className="text-gray-500">No products found.</p>
                )}
            </section>
        </div>
    );
}