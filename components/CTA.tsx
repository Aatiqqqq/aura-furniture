"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#090909] py-28">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: .7 }}
        className="relative mx-auto max-w-5xl rounded-[40px] border border-[#D4AF37]/20 bg-white/[0.03] px-8 py-20 text-center backdrop-blur-xl"
      >
        <p className="uppercase tracking-[0.4em] text-[#D4AF37]">
          Visit AURA
        </p>

        <h2 className="mt-6 text-5xl font-bold text-white md:text-6xl">
          Ready To Transform
          <br />
          Your Space?
        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
          Explore premium furniture crafted for modern homes,
          luxury interiors and elegant living.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <Link
            href="/collections"
            className="rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-black transition hover:scale-105"
          >
            Explore Collections
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] px-8 py-4 text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Visit Showroom
            <ArrowRight size={18} />
          </Link>

        </div>
      </motion.div>
    </section>
  );
}