import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import TextReveal from "@/components/TextReveal";
import BentoGrid from "@/components/BentoGrid";
import Stats from "@/components/Stats";
import TestimonialSlider from "@/components/TestimonialSlider";

export default function Home() {
  return (
    <main className="relative bg-sage min-h-screen">
      <Preloader />
      <Navbar />
      <SequenceScroll />

      {/* Advanced Sections */}
      <TextReveal />
      <BentoGrid />
      <Stats />
      <TestimonialSlider />

      <footer className="py-12 bg-forest text-sage text-center border-t border-white/10">
        <p className="tracking-widest uppercase text-sm opacity-60">© {new Date().getFullYear()} Mizu Matcha. All rights reserved.</p>
      </footer>
    </main>
  );
}
