import Image from "next/image";
import { galleries } from "@/lib/gallery";
// const galleries = [
//   {
//     title: "Mensetsu",
//     image: "/gallery/mensetsu-1.jpg",
//   },
//   {
//     title: "Pelatihan",
//     image: "/gallery/pelatihan-1.jpeg",
//   },
//   {
//     title: "Pembelajaran",
//     image: "/gallery/pembelajaran-1.jpeg",
//   },
//   {
//     title: "Keberangkatan",
//     image: "/gallery/keberangkatan-1.jpeg",
//   },
// ];


export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="mb-3 font-semibold text-red-600">
            GALERI KEGIATAN
          </p>

          <h2 className="text-4xl font-bold">
            Dokumentasi Kegiatan SO Kaidou Gakuin
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Beberapa dokumentasi kegiatan pelatihan,
            pembelajaran, mensetsu, dan keberangkatan
            peserta menuju Jepang.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {galleries.map((item) => (
            <div
              key={item.title}
              className="
                overflow-hidden
                rounded-2xl
                border
                shadow-sm
              "
            >
              <div className="relative h-72">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="
                    object-cover
                    transition-transform
                    duration-300
                    hover:scale-105
                  "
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

      </div>
    </section>
  );
}