import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  MessageCircle,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import { contact } from "@/lib/contact";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-muted/30 py-24"
    >
      <Container>
        <SectionTitle
          badge="HUBUNGI KAMI"
          title="Siap Memulai Karir di Jepang?"
          description="Tim SO Kaidou Gakuin siap membantu Anda mendapatkan informasi mengenai Program Magang maupun Tokutei Ginou."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">

          {/* Informasi */}
          <div className="space-y-8">

            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-6 w-6 text-red-600" />

              <div>
                <h3 className="font-semibold">
                  Alamat
                </h3>

                <p className="text-muted-foreground">
                  {contact.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-6 w-6 text-red-600" />

              <div>
                <h3 className="font-semibold">
                  Telepon / WhatsApp
                </h3>

                <p className="text-muted-foreground">
                  {contact.whatsapp}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-6 w-6 text-red-600" />

              <div>
                <h3 className="font-semibold">
                  Email
                </h3>

                <p className="text-muted-foreground">
                  {contact.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock3 className="mt-1 h-6 w-6 text-red-600" />

              <div>
                <h3 className="font-semibold">
                  Jam Operasional
                </h3>

                {contact.hours.map((item) => (
                  <p
                    key={item}
                    className="text-muted-foreground"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            {/* CTA WhatsApp Magang*/}
            <a
              href={contact.linkWhatsappMagang}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-green-600
                px-6
                py-3
                font-semibold
                text-white
                transition
                hover:bg-green-700
              "
            >
              <MessageCircle className="h-5 w-5" />
              Chat via WhatsApp untuk Magang
            </a>
                        {/* CTA WhatsApp TG*/}
            <a
              href={contact.linkWhatsappTg}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-blue-600
                px-6
                py-3
                font-semibold
                text-white
                transition
                hover:bg-blue-700
              "
            >
              <MessageCircle className="h-5 w-5" />
              Chat via WhatsApp untuk TG
            </a>

          </div>

          {/* Google Maps */}
          <div className="overflow-hidden rounded-2xl border shadow-sm">

            <iframe
              src={contact.embedMap}
              width="100%"
              height="450"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0"
            />

            <div className="p-5">

              <a
                href={contact.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  rounded-xl
                  bg-red-600
                  px-6
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:bg-red-700
                "
              >
                Buka di Google Maps
              </a>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}