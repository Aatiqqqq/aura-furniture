"use client";

import ProductCard from "./ProductCard";

const products = [
  {
    title: "Luxury Sofa",
    category: "Living Room",
    price: "₹24,999",
  },
  {
    title: "Premium Bed",
    category: "Bedroom",
    price: "₹34,999",
  },
  {
    title: "Modern Dining Set",
    category: "Dining",
    price: "₹29,999",
  },
  {
    title: "Executive Office Desk",
    category: "Office",
    price: "₹19,999",
  },
];

export default function Featured() {
  return (
    <section className="bg-[#090909] px-6 py-28">
      <div className="mx-auto max-w-7xl">

        <div className="mb-20 text-center">
          <p className="text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
            Featured Collection
          </p>

          <h2 className="mt-6 text-5xl font-bold text-white md:text-6xl">
            Timeless Designs
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Handpicked furniture pieces that combine elegance,
            comfort and exceptional craftsmanship.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {products.map((item) => (
            <ProductCard
              key={item.title}
              title={item.title}
              category={item.category}
              price={item.price}
            />
          ))}
        </div>

      </div>
    </section>
  );
}