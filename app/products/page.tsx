"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Search,
  Sofa,
  Bed,
  Utensils,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";


const categories = [
  {
    name: "All",
    icon: Sparkles,
  },
  {
    name: "Living",
    icon: Sofa,
  },
  {
    name: "Bedroom",
    icon: Bed,
  },
  {
    name: "Dining",
    icon: Utensils,
  },
  {
    name: "Office",
    icon: BriefcaseBusiness,
  },
];



const products = [
  {
    id:1,
    name:"Luxury Modern Sofa",
    category:"Living",
    price:"₹45,999",
    image:"/images/products/sofa.jpg",
    description:
    "Premium handcrafted sofa designed for elegant living spaces.",
  },


  {
    id:2,
    name:"Royal King Bed",
    category:"Bedroom",
    price:"₹52,999",
    image:"/images/products/bed.jpg",
    description:
    "Luxury king size bed with modern finishing and comfort.",
  },


  {
    id:3,
    name:"Elegant Dining Set",
    category:"Dining",
    price:"₹39,999",
    image:"/images/products/dining.jpg",
    description:
    "Beautiful dining setup crafted for memorable gatherings.",
  },


  {
    id:4,
    name:"Executive Office Desk",
    category:"Office",
    price:"₹24,999",
    image:"/images/products/desk.jpg",
    description:
    "Premium workspace desk built for modern offices.",
  },


  {
    id:5,
    name:"Luxury Accent Chair",
    category:"Living",
    price:"₹14,999",
    image:"/images/products/chair.jpg",
    description:
    "Comfortable designer chair with timeless aesthetics.",
  },


  {
    id:6,
    name:"Premium Wardrobe",
    category:"Bedroom",
    price:"₹36,999",
    image:"/images/products/wardrobe.jpg",
    description:
    "Spacious wardrobe with elegant storage solutions.",
  },

];





export default function ProductsPage(){


return(

<main className="min-h-screen bg-[#090909] text-white overflow-hidden">



{/* ================= HERO ================= */}


<section className="relative py-40">


<div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[150px]"/>



<div className="relative mx-auto max-w-7xl px-6 text-center">


<motion.div

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.8
}}

>


<div className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-6 py-3">


<Sparkles
size={18}
className="text-[#D4AF37]"
/>


<p className="text-xs uppercase tracking-[0.4em] text-[#D4AF37]">

Luxury Collection

</p>


</div>




<h1 className="mt-10 text-5xl font-black md:text-7xl">


Explore Our


<span className="block text-[#D4AF37]">

Premium Furniture

</span>


</h1>



<p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">


Discover carefully crafted furniture pieces designed
to bring elegance, comfort and luxury into your space.


</p>



</motion.div>


</div>


</section>







{/* ================= CATEGORY ================= */}



<section className="mx-auto max-w-7xl px-6">


<div className="flex flex-wrap justify-center gap-5">


{categories.map((item,index)=>{


const Icon=item.icon;


return(


<motion.button

key={index}

whileHover={{
y:-5
}}

className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-7 py-4 text-sm text-zinc-300 backdrop-blur-xl transition hover:border-[#D4AF37] hover:text-[#D4AF37]"

>


<Icon size={18}/>

{item.name}


</motion.button>


)


})}


</div>


</section>







{/* ================= PRODUCTS ================= */}



<section className="mx-auto max-w-7xl px-6 py-24">


<div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">


{products.map((product,index)=>(



<motion.div


key={product.id}


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


viewport={{
once:true
}}


transition={{
duration:.5,
delay:index*.1
}}



className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"



>


{/* IMAGE */}



<div className="relative h-[350px] overflow-hidden">


<Image

src={product.image}

alt={product.name}

fill

className="object-cover transition duration-700 group-hover:scale-110"

/>



<div className="absolute inset-0 bg-black/20 transition group-hover:bg-black/40"/>



<div className="absolute left-5 top-5 rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-bold text-black">

{product.category}

</div>


</div>







{/* CONTENT */}



<div className="p-8">


<h2 className="text-2xl font-bold">

{product.name}

</h2>



<p className="mt-4 leading-7 text-zinc-400">

{product.description}

</p>



<div className="mt-8 flex items-center justify-between">


<p className="text-xl font-bold text-[#D4AF37]">

{product.price}

</p>



<Link

href={`/products/${product.id}`}

className="flex items-center gap-2 text-sm text-white transition hover:text-[#D4AF37]"

>

View

<ArrowRight size={16}/>


</Link>



</div>


</div>



</motion.div>



))}


</div>


</section>







{/* ================= CTA ================= */}




<section className="mx-auto max-w-7xl px-6 pb-32">


<div className="rounded-3xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 p-12 text-center">


<h2 className="text-4xl font-bold">

Need Custom Furniture?

</h2>



<p className="mx-auto mt-5 max-w-xl text-zinc-400">

Create furniture designed specially for your home,
office or commercial project.

</p>



<Link

href="/contact"

className="mt-8 inline-flex rounded-full bg-[#D4AF37] px-8 py-4 font-bold text-black"

>

Contact AURA

</Link>



</div>


</section>





</main>

)


}