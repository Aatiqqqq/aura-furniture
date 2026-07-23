import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import Collections from "@/components/collections/Collections";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#090909] text-white overflow-x-hidden">
      <Navbar />

      <Hero />

      <Collections />

      <WhyChooseUs />

      <CTA />

      <Footer />
    </main>
  );
}