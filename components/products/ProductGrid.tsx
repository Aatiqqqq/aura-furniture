"use client";

import { useMemo, useState } from "react";
import { products } from "@/components/data/products";
import ProductCard from "./ProductCard";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

const categories = ["All", "Living", "Bedroom", "Dining", "Office"];

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const searchMatch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, search]);

  return (
    <section className="bg-[#090909] py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.4em] text-[#D4AF37]">
            Our Products
          </p>

          <h1 className="mt-4 text-5xl font-bold text-white md:text-6xl">
            Luxury Furniture
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
            Discover premium furniture crafted for every room.
          </p>
        </motion.div>

        {/* Search */}

        <div className="mx-auto mt-16 max-w-xl">

          <div className="flex items-center rounded-full border border-[#D4AF37]/30 bg-white/5 px-5 py-4">

            <Search
              className="text-[#D4AF37]"
              size={20}
            />

            <input
              type="text"
              placeholder="Search furniture..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-4 w-full bg-transparent text-white outline-none placeholder:text-zinc-500"
            />

          </div>

        </div>

        {/* Filters */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-3 transition
                ${
                  selectedCategory === category
                    ? "bg-[#D4AF37] text-black"
                    : "border border-[#D4AF37]/30 text-white hover:border-[#D4AF37]"
                }`}
            >
              {category}
            </button>

          ))}

        </div>

        {/* Products */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <div className="mt-16 text-center text-zinc-500">
            No products found.
          </div>
        )}

      </div>
    </section>
  );
}