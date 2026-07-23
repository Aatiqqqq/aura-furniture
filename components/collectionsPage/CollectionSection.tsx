"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CollectionSectionProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
}

export default function CollectionSection({
  title,
  description,
  image,
  reverse = false,
}: CollectionSectionProps) {
  return (
    <section className="py-24">
      <div
        className={`mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group overflow-hidden rounded-[32px]"
        >
          <div className="relative h-[420px] overflow-hidden rounded-[32px]">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          <p className="uppercase tracking-[0.35em] text-[#D4AF37]">
            AURA Collection
          </p>

          <h2 className="mt-5 text-5xl font-bold text-white">
            {title}
          </h2>

          <p className="mt-8 text-lg leading-8 text-zinc-400">
            {description}
          </p>

          <Link
            href="/products"
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-[#D4AF37] px-8 py-4 text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Explore Collection
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}