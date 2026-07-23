"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CollectionHero() {
  return (
    <section className="relative overflow-hidden bg-[#090909] pt-40 pb-24">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-32 h-96 w-96 -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/" className="hover:text-[#D4AF37] transition">
            Home
          </Link>

          <ChevronRight size={16} />

          <span className="text-[#D4AF37]">Collections</span>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="uppercase tracking-[0.4em] text-[#D4AF37]"
        >
          AURA Furniture
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .1 }}
          className="mt-6 text-5xl font-bold text-white md:text-7xl"
        >
          Signature Collections
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          className="mt-8 max-w-3xl text-xl leading-9 text-zinc-400"
        >
          Discover thoughtfully crafted furniture collections designed
          for modern homes, luxury interiors and timeless living.
        </motion.p>
      </div>
    </section>
  );
}