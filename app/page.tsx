import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import WhyKaidou from "@/components/sections/WhyKaidou";
import ProgramSection from "@/components/sections/ProgramSection";
import GallerySection from "@/components/sections/GallerySection";
import AboutSection from "@/components/sections/AboutSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyKaidou />
      <ProgramSection/>
      <GallerySection/>
      <AboutSection/>
      <FAQSection/>
      <ContactSection/>
    </>
  );
}