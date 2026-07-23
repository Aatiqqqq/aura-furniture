"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Sparkles,
  Send,
  MessageCircle,
} from "lucide-react";


const quickLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Collections",
    href: "/collections",
  },
  {
    name: "Products",
    href: "/products",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];


const categories = [
  "Living Room Furniture",
  "Bedroom Collection",
  "Dining Collection",
  "Office Furniture",
  "Custom Furniture",
];



export default function Footer() {


  return (

    <footer className="relative overflow-hidden bg-[#070707] pt-28 text-white">


      {/* Background Glow */}

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/5 blur-[130px]" />




      <div className="relative mx-auto max-w-7xl px-6">



        {/* TOP CTA */}


        <motion.div

          initial={{
            opacity:0,
            y:40,
          }}

          whileInView={{
            opacity:1,
            y:0,
          }}

          viewport={{
            once:true,
          }}

          className="mb-20 rounded-3xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-10 text-center backdrop-blur-xl md:p-16"

        >


          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">

            <Sparkles size={32}/>

          </div>



          <h2 className="mt-8 text-4xl font-black md:text-6xl">

            Create Your

            <span className="block text-[#D4AF37]">
              Dream Interior
            </span>

          </h2>



          <p className="mx-auto mt-5 max-w-2xl text-zinc-400">

            Premium furniture solutions designed for
            modern homes, offices and luxury spaces.

          </p>



          <Link

            href="/contact"

            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-10 py-4 font-bold text-black transition hover:scale-105"

          >

            Start Your Project

            <ArrowRight size={18}/>

          </Link>


        </motion.div>







        {/* MAIN FOOTER GRID */}



        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-2 lg:grid-cols-4">





          {/* BRAND */}


          <div>


            <h2 className="text-5xl font-black tracking-[0.3em] text-[#D4AF37]">

              AURA

            </h2>


            <p className="mt-2 text-xs uppercase tracking-[0.5em] text-zinc-500">

              Furniture

            </p>



            <p className="mt-8 leading-8 text-zinc-400">

              Premium retail & wholesale furniture
              crafted for modern homes, offices
              and luxury interiors.

            </p>


          </div>







          {/* QUICK LINKS */}



          <div>


            <h3 className="text-xl font-bold">

              Quick Links

            </h3>


            <ul className="mt-8 space-y-4">


              {quickLinks.map((item)=>(

                <li key={item.name}>

                  <Link

                    href={item.href}

                    className="text-zinc-400 transition hover:text-[#D4AF37]"

                  >

                    {item.name}

                  </Link>


                </li>

              ))}


            </ul>


          </div>







          {/* COLLECTIONS */}



          <div>


            <h3 className="text-xl font-bold">

              Collections

            </h3>



            <ul className="mt-8 space-y-4">


              {categories.map((item)=>(


                <li

                  key={item}

                  className="text-zinc-400 transition hover:text-[#D4AF37]"

                >

                  {item}

                </li>


              ))}


            </ul>



          </div>







          {/* CONTACT */}



          <div>


            <h3 className="text-xl font-bold">

              Visit Showroom

            </h3>



            <div className="mt-8 space-y-6">



              <div className="flex gap-4">

                <Phone className="text-[#D4AF37]" size={20}/>

                <p className="text-zinc-400">

                  +91 78899 53320

                </p>

              </div>




              <div className="flex gap-4">

                <Mail className="text-[#D4AF37]" size={20}/>

                <p className="text-zinc-400">

                  info@aurafurniture.in

                </p>

              </div>





              <div className="flex gap-4">

                <MapPin className="text-[#D4AF37]" size={20}/>

                <p className="text-zinc-400">

                  Bab Demb,
                  Srinagar, Kashmir

                </p>

              </div>



            </div>






            <a

              href="https://wa.me/917889953320"

              target="_blank"

              className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#D4AF37] px-6 py-3 text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"

            >

              <MessageCircle size={18}/>

              WhatsApp Us

            </a>



          </div>



        </div>







        {/* NEWSLETTER */}



        <div className="py-16">


          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl md:flex md:items-center md:justify-between">


            <div>

              <h3 className="text-2xl font-bold">

                Stay Updated

              </h3>


              <p className="mt-2 text-zinc-400">

                Get updates about new furniture collections.

              </p>

            </div>





            <div className="mt-6 flex gap-3 md:mt-0">


              <input

                placeholder="Your Email"

                className="rounded-full border border-white/10 bg-black/30 px-6 py-3 text-white outline-none focus:border-[#D4AF37]"

              />



              <button

                className="rounded-full bg-[#D4AF37] px-6 text-black"

              >

                <Send size={18}/>

              </button>


            </div>



          </div>


        </div>







        {/* BOTTOM */}



        <div className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">


          © {new Date().getFullYear()} AURA Furniture.
          All Rights Reserved.


        </div>




      </div>


    </footer>

  );

}