import Image from "next/image";
import Link from "next/link";

import { useTranslations } from "next-intl";

import Container from "@/components/common/Container";

import { contact } from "@/lib/contact";
import {
  footerMenus,
  footerPrograms,
} from "@/lib/footer";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("navbar");

  return (
    <footer
      role="contentinfo"
      className="border-t bg-zinc-950 text-white"
    >
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}

          <div>
            <Image
              src="/gallery/logo-kaidou.png"
              alt="Logo SO Kaidou Gakuin"
              width={170}
              height={70}
              quality={100}
              loading="lazy"
              draggable={false}
              className="mb-5 h-auto w-auto"
            />

            <p className="leading-7 text-zinc-400">
              {t("description")}
            </p>
          </div>

          {/* Menu */}

          <nav aria-label="Footer Navigation">
            <h3 className="mb-5 text-lg font-semibold">
              {t("menu")}
            </h3>

            <ul className="space-y-3 text-zinc-400">
              {footerMenus.map((menu) => (
                <li key={menu.key}>
                  <Link
                    href={menu.href}
                    className="
                      transition
                      hover:text-white
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-white
                      focus-visible:ring-offset-2
                      focus-visible:ring-offset-zinc-950
                    "
                  >
                    {nav(menu.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Program */}

          <section>
            <h3 className="mb-5 text-lg font-semibold">
              {t("program")}
            </h3>

            <ul className="space-y-3 text-zinc-400">
              {footerPrograms.map((program) => (
                <li key={program.key}>
                  {t(`programs.${program.key}`)}
                </li>
              ))}
            </ul>
          </section>

          {/* Contact */}

          <section>
            <h3 className="mb-5 text-lg font-semibold">
              {t("contact")}
            </h3>

            <address className="space-y-4 not-italic text-zinc-400">
              <p>{contact.address}</p>

              <p>
                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  className="
                    transition
                    hover:text-white
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-white
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-zinc-950
                  "
                >
                  {contact.whatsapp}
                </a>
              </p>

              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="
                    transition
                    hover:text-white
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-white
                    focus-visible:ring-offset-2
                    focus-visible:ring-offset-zinc-950
                  "
                >
                  {contact.email}
                </a>
              </p>
            </address>
          </section>
        </div>

        <div className="mt-12 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} SO Kaidou Gakuin.{" "}
          {t("copyright")}
        </div>
      </Container>
    </footer>
  );
}