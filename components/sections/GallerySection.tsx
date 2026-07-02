"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FadeIn from "@/components/animations/FadeIn";

import { galleries } from "@/lib/gallery";

export default function GallerySection() {
  const t = useTranslations("gallery");

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="py-24"
    >
      <Container>
        <SectionTitle
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {galleries.map((item) => (
            <FadeIn key={item.key}>
              <figure className="overflow-hidden rounded-2xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={t(`${item.key}.title`)}
                    fill
                    quality={85}
                    draggable={false}
                    sizes="(max-width:768px)100vw,(max-width:1024px)50vw,25vw"
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <figcaption className="p-4">
                  <h3
                    id={`gallery-${item.key}`}
                    className="font-semibold"
                  >
                    {t(`${item.key}.title`)}
                  </h3>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}