"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FadeIn from "@/components/animations/FadeIn";

const programs = [
  {
    key: "internship",
    image: "/gallery/magang-1.webp",
    formUrl: "https://forms.gle/RniY8iiTrmmWkh9z7",
  },
  {
    key: "tokutei",
    image: "/gallery/tg.webp",
    formUrl: "https://forms.gle/xw2cRwtvcjyj86Bh7",
  },
];

export default function ProgramSection() {
  const t = useTranslations("program");

  return (
    <section
      id="program"
      aria-labelledby="program-title"
      className="bg-muted/30 py-24"
    >
      <Container>
        <SectionTitle
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {programs.map((program) => (
            <FadeIn key={program.key}>
              <article className="overflow-hidden rounded-3xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <figure>
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={program.image}
                      alt={t(`${program.key}.title`)}
                      fill
                      draggable={false}
                      sizes="(max-width:1024px)100vw,50vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <figcaption className="p-8">
                    <h3 className="mb-4 text-2xl font-bold">
                      {t(`${program.key}.title`)}
                    </h3>

                    <p className="mb-6 text-muted-foreground">
                      {t(`${program.key}.description`)}
                    </p>

                    <a
                      href={program.formUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t(`${program.key}.button`)} (membuka tab baru)`}
                      className="
                        inline-flex
                        rounded-lg
                        bg-red-600
                        px-6
                        py-3
                        font-semibold
                        text-white
                        transition
                        hover:bg-red-700
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-red-500
                        focus-visible:ring-offset-2
                      "
                    >
                      {t(`${program.key}.button`)}
                    </a>
                  </figcaption>
                </figure>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}