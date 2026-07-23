"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";


const links = [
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



export default function Navbar() {


  const pathname = usePathname();


  const [open, setOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);



  useEffect(() => {


    const handleScroll = () => {

      if (window.scrollY > 40) {

        setScrolled(true);

      } else {

        setScrolled(false);

      }

    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  }, []);





  return (


    <motion.header

      initial={{
        y:-100,
      }}

      animate={{
        y:0,
      }}

      transition={{
        duration:0.7,
      }}

      className={`fixed top-0 left-0 z-[9999] w-full transition-all duration-500 ${
        
        scrolled

        ? "border-b border-white/10 bg-black/80 backdrop-blur-2xl"

        : "bg-transparent"

      }`}

    >



      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">





        {/* ================= LOGO ================= */}




        <Link

          href="/"

          className="group relative"

        >


          <motion.div

            whileHover={{
              scale:1.05,
            }}

          >


            <h1 className="text-4xl font-extrabold tracking-[0.35em] text-[#D4AF37]">

              AURA

            </h1>



            <p className="-mt-1 text-[10px] uppercase tracking-[0.55em] text-zinc-400">

              Furniture

            </p>


          </motion.div>


        </Link>







        {/* ================= DESKTOP MENU ================= */}





        <nav className="hidden items-center gap-10 md:flex">


          {links.map((link)=>{


            const active =
              pathname === link.href;



            return (


              <Link

                key={link.href}

                href={link.href}

                className="group relative"


              >


                <span

                  className={`text-sm font-medium transition duration-300 ${
                    
                    active

                    ? "text-[#D4AF37]"

                    : "text-white hover:text-[#D4AF37]"

                  }`}

                >

                  {link.name}

                </span>



                <span

                  className={`absolute -bottom-2 left-0 h-[2px] bg-[#D4AF37] transition-all duration-300 ${
                    
                    active

                    ? "w-full"

                    : "w-0 group-hover:w-full"

                  }`}

                />


              </Link>


            );


          })}


        </nav>







        {/* ================= BUTTON ================= */}




        <Link

          href="/contact"

          className="hidden items-center gap-2 rounded-full border border-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#D4AF37] transition duration-300 hover:bg-[#D4AF37] hover:text-black md:flex"

        >

          Visit Showroom

          <ArrowRight size={16}/>


        </Link>








        {/* ================= MOBILE BUTTON ================= */}




        <button

          onClick={()=>setOpen(!open)}

          className="text-white md:hidden"

        >

          {open ? <X size={30}/> : <Menu size={30}/>}


        </button>




      </div>








      {/* ================= MOBILE MENU ================= */}





      {open && (


        <motion.div

          initial={{
            opacity:0,
            height:0,
          }}

          animate={{
            opacity:1,
            height:"auto",
          }}

          className="border-t border-white/10 bg-black/90 px-6 py-8 backdrop-blur-xl md:hidden"

        >



          <div className="flex flex-col gap-6">


            {links.map((link)=>(


              <Link

                key={link.href}

                href={link.href}

                onClick={()=>setOpen(false)}

                className={`text-lg ${
                  
                  pathname === link.href

                  ? "text-[#D4AF37]"

                  : "text-white"

                }`}

              >

                {link.name}


              </Link>


            ))}



            <Link

              href="/contact"

              onClick={()=>setOpen(false)}

              className="mt-4 rounded-full bg-[#D4AF37] px-6 py-3 text-center font-semibold text-black"

            >

              Visit Showroom


            </Link>



          </div>


        </motion.div>


      )}





    </motion.header>


  );

}