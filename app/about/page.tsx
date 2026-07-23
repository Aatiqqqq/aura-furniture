import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#090909] pt-36 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-6xl font-bold text-[#D4AF37]">
            About AURA
          </h1>
        </div>
      </main>

      <Footer />
    </>
  );
}