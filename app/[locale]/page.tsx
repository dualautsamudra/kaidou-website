import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import WhyKaidou from "@/components/sections/WhyKaidou";
import ProgramSection from "@/components/sections/ProgramSection";
import GallerySection from "@/components/sections/GallerySection";
import AboutSection from "@/components/sections/AboutSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import FloatingWhatsapp from "@/components/common/FloatingWhatsapp";

import { contact } from "@/lib/contact";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",

    "@type": "EducationalOrganization",

    name: "LPK SO Kaidou Gakuin",

    url: "https://kaidou.co.id",

    logo: "https://kaidou.co.id/gallery/logo.svg",

    email: contact.email,

    telephone: contact.whatsapp,

    address: {
      "@type": "PostalAddress",

      streetAddress: contact.address,

      addressCountry: "ID",
    },

    sameAs: [
      contact.maps,
    ],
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

      <Footer />
    </>
  );
}