export interface ProgramItem {
  title: string;
  description: string;
  image: string;
  button: string;
  formUrl: string;
}

export const programs: ProgramItem[] = [
  {
    title: "Program Magang Jepang",
    description:
      "Program pelatihan dan penempatan kerja di Jepang selama 3 tahun.",
    image: "/gallery/magang-1.jpeg",
    button: "Daftar Magang",
    formUrl: "https://forms.gle/RniY8iiTrmmWkh9z7",
  },
  {
    title: "Program Tokutei Ginou",
    description:
      "Program kerja profesional di Jepang dengan visa Tokutei Ginou.",
    image: "/gallery/tg.jpeg",
    button: "Daftar Tokutei Ginou",
    formUrl: "https://forms.gle/xw2cRwtvcjyj86Bh7",
  },
];