import {
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useTranslations } from "next-intl";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FadeIn from "@/components/animations/FadeIn";

import { contact } from "@/lib/contact";

export default function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-muted/30 py-24"
    >
      <Container>
        <SectionTitle
          id="contact-title"
          badge={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <article className="space-y-8">
              <div className="flex items-start gap-4">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 h-6 w-6 text-red-600"
                />

                <address className="not-italic">
                  <h3 className="font-semibold">
                    {t("address")}
                  </h3>

                  <p className="text-muted-foreground">
                    {contact.address}
                  </p>
                </address>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  aria-hidden="true"
                  className="mt-1 h-6 w-6 text-red-600"
                />

                <div>
                  <h3 className="font-semibold">
                    {t("phone")}
                  </h3>

                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    className="text-muted-foreground hover:text-red-600"
                  >
                    {contact.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail
                  aria-hidden="true"
                  className="mt-1 h-6 w-6 text-red-600"
                />

                <div>
                  <h3 className="font-semibold">
                    {t("email")}
                  </h3>

                  <a
                    href={`mailto:${contact.email}`}
                    className="text-muted-foreground hover:text-red-600"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock3
                  aria-hidden="true"
                  className="mt-1 h-6 w-6 text-red-600"
                />

                <div>
                  <h3 className="font-semibold">
                    {t("hours")}
                  </h3>

                  <p className="text-muted-foreground">
                    {t("weekday")}
                  </p>

                  <p className="text-muted-foreground">
                    {t("weekend")}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                <a
                  href={contact.linkWhatsappMagang}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hubungi melalui WhatsApp untuk Program Magang"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="h-5 w-5"
                  />
                  {t("magangButton")}
                </a>

                <a
                  href={contact.linkWhatsappTg}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hubungi melalui WhatsApp untuk Program Tokutei Ginou"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="h-5 w-5"
                  />
                  {t("tokuteiButton")}
                </a>
              </div>
            </article>
          </FadeIn>

          <FadeIn>
            <div className="overflow-hidden rounded-2xl border shadow-sm">
              <iframe
                title="Lokasi SO Kaidou Gakuin di Google Maps"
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
                  aria-label="Buka lokasi SO Kaidou Gakuin di Google Maps"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                  {t("mapsButton")}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}