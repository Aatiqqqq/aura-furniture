"use client";

import { motion } from "framer-motion";
import {
  Award,
  Hammer,
  Truck,
  Sparkles,
  ShieldCheck,
  Palette,
  Star,
  HeartHandshake,
} from "lucide-react";



const reasons = [

  {
    icon: Award,
    title: "Premium Quality",
    description:
      "Every furniture piece is carefully selected with attention to material quality, durability and timeless beauty.",
  },


  {
    icon: Hammer,
    title: "Expert Craftsmanship",
    description:
      "Our furniture combines traditional craftsmanship with modern techniques to create exceptional designs.",
  },


  {
    icon: Palette,
    title: "Elegant Designs",
    description:
      "From modern minimal styles to luxury interiors, every piece is designed to elevate your space.",
  },


  {
    icon: ShieldCheck,
    title: "Built To Last",
    description:
      "Strong materials and premium finishing ensure furniture that stays beautiful for years.",
  },


  {
    icon: Truck,
    title: "Retail & Wholesale",
    description:
      "Whether you need one statement piece or complete furnishing solutions, we handle every project.",
  },


  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "We focus on creating a smooth experience from selection to delivery and installation.",
  },


];





const stats = [

  {
    number:"10+",
    label:"Years Experience",
  },


  {
    number:"500+",
    label:"Happy Customers",
  },


  {
    number:"1000+",
    label:"Furniture Pieces",
  },


  {
    number:"100%",
    label:"Quality Focus",
  },


];








export default function WhyChooseUs(){



return(



<section className="relative overflow-hidden bg-[#090909] py-32">





{/* BACKGROUND */}


<div className="absolute left-1/2 top-20 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]" />


<div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#D4AF37]/5 blur-[120px]" />







<div className="relative mx-auto max-w-7xl px-6">





{/* HEADING */}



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


transition={{
duration:.8
}}



className="mx-auto max-w-4xl text-center"



>


<div className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-6 py-3">


<Sparkles
size={18}
className="text-[#D4AF37]"
/>


<p className="text-xs uppercase tracking-[0.45em] text-[#D4AF37]">

Why Choose AURA

</p>


</div>






<h2 className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl">


Crafted With


<span className="block text-[#D4AF37]">

Passion & Precision

</span>


</h2>






<p className="mt-8 text-lg leading-8 text-zinc-400">


At AURA Furniture, we believe furniture is not just an object.
It is a part of your lifestyle. Every piece is created to bring
comfort, elegance and personality into your space.


</p>



</motion.div>








{/* CARDS */}




<div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">





{reasons.map((item,index)=>{


const Icon=item.icon;


return(



<motion.div


key={index}



initial={{
opacity:0,
y:50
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



whileHover={{
y:-10
}}



className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition hover:border-[#D4AF37]/70"




>



{/* Glow */}


<div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#D4AF37]/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />






<div className="relative z-10">



<div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">


<Icon size={32}/>


</div>






<h3 className="mt-8 text-2xl font-bold text-white">


{item.title}


</h3>






<p className="mt-5 leading-8 text-zinc-400">


{item.description}


</p>




<div className="mt-8 flex items-center gap-2 text-sm text-[#D4AF37]">


<Star size={16}/>


Premium Experience


</div>




</div>




</motion.div>



)


})}




</div>









{/* STATS */}





<div className="mt-24 grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl md:grid-cols-4">





{stats.map((item,index)=>(



<motion.div


key={index}


initial={{
opacity:0,
scale:.8
}}


whileInView={{
opacity:1,
scale:1
}}


viewport={{
once:true
}}



transition={{
delay:index*.1
}}



className="text-center"



>


<h3 className="text-4xl font-black text-[#D4AF37]">


{item.number}


</h3>


<p className="mt-3 text-sm uppercase tracking-wider text-zinc-400">


{item.label}


</p>


</motion.div>



))}



</div>






</div>



</section>


)


}