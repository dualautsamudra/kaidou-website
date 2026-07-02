import dynamic from "next/dynamic";

import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import WhyKaidou from "@/components/sections/WhyKaidou";
import ProgramSection from "@/components/sections/ProgramSection";
import GallerySection from "@/components/sections/GallerySection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import FloatingWhatsapp from "@/components/common/FloatingWhatsapp";

import { contact } from "@/lib/contact";

const FAQSection = dynamic(
  () => import("@/components/sections/FAQSection")
);

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "LPK SO Kaidou Gakuin",
    url: "https://kaidou.co.id",
    logo: "https://kaidou.co.id/gallery/logo.svg",
    email: contact.email,
    foundingDate: "2016",
    areaServed: "Indonesia",
    priceRange: "$$",
    image: "https://kaidou.co.id/og-image.webp",
    telephone: contact.whatsapp,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address,
      addressCountry: "ID",
    },
    sameAs: [contact.maps],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <Navbar />

      <main id="main-content">
        <HeroSection />

        <WhyKaidou />

        <ProgramSection />

        <GallerySection />

        <AboutSection />

        <FAQSection />

        <ContactSection />

        <FloatingWhatsapp
          whatsapp={contact.whatsapp}
          message={contact.message}
        />
      </main>

      <Footer />
    </>
  );
}