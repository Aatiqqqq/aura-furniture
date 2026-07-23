"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Send,
} from "lucide-react";



const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 7889953320",
    description: "Speak directly with our furniture experts",
  },

  {
    icon: Mail,
    title: "Email",
    value: "hello@aurafurniture.com",
    description: "Send us your requirements anytime",
  },

  {
    icon: MapPin,
    title: "Visit Showroom",
    value: "Srinagar, Kashmir",
    description: "Experience premium furniture personally",
  },

  {
    icon: Clock,
    title: "Working Hours",
    value: "10 AM - 8 PM",
    description: "Monday to Sunday",
  },
];



export default function ContactPage() {


return (

<main className="min-h-screen overflow-hidden bg-[#090909] text-white">



{/* ================= HERO ================= */}


<section className="relative py-40">


<div className="absolute left-1/2 top-20 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[170px]" />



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
duration:.8
}}

>


<div className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-6 py-3">


<Sparkles
size={18}
className="text-[#D4AF37]"
/>


<span className="text-xs uppercase tracking-[0.45em] text-[#D4AF37]">

Contact AURA

</span>


</div>





<h1 className="mt-10 text-5xl font-black leading-tight md:text-7xl">


Let's Create


<span className="block text-[#D4AF37]">

Your Dream Space

</span>


</h1>




<p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">


Have a project in mind? Our team helps you choose,
design and create furniture that matches your lifestyle.


</p>


</motion.div>


</div>


</section>









{/* ================= CONTACT CARDS ================= */}



<section className="mx-auto max-w-7xl px-6">


<div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">


{contactCards.map((item,index)=>{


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
duration:.5,
delay:index*.1
}}


whileHover={{
y:-8
}}


className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition hover:border-[#D4AF37]"


>


<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37]">


<Icon size={28}/>


</div>



<h3 className="mt-6 text-xl font-bold">

{item.title}

</h3>



<p className="mt-3 text-[#D4AF37]">

{item.value}

</p>



<p className="mt-3 text-sm leading-6 text-zinc-400">

{item.description}

</p>



</motion.div>


)


})}



</div>


</section>









{/* ================= FORM SECTION ================= */}



<section className="mx-auto max-w-7xl px-6 py-28">


<div className="grid gap-12 lg:grid-cols-2">





{/* LEFT */}


<div>


<h2 className="text-4xl font-bold md:text-5xl">


Tell Us About


<span className="block text-[#D4AF37]">

Your Project

</span>


</h2>



<p className="mt-6 max-w-lg leading-8 text-zinc-400">


Whether you need a single piece or complete interior
solutions, our experts are ready to help you.


</p>




<div className="mt-10 space-y-5">


<div className="flex items-center gap-4">


<div className="rounded-full bg-[#D4AF37]/10 p-3">

<MessageCircle className="text-[#D4AF37]"/>

</div>


<p className="text-zinc-300">

Quick WhatsApp consultation available

</p>


</div>





<div className="flex items-center gap-4">


<div className="rounded-full bg-[#D4AF37]/10 p-3">

<Send className="text-[#D4AF37]"/>

</div>


<p className="text-zinc-300">

Get a custom furniture quote

</p>


</div>


</div>


</div>








{/* FORM */}



<motion.form

initial={{
opacity:0,
x:40
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl md:p-10"


>


<div className="grid gap-6">


<input

placeholder="Your Name"

className="rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none focus:border-[#D4AF37]"

/>



<input

placeholder="Phone Number"

className="rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none focus:border-[#D4AF37]"

/>



<input

placeholder="Email Address"

className="rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none focus:border-[#D4AF37]"

/>



<textarea

placeholder="Tell us about your furniture requirement..."

rows={5}

className="rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none focus:border-[#D4AF37]"

/>




<button

className="flex items-center justify-center gap-3 rounded-full bg-[#D4AF37] py-4 font-bold text-black transition hover:scale-105"

>

Send Enquiry

<ArrowRight size={18}/>


</button>



</div>


</motion.form>




</div>


</section>









{/* ================= MAP ================= */}



<section className="mx-auto max-w-7xl px-6 pb-32">


<div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">


<div className="flex h-[350px] items-center justify-center">


<div className="text-center">


<MapPin
size={45}
className="mx-auto text-[#D4AF37]"
/>


<h3 className="mt-5 text-3xl font-bold">

AURA Showroom

</h3>


<p className="mt-3 text-zinc-400">

Srinagar, Kashmir

</p>


</div>


</div>


</div>


</section>





</main>

);


}