import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      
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

      {/* Content */}
      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-6">

        <div className="max-w-3xl text-white">

<span className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur">
  🇯🇵 Berdiri Sejak 2016 • 500+ Alumni • 10+ Mitra Jepang
</span>

          <h1 className="mb-6 font-heading text-3xl font-bold leading-tight md:text-5xl">
            Wujudkan Karir Impian di Jepang Bersama LPK SO Kaidou Gakuin
          </h1>

          <p className="mb-6 max-w-2xl text-lg text-gray-200 md:text-xl">
            Bersama LPK SO Kaidou Gakuin, raih kesempatan bekerja,
            belajar, dan berkembang di Jepang melalui program
            Magang dan Tokutei Ginou yang terpercaya.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">

            <a
              href="https://forms.gle/RniY8iiTrmmWkh9z7"
              target="_blank"
              className="
                rounded-lg
                bg-red-600
                px-6
                py-3
                text-center
                font-semibold
                hover:bg-red-700
                transition
              "
            >
              Daftar Magang
            </a>

            <a
              href="https://forms.gle/xw2cRwtvcjyj86Bh7"
              target="_blank"
              className="
                rounded-lg
                border
                border-white
                px-6
                py-3
                text-center
                font-semibold
                hover:bg-white
                hover:text-black
                transition
              "
            >
              Daftar Tokutei Ginou
            </a>

          </div>

          {/* Stats */}
<div className="mt-14 grid grid-cols-3 gap-4 max-w-xl">
  <div className="rounded-xl bg-white/10 backdrop-blur p-4 text-center">
    <h3 className="text-3xl font-bold">500+</h3>
    <p className="text-sm text-gray-300">Alumni</p>
  </div>

  <div className="rounded-xl bg-white/10 backdrop-blur p-4 text-center">
    <h3 className="text-3xl font-bold">10+</h3>
    <p className="text-sm text-gray-300">
      Mitra Jepang
    </p>
  </div>

  <div className="rounded-xl bg-white/10 backdrop-blur p-4 text-center">
    <h3 className="text-3xl font-bold">2016</h3>
    <p className="text-sm text-gray-300">
      Berdiri Sejak
    </p>
  </div>
</div>

        </div>

      </div>
    </section>
  );
}