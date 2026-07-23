"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Product } from "@/components/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group overflow-hidden rounded-[28px] border border-[#D4AF37]/20 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_40px_rgba(212,175,55,0.15)]"
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        {/* Category Badge */}
        <div className="absolute left-5 top-5 rounded-full border border-[#D4AF37]/40 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-7">
        <h3 className="text-2xl font-semibold text-white">
          {product.name}
        </h3>

        <p className="mt-4 text-sm leading-7 text-zinc-400">
          {product.description}
        </p>

        <div className="mt-8 flex items-center justify-between">
          <span className="text-2xl font-bold text-[#D4AF37]">
            {product.price}
          </span>

          <button className="flex items-center gap-2 rounded-full border border-[#D4AF37]/40 px-5 py-2 text-sm font-medium text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-black">
            View Details
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}