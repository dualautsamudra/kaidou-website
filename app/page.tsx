import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyKaidou from "@/components/WhyKaidou";
import ProgramSection from "@/components/ProgramSection";
import GallerySection from "@/components/GallerySection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyKaidou />
      <ProgramSection/>
      <GallerySection/>
    </>
  );
}