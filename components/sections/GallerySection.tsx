import Image from "next/image";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import { galleries } from "@/lib/gallery";

export default function GallerySection() {
  return (
    <Container
      id="gallery"
      className="py-24"
    >
      <SectionTitle
        badge="GALERI KEGIATAN"
        title="Dokumentasi Kegiatan SO Kaidou Gakuin"
        description="Beberapa dokumentasi kegiatan pelatihan, pembelajaran, mensetsu, dan keberangkatan peserta menuju Jepang."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {galleries.map((item) => (
          <div
            key={item.title}
            className="overflow-hidden rounded-2xl border shadow-sm transition hover:shadow-lg"
          >
            <div className="relative h-72">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width:768px)100vw,(max-width:1024px)50vw,25vw"
                className="object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            <div className="p-4">
              <h3 className="font-semibold">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}