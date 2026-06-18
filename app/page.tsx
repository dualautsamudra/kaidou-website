import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyKaidou from "@/components/WhyKaidou";
import ProgramSection from "@/components/ProgramSection";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyKaidou />
      <ProgramSection/>
      <GallerySection/>
      <AboutSection/>
    </>
  );
}