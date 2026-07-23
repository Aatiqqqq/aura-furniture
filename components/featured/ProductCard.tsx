"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  title: string;
  category: string;
  price: string;
}

export default function ProductCard({
  title,
  category,
  price,
}: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-white/[0.03] backdrop-blur-xl transition-all hover:border-[#D4AF37]"
    >
      {/* Premium Placeholder */}
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-[#171717] via-[#101010] to-black">
        <div className="absolute h-44 w-44 rounded-full bg-[#D4AF37]/10 blur-3xl transition-all duration-500 group-hover:scale-125" />

        <span className="text-7xl text-[#D4AF37]/20 transition duration-300 group-hover:scale-110">
          ✦
        </span>
      </div>

      <div className="p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-[#D4AF37]">
          {category}
        </p>

        <h3 className="mt-3 text-3xl font-semibold text-white">
          {title}
        </h3>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-2xl font-bold text-[#D4AF37]">
            {price}
          </span>

          <button className="flex items-center gap-2 text-white transition group-hover:text-[#D4AF37]">
            View
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}