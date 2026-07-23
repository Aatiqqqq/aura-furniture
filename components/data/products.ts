export interface Product {
  id: number;
  name: string;
  category: "Living" | "Bedroom" | "Dining" | "Office";
  price: string;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Luxury Sofa",
    category: "Living",
    price: "₹45,999",
    image: "/images/products/sofa.jpg",
    description: "Elegant premium sofa designed for modern living rooms.",
  },
  {
    id: 2,
    name: "King Size Bed",
    category: "Bedroom",
    price: "₹52,999",
    image: "/images/products/bed.jpg",
    description: "Luxury king-size bed with premium finish and comfort.",
  },
];