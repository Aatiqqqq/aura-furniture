"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  ShieldCheck,
  Sparkles,
  Star,
  Gem,
} from "lucide-react";


export default function Hero() {

  return (

    <section className="relative min-h-screen overflow-hidden bg-[#090909]">


      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0">


        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[200px]" />


        <motion.div

          animate={{
            scale:[1,1.15,1],
            opacity:[0.3,0.6,0.3]
          }}

          transition={{
            duration:8,
            repeat:Infinity
          }}

          className="absolute left-20 top-40 h-60 w-60 rounded-full bg-[#D4AF37]/20 blur-[120px]"

        />


        <motion.div

          animate={{
            scale:[1,1.2,1],
          }}

          transition={{
            duration:10,
            repeat:Infinity
          }}

          className="absolute right-20 bottom-40 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[150px]"

        />


        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(#D4AF37 1px, transparent 1px)",
            backgroundSize:"45px 45px",
          }}
        />


      </div>





      {/* ================= CONTENT ================= */}


      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28">


        <div className="grid w-full items-center gap-20 lg:grid-cols-2">





          {/* ================= LEFT SIDE ================= */}





          <motion.div

            initial={{
              opacity:0,
              x:-80
            }}

            animate={{
              opacity:1,
              x:0
            }}

            transition={{
              duration:1
            }}

          >



            {/* Brand Badge */}


            <div className="inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-6 py-3">


              <Sparkles
                size={18}
                className="text-[#D4AF37]"
              />


              <p className="text-xs uppercase tracking-[0.45em] text-[#D4AF37]">

                Luxury Furniture Studio

              </p>


            </div>





            <h1 className="mt-10 text-5xl font-black leading-[1.05] text-white md:text-8xl">


              Crafted For


              <span className="block text-[#D4AF37]">

                Modern Living

              </span>



              <span className="block">

                With Elegance

              </span>


            </h1>






            <p className="mt-8 max-w-xl text-lg leading-9 text-zinc-400">


              Experience premium furniture designed with timeless
              craftsmanship, elegant details and exceptional comfort.
              Transform your home into a statement of luxury.


            </p>






            {/* Buttons */}



            <div className="mt-12 flex flex-wrap gap-5">


              <Link

                href="/products"

                className="flex items-center gap-3 rounded-full bg-[#D4AF37] px-10 py-5 font-bold text-black transition hover:scale-105"

              >

                Explore Collection

                <ArrowRight size={20}/>


              </Link>





              <Link

                href="/contact"

                className="rounded-full border border-[#D4AF37] px-10 py-5 font-bold text-white transition hover:bg-[#D4AF37] hover:text-black"

              >

                Visit Showroom


              </Link>


            </div>







            {/* Trust Cards */}





            <div className="mt-14 grid grid-cols-3 gap-5">



              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">


                <Award
                  className="text-[#D4AF37]"
                />

                <h3 className="mt-3 text-white font-bold">
                  Premium
                </h3>

                <p className="text-xs text-zinc-500">
                  Quality
                </p>


              </div>





              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">


                <ShieldCheck
                  className="text-[#D4AF37]"
                />

                <h3 className="mt-3 text-white font-bold">
                  Trusted
                </h3>

                <p className="text-xs text-zinc-500">
                  Service
                </p>


              </div>





              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">


                <Gem
                  className="text-[#D4AF37]"
                />

                <h3 className="mt-3 text-white font-bold">
                  Luxury
                </h3>

                <p className="text-xs text-zinc-500">
                  Designs
                </p>


              </div>


            </div>





          </motion.div>









          {/* ================= RIGHT LOGO ================= */}





          <motion.div

            initial={{
              opacity:0,
              scale:0.7
            }}

            animate={{
              opacity:1,
              scale:1
            }}

            transition={{
              duration:1.2
            }}

            className="relative flex justify-center"

          >






            {/* Rotating Rings */}



            <motion.div

              animate={{
                rotate:360
              }}

              transition={{
                duration:60,
                repeat:Infinity,
                ease:"linear"
              }}

              className="absolute h-[600px] w-[600px] rounded-full border border-[#D4AF37]/20"

            />




            <div className="absolute h-[470px] w-[470px] rounded-full border border-[#D4AF37]/10"/>





            {/* Glow */}


            <div className="absolute h-[650px] w-[650px] rounded-full bg-[#D4AF37]/20 blur-[180px]"/>







            {/* Logo */}





            <motion.div

              animate={{
                y:[0,-25,0]
              }}

              transition={{
                duration:5,
                repeat:Infinity,
                ease:"easeInOut"
              }}

              className="relative z-10"

            >


              <Image

                src="/images/aura-logo.png"

                alt="AURA Furniture"

                width={450}

                height={450}

                priority

                className="drop-shadow-[0_0_100px_rgba(212,175,55,0.6)]"

              />


            </motion.div>






          </motion.div>





        </div>


      </div>





      {/* ================= SCROLL ================= */}



      <motion.div

        animate={{
          y:[0,15,0]
        }}

        transition={{
          duration:2,
          repeat:Infinity
        }}

        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"

      >

        <p className="text-xs tracking-[0.5em] text-zinc-500 uppercase">
          Scroll
        </p>


        <div className="mx-auto mt-4 h-14 w-[2px] bg-[#D4AF37]"/>


      </motion.div>



    </section>

  );

}