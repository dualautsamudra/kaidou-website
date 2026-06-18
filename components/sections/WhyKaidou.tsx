import {
  GraduationCap,
  Building2,
  Plane,
  Users,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Pelatihan Bahasa Jepang",
    description:
      "Pembelajaran bahasa Jepang yang terstruktur untuk menghadapi kehidupan dan pekerjaan di Jepang.",
  },
  {
    icon: Building2,
    title: "10+ Mitra Jepang",
    description:
      "Bekerja sama dengan berbagai perusahaan dan TSK di Jepang sejak tahun 2016.",
  },
  {
    icon: Plane,
    title: "Pendampingan Visa",
    description:
      "Proses administrasi dan keberangkatan didampingi hingga peserta tiba di Jepang.",
  },
  {
    icon: Users,
    title: "500+ Alumni",
    description:
      "Ratusan alumni telah berhasil berangkat dan bekerja di Jepang melalui SO Kaidou Gakuin.",
  },
];

export default function WhyKaidou() {
  return (
    <section
      id="why-kaidou"
      className="bg-background py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-red-600 font-semibold">
            MENGAPA MEMILIH KAMI
          </p>

          <h2 className="text-4xl font-bold">
            Mengapa LPK SO Kaidou Gakuin?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Kami membantu peserta Indonesia meraih
            kesempatan berkarir di Jepang melalui
            pelatihan, pendampingan, dan jaringan
            perusahaan yang terpercaya.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  rounded-2xl
                  border
                  p-8
                  transition-all
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                <div
                  className="
                    mb-5
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-xl
                    bg-red-50
                  "
                >
                  <Icon className="h-7 w-7 text-red-600" />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}