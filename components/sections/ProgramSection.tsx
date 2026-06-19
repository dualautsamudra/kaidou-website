import Image from "next/image";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FadeIn from "@/components/animations/FadeIn";
import { programs } from "@/lib/program";

export default function ProgramSection() {
  return (
    <Container
      id="program"
      className="bg-muted/30 py-24"
    >
      <SectionTitle
        badge="PROGRAM KAMI"
        title="Pilih Jalur Karirmu di Jepang"
        description="SO Kaidou Gakuin menyediakan program Magang dan Tokutei Ginou untuk membantu peserta Indonesia meraih peluang kerja dan karir di Jepang."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {programs.map((program) => (
          <FadeIn key={program.title}>
            <div className="overflow-hidden rounded-3xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(max-width:1024px)100vw,50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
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
                  {program.button}
                </a>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </Container>
  );
}