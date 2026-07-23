"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Sofa,
  BedDouble,
  Utensils,
  Briefcase,
  Sparkles,
  CheckCircle,
} from "lucide-react";


import Hero from "@/components/hero/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";





const categories = [

  {
    title:"Living Room",
    description:"Luxury sofas, chairs and elegant seating solutions.",
    icon:Sofa,
  },

  {
    title:"Bedroom",
    description:"Premium beds and storage designed for comfort.",
    icon:BedDouble,
  },

  {
    title:"Dining",
    description:"Modern dining collections for memorable moments.",
    icon:Utensils,
  },

  {
    title:"Office",
    description:"Professional furniture for productive spaces.",
    icon:Briefcase,
  },

];







const features = [

"Premium Materials",

"Modern Designs",

"Custom Furniture",

"Retail & Wholesale",

"Expert Craftsmanship",

"Luxury Finishing",

];









export default function Home(){



return(


<main className="bg-[#090909] text-white overflow-hidden">






{/* HERO */}


<Hero />









{/* ================= INTRO ================= */}





<section className="relative py-32">


<div className="absolute left-1/2 top-20 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[150px]" />



<div className="relative mx-auto max-w-7xl px-6 text-center">


<motion.div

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

>


<div className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-6 py-3">


<Sparkles
size={18}
className="text-[#D4AF37]"
/>


<span className="text-xs uppercase tracking-[0.4em] text-[#D4AF37]">

About AURA

</span>


</div>





<h2 className="mt-8 text-5xl font-black md:text-7xl">


Furniture That


<span className="block text-[#D4AF37]">

Defines Your Space

</span>


</h2>





<p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400">


At AURA Furniture, we create premium furniture
solutions that combine elegance, comfort and
modern craftsmanship for beautiful spaces.


</p>



</motion.div>


</div>


</section>









{/* ================= CATEGORIES ================= */}





<section className="mx-auto max-w-7xl px-6 py-20">


<div className="text-center">


<h2 className="text-4xl font-bold md:text-6xl">


Explore Our


<span className="text-[#D4AF37]">

 Collections

</span>


</h2>


<p className="mt-5 text-zinc-400">

Designed for every corner of your lifestyle.

</p>


</div>






<div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">


{categories.map((item,index)=>{


const Icon=item.icon;


return(



<motion.div

key={index}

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
delay:index*.1
}}

whileHover={{
y:-10
}}


className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl hover:border-[#D4AF37]"

>


<div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37]">


<Icon size={32}/>


</div>



<h3 className="mt-8 text-2xl font-bold">

{item.title}

</h3>



<p className="mt-4 leading-7 text-zinc-400">

{item.description}

</p>


</motion.div>


)


})}


</div>


</section>









{/* ================= FEATURES ================= */}





<section className="py-28">


<div className="mx-auto max-w-7xl px-6">



<div className="rounded-3xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-10 md:p-16">


<div className="grid gap-10 lg:grid-cols-2">


<div>


<h2 className="text-4xl font-black md:text-6xl">


Why AURA


<span className="block text-[#D4AF37]">

Feels Different

</span>


</h2>


</div>





<div className="grid gap-5 sm:grid-cols-2">


{features.map((item,index)=>(


<div

key={index}

className="flex items-center gap-3"

>


<CheckCircle
className="text-[#D4AF37]"
size={20}
/>


<p className="text-zinc-300">

{item}

</p>


</div>


))}



</div>


</div>


</div>


</div>


</section>








{/* WHY CHOOSE */}


<WhyChooseUs />









{/* ================= CTA ================= */}





<section className="mx-auto max-w-7xl px-6 py-32">


<motion.div


initial={{
opacity:0,
scale:.9
}}


whileInView={{
opacity:1,
scale:1
}}


viewport={{
once:true
}}



className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center backdrop-blur-xl md:p-20"

>



<h2 className="text-4xl font-black md:text-6xl">


Ready To


<span className="text-[#D4AF37]">

 Transform

</span>


Your Space?


</h2>





<p className="mx-auto mt-6 max-w-2xl text-zinc-400">


Visit AURA showroom or contact our team
for your dream furniture project.


</p>





<div className="mt-10 flex flex-wrap justify-center gap-5">


<Link

href="/products"

className="flex items-center gap-3 rounded-full bg-[#D4AF37] px-10 py-4 font-bold text-black"

>

Explore Products

<ArrowRight size={18}/>


</Link>




<Link

href="/contact"

className="rounded-full border border-[#D4AF37] px-10 py-4 font-bold text-white hover:bg-[#D4AF37] hover:text-black"

>

Contact AURA

</Link>



</div>



</motion.div>


</section>






</main>


)

}