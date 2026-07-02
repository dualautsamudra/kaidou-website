"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import FadeIn from "@/components/animations/FadeIn";
import Container from "@/components/common/Container";

import { stats } from "@/lib/stats";

export default function HeroSection() {
  const t = useTranslations("hero");
  const tStats = useTranslations("stats");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/gallery/hero-section.webp"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/20" />
      </div>

      <Container className="relative flex min-h-[92vh] items-center">
        <FadeIn>
          <div className="max-w-3xl text-white">
            <p className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur dark:bg-white/5">
              {t("badge")}
            </p>

            <h1
              id="hero-title"
              className="mb-6 font-heading text-3xl font-bold leading-tight md:text-5xl"
            >
              {t("title")}
            </h1>

            <p className="mb-8 max-w-2xl text-lg text-gray-200 md:text-xl">
              {t("description")}
            </p>

            <div
              className="flex flex-col gap-4 sm:flex-row"
              aria-label="Program pilihan"
            >
              <a
                href="https://forms.gle/RniY8iiTrmmWkh9z7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("internship")} (membuka tab baru)`}
                className="
                  rounded-lg
                  bg-red-600
                  px-6
                  py-3
                  text-center
                  font-semibold
                  transition
                  hover:bg-red-700
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-white
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-red-700
                "
              >
                {t("internship")}
              </a>

              <a
                href="https://forms.gle/xw2cRwtvcjyj86Bh7"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("tokutei")} (membuka tab baru)`}
                className="
                  rounded-lg
                  border
                  border-white/20
                  px-6
                  py-3
                  text-center
                  font-semibold
                  transition
                  hover:bg-white
                  hover:text-black
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-white
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-black
                  dark:border-white/10
                "
              >
                {t("tokutei")}
              </a>
            </div>

            <div
              className="mt-14 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3"
              role="list"
              aria-label="Statistik LPK SO Kaidou Gakuin"
            >
              {stats.map((item) => (
                <div
                  key={item.label}
                  role="listitem"
                  className="rounded-xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur dark:bg-white/5"
                >
                  <p className="text-3xl font-bold">{item.value}</p>

                  <p className="text-sm text-white/80">
                    {tStats(item.label)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}