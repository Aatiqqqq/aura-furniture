"use client";

import {
  Sofa,
  BedDouble,
  UtensilsCrossed,
  BriefcaseBusiness,
} from "lucide-react";

import CollectionCard from "./CollectionCard";

const collections = [
  {
    title: "Living Room",
    description:
      "Elegant sofas, coffee tables and luxury seating crafted for modern living.",
    icon: Sofa,
  },
  {
    title: "Bedroom",
    description:
      "Premium beds, wardrobes and furniture designed for ultimate comfort.",
    icon: BedDouble,
  },
  {
    title: "Dining",
    description:
      "Modern dining tables and chairs where every meal feels special.",
    icon: UtensilsCrossed,
  },
  {
    title: "Office",
    description:
      "Executive office furniture combining comfort, productivity and style.",
    icon: BriefcaseBusiness,
  },
];

export default function Collections() {
  return (
    <section className="bg-[#090909] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-20 text-center">
          <p className="text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
            Signature Collections
          </p>

          <h2 className="mt-6 text-5xl font-bold text-white md:text-6xl">
            Crafted For Every Space
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Explore thoughtfully designed collections that blend luxury,
            comfort and timeless craftsmanship.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {collections.map((item) => (
            <CollectionCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}