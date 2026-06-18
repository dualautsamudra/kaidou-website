import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyKaidou from "@/components/WhyKaidou";
import GallerySection from "@/components/GallerySection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhyKaidou />
      <GallerySection/>
    </>
  );
}