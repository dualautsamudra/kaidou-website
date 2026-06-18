import Image from "next/image";
import {
  CheckCircle2,
  GraduationCap,
  Building2,
  Users,
} from "lucide-react";

const advantages = [
  "Pelatihan Bahasa Jepang Intensif",
  "Pengurusan Visa & Dokumen",
  "Persiapan Mensetsu (Interview)",
  "Pendampingan Keberangkatan",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-muted/30 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left */}
        <div className="relative overflow-hidden rounded-3xl shadow-xl">
          <Image
            src="/gallery/about.jpeg"
            alt="Tentang SO Kaidou Gakuin"
            width={700}
            height={800}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right */}
        <div>

          <span className="font-semibold uppercase tracking-widest text-red-600">
            Tentang Kami
          </span>

          <h2 className="mt-3 text-4xl font-bold leading-tight">
            SO Kaidou Gakuin
          </h2>

          <p className="mt-6 text-muted-foreground leading-8">
            SO Kaidou Gakuin merupakan lembaga pelatihan kerja yang
            berdiri sejak tahun 2016 dan berfokus pada penempatan tenaga
            kerja Indonesia ke Jepang melalui Program Magang dan Tokutei
            Ginou.
            Hingga saat ini kami telah membantu lebih dari 500 peserta
            bekerja di Jepang serta menjalin kerja sama dengan lebih dari
            10 perusahaan dan organisasi penerima di Jepang.
          </p>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-5">

            <div className="rounded-2xl border bg-background p-5 text-center shadow-sm">
              <Users className="mx-auto mb-3 h-8 w-8 text-red-600" />
              <h3 className="text-3xl font-bold">500+</h3>
              <p className="text-sm text-muted-foreground">
                Alumni
              </p>
            </div>

            <div className="rounded-2xl border bg-background p-5 text-center shadow-sm">
              <Building2 className="mx-auto mb-3 h-8 w-8 text-red-600" />
              <h3 className="text-3xl font-bold">10+</h3>
              <p className="text-sm text-muted-foreground">
                Mitra Jepang
              </p>
            </div>

            <div className="rounded-2xl border bg-background p-5 text-center shadow-sm">
              <GraduationCap className="mx-auto mb-3 h-8 w-8 text-red-600" />
              <h3 className="text-3xl font-bold">2016</h3>
              <p className="text-sm text-muted-foreground">
                Berdiri
              </p>
            </div>

          </div>

          {/* List */}
          <div className="mt-10 grid gap-4">

            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <CheckCircle2 className="h-5 w-5 text-red-600" />

                <span>{item}</span>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}