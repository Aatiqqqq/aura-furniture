import type { Metadata } from "next";
import { Inter } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./globals.css";





const inter = Inter({

  subsets: ["latin"],

  variable: "--font-inter",

  display: "swap",

});








export const metadata: Metadata = {


  title: {

    default:
      "AURA Furniture | Premium Luxury Furniture",

    template:
      "%s | AURA Furniture",

  },



  description:

    "AURA Furniture creates premium modern furniture with timeless designs, luxury craftsmanship and elegant interior solutions.",



  keywords:[

    "AURA Furniture",

    "Luxury Furniture",

    "Premium Sofa",

    "Modern Furniture",

    "Furniture Store",

    "Interior Design",

    "Custom Furniture",

    "Wholesale Furniture",

  ],



  authors:[

    {

      name:"AURA Furniture",

    },

  ],



  creator:"AURA Furniture",



  publisher:"AURA Furniture",





  openGraph:{


    title:
      "AURA Furniture | Crafted For Modern Living",


    description:
      "Premium furniture designed for luxury homes, offices and interiors.",


    type:"website",


    siteName:
      "AURA Furniture",


  },





  twitter:{


    card:"summary_large_image",


    title:
      "AURA Furniture",


    description:
      "Luxury furniture crafted with elegance.",


  },





};









export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {



return (



<html

lang="en"

className="scroll-smooth"

>



<body

className={`

${inter.variable}

relative

min-h-screen

bg-[#090909]

font-sans

text-white

antialiased

`}

>







{/* ================= GLOBAL BACKGROUND ================= */}



<div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">


<div

className="
absolute
left-1/2
top-0
h-[700px]
w-[700px]
-translate-x-1/2
rounded-full
bg-[#D4AF37]/10
blur-[180px]
"

/>



<div

className="
absolute
bottom-0
left-0
h-[400px]
w-[400px]
rounded-full
bg-[#D4AF37]/5
blur-[140px]
"

/>



<div

className="
absolute
right-0
top-1/3
h-[350px]
w-[350px]
rounded-full
bg-[#D4AF37]/5
blur-[120px]
"

/>


</div>










{/* ================= NAVBAR ================= */}



<Navbar />











{/* ================= MAIN CONTENT ================= */}



<main

className="relative min-h-screen"

>


{children}


</main>









{/* ================= FOOTER ================= */}



<Footer />








</body>



</html>



);

}