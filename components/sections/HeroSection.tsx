import Image from "next/image";
import FadeIn from "@/components/animations/FadeIn";
import Container from "@/components/common/Container";

import { stats } from "@/lib/stats";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">

        <Image
          src="/gallery/hero-section.png"
          alt="LPK Kaidou"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/20" />

      </div>

      <Container className="relative flex min-h-[92vh] items-center">

        <FadeIn>

          <div className="max-w-3xl text-white">

            <span className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10
dark:bg-white/5 px-5 py-2 text-sm font-medium backdrop-blur">
              🇯🇵 Berdiri Sejak 2016 • 500+ Alumni • 10+ Mitra Jepang
            </span>

            <h1 className="mb-6 font-heading text-3xl font-bold leading-tight md:text-5xl">
              Wujudkan Karir Impian di Jepang Bersama LPK SO Kaidou Gakuin
            </h1>

            <p className="mb-8 max-w-2xl text-lg text-gray-200 md:text-xl">
              Bersama LPK SO Kaidou Gakuin, raih kesempatan bekerja,
              belajar, dan berkembang di Jepang melalui Program
              Magang dan Tokutei Ginou yang terpercaya.
            </p>

            {/* CTA */}
            <div className="flex flex-col gap-4 sm:flex-row">

              <a
                href="https://forms.gle/RniY8iiTrmmWkh9z7"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-red-600 px-6 py-3 text-center font-semibold transition hover:bg-red-700"
              >
                Daftar Magang
              </a>

              <a
                href="https://forms.gle/xw2cRwtvcjyj86Bh7"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/20
dark:border-white/10 px-6 py-3 text-center font-semibold transition hover:bg-white hover:text-black"
              >
                Daftar Tokutei Ginou
              </a>

            </div>

            {/* Stats */}
            <div className="mt-14 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">

              {stats.map((item) => (
                <div
                  key={item.label}
                  className="
rounded-xl
border
border-white/10
bg-white/10
dark:bg-white/5
p-4
text-center
backdrop-blur
"
                >
                  <h3 className="text-3xl font-bold">
                    {item.value}
                  </h3>

                  <p className="text-sm text-white/80">
                    {item.label}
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