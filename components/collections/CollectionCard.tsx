"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface CollectionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function CollectionCard({
  icon: Icon,
  title,
  description,
}: CollectionCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37] hover:bg-white/[0.05]"
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D4AF37]/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] transition-transform duration-300 group-hover:scale-110">
          <Icon size={34} />
        </div>

        <h3 className="text-2xl font-semibold text-white">
          {title}
        </h3>

        <p className="mt-4 leading-7 text-zinc-400">
          {description}
        </p>

        <div className="mt-8 flex items-center gap-2 font-medium text-[#D4AF37]">
          Explore Collection

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-2"
          />
        </div>
      </div>
    </motion.div>
  );
}