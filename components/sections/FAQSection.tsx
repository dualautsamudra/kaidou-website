import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordian";
import { faqs } from "@/lib/faq";

// const faqs = [
//   {
//     question: "Berapa syarat usia untuk mengikuti program Magang?",
//     answer:
//       "Umumnya peserta berusia 18–30 tahun, namun dapat berbeda sesuai kebutuhan perusahaan Jepang.",
//   },
//   {
//     question: "Apa perbedaan Magang dan Tokutei Ginou?",
//     answer:
//       "Magang ditujukan untuk peserta baru yang ingin memperoleh pengalaman kerja di Jepang, sedangkan Tokutei Ginou ditujukan bagi peserta yang telah memenuhi syarat keahlian dan kemampuan bahasa Jepang.",
//   },
//   {
//     question: "Apakah harus bisa bahasa Jepang sebelum mendaftar?",
//     answer:
//       "Tidak. SO Kaidou Gakuin menyediakan pelatihan bahasa Jepang sebelum proses seleksi perusahaan.",
//   },
//   {
//     question: "Berapa lama proses keberangkatan?",
//     answer:
//       "Rata-rata 6 hingga 12 bulan tergantung hasil seleksi perusahaan, proses dokumen, dan penerbitan COE.",
//   },
//   {
//     question: "Apakah pengurusan visa dibantu?",
//     answer:
//       "Ya. Kami mendampingi peserta mulai dari pelatihan, pengurusan dokumen, hingga keberangkatan ke Jepang.",
//   },
//   {
//     question: "Bagaimana cara mendaftar?",
//     answer:
//       "Pendaftaran dapat dilakukan melalui Google Form atau langsung menghubungi admin melalui WhatsApp.",
//   },
// ];

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="bg-muted/30 py-24"
    >
      <div className="mx-auto max-w-4xl px-6">

        <div className="mb-14 text-center">

          <p className="font-semibold uppercase tracking-widest text-red-600">
            FAQ
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Pertanyaan yang Sering Ditanyakan
          </h2>

          <p className="mt-4 text-muted-foreground">
            Temukan jawaban dari pertanyaan yang paling sering
            diajukan oleh calon peserta SO Kaidou Gakuin.
          </p>

        </div>

        <Accordion
          type="single"
          collapsible
          className="w-full"
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
            >
              <AccordionTrigger className="text-left">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="text-muted-foreground leading-7">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  );
}