import Image from "next/image";
import { programs } from "@/lib/program";

export default function ProgramSection() {
  return (
    <section
      id="program"
      className="bg-muted/30 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-16 text-center">

          <p className="mb-3 font-semibold text-red-600">
            PROGRAM KAMI
          </p>

          <h2 className="text-4xl font-bold">
            Pilih Jalur Karirmu di Jepang
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            SO Kaidou Gakuin menyediakan program
            Magang dan Tokutei Ginou untuk membantu
            peserta Indonesia meraih peluang kerja
            dan karir di Jepang.
          </p>

        </div>

        {/* Program Cards */}
        <div className="grid gap-8 lg:grid-cols-2">

          {programs.map((program) => (
            <div
              key={program.title}
              className="overflow-hidden rounded-3xl border bg-background shadow-sm"
            >
              <div className="relative h-72">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="p-8">

                <h3 className="mb-4 text-2xl font-bold">
                  {program.title}
                </h3>

                <p className="mb-6 text-muted-foreground">
                  {program.description}
                </p>

                <a
                  href={program.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  Daftar Sekarang
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}